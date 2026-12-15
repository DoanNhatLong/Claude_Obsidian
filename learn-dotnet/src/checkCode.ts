export type Challenge =
  | { kind: 'exact'; prompt: string; answers: string[]; output: string }
  | { kind: 'greeting'; prompt: string };

export type CheckResult = { ok: true; output: string } | { ok: false; hint: string };

type Token = { type: 'word' | 'string' | 'interpolated' | 'symbol'; text: string };

function tokenize(code: string): Token[] {
  code = code.replace(/[\u201C\u201D]/g, '"');
  const regex = /\/\/.+|\/\*[\s\S]*?\*\/|\s+|\$"[^"\n]*"|"[^"\n]*"|[\p{L}\p{N}_]+|./gu;
  const tokens: Token[] = [];
  for (const match of code.matchAll(regex)) {
    const text = match[0];
    if (text.startsWith('//') || text.startsWith('/*') || /^\s+$/.test(text)) continue;
    if (text.startsWith('$"')) tokens.push({ type: 'interpolated', text: text.slice(2, -1) });
    else if (text.startsWith('"')) tokens.push({ type: 'string', text: text.slice(1, -1) });
    else if (/^[\p{L}\p{N}_]+$/u.test(text)) tokens.push({ type: 'word', text });
    else tokens.push({ type: 'symbol', text });
  }
  return tokens;
}

function tokensEqual(a: Token[], b: Token[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i].type !== b[i].type || a[i].text !== b[i].text) return false;
  return true;
}

function tokensEqualLower(a: Token[], b: Token[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i].type !== b[i].type || a[i].text.toLowerCase() !== b[i].text.toLowerCase()) return false;
  return true;
}

function removeSemicolons(tokens: Token[]): Token[] {
  return tokens.filter(t => !(t.type === 'symbol' && t.text === ';'));
}

function flatText(tokens: Token[]): string {
  return tokens.map(t => t.text).join('').replace(/[\s'"$]/g, '');
}

function countStringTokens(tokens: Token[]): number {
  return tokens.filter(t => t.type === 'string' || t.type === 'interpolated').length;
}

function ignoreStringText(tokens: Token[]): Token[] {
  return tokens.map(t => (t.type === 'string' || t.type === 'interpolated') ? { ...t, text: '' } : t);
}

function countParens(tokens: Token[]): { open: number; close: number } {
  let open = 0, close = 0;
  for (const t of tokens) if (t.type === 'symbol') { if (t.text === '(') open++; else if (t.text === ')') close++; }
  return { open, close };
}

function checkExact(codeTokens: Token[], answers: string[], output: string): CheckResult {
  if (codeTokens.length === 0) return { ok: false, hint: 'Type your code first.' };
  for (const ans of answers) {
    const ansTokens = tokenize(ans);
    if (tokensEqual(codeTokens, ansTokens)) return { ok: true, output };
    if (tokensEqualLower(codeTokens, ansTokens)) return { ok: false, hint: 'Check upper and lower case: C# is case-sensitive.' };
    if (tokensEqual(removeSemicolons(codeTokens), removeSemicolons(ansTokens))) return { ok: false, hint: 'Every statement ends with one semicolon (;).' };
    const codeFlat = flatText(codeTokens), ansFlat = flatText(ansTokens);
    if (codeFlat === ansFlat && countStringTokens(codeTokens) !== countStringTokens(ansTokens)) return { ok: false, hint: 'Put text between double quotes.' };
    if (tokensEqual(ignoreStringText(codeTokens), ignoreStringText(ansTokens))) return { ok: false, hint: 'The text between the quotes is different. Check every letter, space and sign.' };
    const codeParens = countParens(codeTokens);
    if (codeParens.open !== codeParens.close) return { ok: false, hint: 'Check the parentheses: every ( needs a ).' };
  }
  return { ok: false, hint: 'Not quite. Compare your code with the example above.' };
}

function checkGreeting(codeTokens: Token[]): CheckResult {
  if (codeTokens.length === 0) return { ok: false, hint: 'Type your code first.' };
  const last = codeTokens[codeTokens.length - 1];
  if (!(last.type === 'symbol' && last.text === ';')) return { ok: false, hint: 'Every statement ends with one semicolon (;).' };

  const statements: Token[][] = [];
  let current: Token[] = [];
  for (const t of codeTokens) {
    if (t.type === 'symbol' && t.text === ';') {
      if (current.length > 0) statements.push(current);
      current = [];
    } else current.push(t);
  }

  type StmtKind = 'name' | 'age' | 'print' | 'other';
  const classified: { kind: StmtKind; tokens: Token[]; varName?: string; value?: string }[] = [];
  const varValues = new Map<string, string>();

  for (const stmt of statements) {
    if (stmt.length === 0) continue;
    if (stmt.length >= 4 && (stmt[0].text === 'string' || stmt[0].text === 'var') && stmt[1].type === 'word' && stmt[2].type === 'symbol' && stmt[2].text === '=' && stmt[3].type === 'string' && stmt.length === 4) {
      classified.push({ kind: 'name', tokens: stmt, varName: stmt[1].text, value: stmt[3].text });
      varValues.set(stmt[1].text, stmt[3].text);
      continue;
    }
    if (stmt.length >= 4 && (stmt[0].text === 'int' || stmt[0].text === 'var') && stmt[1].type === 'word' && stmt[2].type === 'symbol' && stmt[2].text === '=' && stmt[3].type === 'word' && /^\d+$/.test(stmt[3].text) && stmt.length === 4) {
      classified.push({ kind: 'age', tokens: stmt, varName: stmt[1].text, value: stmt[3].text });
      varValues.set(stmt[1].text, stmt[3].text);
      continue;
    }
    if (stmt.length >= 5 && stmt[0].type === 'word' && stmt[0].text === 'Console' && stmt[1].type === 'symbol' && stmt[1].text === '.' && stmt[2].type === 'word' && stmt[2].text === 'WriteLine' && stmt[3].type === 'symbol' && stmt[3].text === '(' && stmt[stmt.length - 1].type === 'symbol' && stmt[stmt.length - 1].text === ')') {
      classified.push({ kind: 'print', tokens: stmt.slice(4, -1) });
      continue;
    }
    classified.push({ kind: 'other', tokens: stmt });
  }

  if (!classified.some(s => s.kind === 'name')) return { ok: false, hint: 'Store your name in a string variable, for example: string name = "Ann";' };
  if (!classified.some(s => s.kind === 'age')) return { ok: false, hint: 'Store your age in an int variable, for example: int age = 20;' };
  const printStmts = classified.filter(s => s.kind === 'print');
  if (printStmts.length === 0) {
    const lowerTokens = tokenize(codeTokens.map(t => t.text).join('').toLowerCase());
    const hasPrintLower = lowerTokens.some((t, i) => t.text === 'console' && lowerTokens[i + 1]?.text === '.' && lowerTokens[i + 2]?.text === 'writeline');
    return { ok: false, hint: hasPrintLower ? 'Check upper and lower case: C# is case-sensitive.' : 'Print the greeting with Console.WriteLine.' };
  }
  if (classified.some(s => s.kind === 'other')) return { ok: false, hint: 'Not quite. Compare your code with the solution.' };

  const usedVars = new Set<string>();
  const outputs: string[] = [];
  for (const p of printStmts) {
    const args = p.tokens;
    let argStr = '';
    let i = 0;
    while (i < args.length) {
      const t = args[i];
      if (t.type === 'string') { argStr += t.text; i++; }
      else if (t.type === 'interpolated') {
        let replaced = t.text;
        for (const [varName, val] of varValues) {
          replaced = replaced.replace(new RegExp(`\\{${varName}\\}`, 'g'), val);
        }
        const unknown = replaced.match(/\{(\w+)\}/);
        if (unknown) return { ok: false, hint: 'Use the variable names exactly as you declared them, for example: $"Hi, {name}! You are {age}."' };
        argStr += replaced;
        for (const varName of varValues.keys()) if (t.text.includes(`{${varName}}`)) usedVars.add(varName);
        i++;
      } else if (t.type === 'word' && varValues.has(t.text)) { argStr += varValues.get(t.text)!; usedVars.add(t.text); i++; }
      else if (t.type === 'symbol' && t.text === '+') { i++; }
      else return { ok: false, hint: 'Use the variable names exactly as you declared them, for example: $"Hi, {name}! You are {age}."' };
    }
    outputs.push(argStr);
  }
  if (!usedVars.has(classified.find(s => s.kind === 'name')!.varName!) || !usedVars.has(classified.find(s => s.kind === 'age')!.varName!)) return { ok: false, hint: 'Print both variables: the name and the age.' };
  return { ok: true, output: outputs.join('\n') };
}

export function checkCode(code: string, challenge: Challenge): CheckResult {
  const tokens = tokenize(code);
  if (challenge.kind === 'exact') return checkExact(tokens, challenge.answers, challenge.output);
  return checkGreeting(tokens);
}
