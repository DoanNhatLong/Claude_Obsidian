---
type: guide
created: 2026-12-16
tags: [ai, prompt, dotnet]
---
# Stage 1 Prompts

Các lời giao việc đã dùng để làm chặng 1 "Basics" và ô Try it. So sánh ba chặng: [[Stage Comparison]].

Chặng 1 phải **dựng cả trang học và bộ chấm bài**, hai chặng sau chỉ thêm nội dung. Lời giao việc về giao diện phòng học không nằm ở đây, vì không thuộc nội dung bài: xem `tools/tasks/learn-dotnet-classroom.toml`.

## Nguồn của các lời giao việc

| Nguồn | Dùng cho |
|---|---|
| Tin nhắn của bạn | Bấm cả thẻ để vào chặng 1, ô console so đáp án |
| `learn-dotnet/src/content.ts` | Tên chặng, chủ đề |
| [[Code Conventions]] | Gửi kèm khi viết code mới, vài lần tách hoặc sửa file nhỏ thì không |
| Claude tự thêm | 5 phần bài học, 6 đề bài, luật chấm bài, cấu trúc các file |
| Kết quả kiểm tra của Claude | Các lời giao việc sửa lỗi: mục 7, 8, 9, 15, 16, 17 |

## 1. Viết bài Basics

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/lessons.ts`
- **Kết quả:** Phải sửa: sót dấu `*`, một ví dụ không in gì, số thập phân in khác nhau tùy máy.

### Nguyên văn lời giao việc

~~~text
Write lessons.ts, a TypeScript data file with the lesson for stage 1 "Basics" of a .NET course for complete beginners. Output only the code.
Export exactly:
export interface LessonSection { title: string; paragraphs: string[]; code: string; output: string }
export interface Lesson { sections: LessonSection[]; exercise: { task: string; hints: string[]; solution: string; output: string } }
export const lessons: Record<number, Lesson> = { 1: {...} }   // key is the stage number
Sections, in this order: "Project structure" (what HelloDotNet.csproj, Program.cs, bin and obj are; code is the one-line hello program), "Writing to the console" (Console.WriteLine and Console.Write), "C# syntax basics" (statements, semicolons, comments, case sensitivity), "Variables and types" (string, int, double, bool, var), "Putting values into text" (string interpolation).
Each section: 2 to 4 short paragraphs in plain words, then one example.
Exercise: a program that stores your name and age in variables and prints a greeting with both. 2 or 3 hints.
Rules: every code and solution value is a complete Program.cs using top-level statements that compiles without warnings and needs no input. output is exactly what that program prints. Do not print double values with decimals (the decimal separator depends on the computer). Use String.raw template literals for code, and \${ is NOT allowed: C# interpolation looks like {name}, which needs no escaping. Paragraphs are plain text without Markdown.
~~~

## 2. Viết trang của chặng

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/content.ts`, `learn-dotnet/src/lessons.ts`, `learn-dotnet/src/components/CodeBlock.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/components/StagePage.tsx`
- **Kết quả:** Đạt, về sau được thay bằng giao diện phòng học.

### Nguyên văn lời giao việc

~~~text
Write StagePage.tsx: export default function StagePage({ number }: { number: number }). React 19, TypeScript strict. number is 1-based and always valid.
Import stages from '../content', lessons from '../lessons', CodeBlock from './CodeBlock'.
Markup, all inside <main className="stage-page">:
- <a href="#path">Back to learning path</a>
- <p className="stage-count">Stage {number} of {total}</p>, <h1>{title}</h1>, then <p> lines with <strong>Goal:</strong> and <strong>Topics:</strong>
- If lessons[number] exists (type it as Lesson | undefined): one <section> per lesson section with h2, its paragraphs, a CodeBlock (label is the section title + " example"), then <p className="output-label">Output</p> and <pre className="output">. Then <section className="exercise"> with h2 "Exercise", the task, hints as <ul>, and <details><summary>Show solution</summary> containing a CodeBlock and the output.
- If there is no lesson: the stage's exercise text and <p className="notice">The detailed lesson for this stage is not written yet.</p>
- <nav className="stage-nav" aria-label="Stages"> with links to the previous and next stage when they exist: href "#stage-N", text "Previous: title" / "Next: title".
Output only the code.
~~~

## 3. Tách trang chủ

- **AI:** Groq
- **File gửi kèm:** `learn-dotnet/src/App.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/components/HomePage.tsx`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
This file will move from src/App.tsx to src/components/HomePage.tsx. Rename the component to HomePage (default export) and fix the relative imports: './content' becomes '../content', './components/X' becomes './X'. Change nothing else. Output only the code.
~~~

## 4. Chuyển trang theo địa chỉ

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/App.tsx`
- **Kết quả:** Lỗi build `JSX`, sửa ở mục 7.

### Nguyên văn lời giao việc

~~~text
Write src/App.tsx, React 19 + TypeScript strict, default export function App(). It switches between two pages using the URL hash, without any router library.
- Imports: useEffect, useState from 'react'; HomePage from './components/HomePage'; StagePage from './components/StagePage' (prop number: number); stages from './content'; './stages.css'.
- A helper getStageNumber(hash: string): number | null returns N for "#stage-N" when N is between 1 and stages.length, otherwise null.
- State holds window.location.hash, updated by a 'hashchange' listener that is removed on cleanup.
- An effect that runs when the hash changes: on a stage page call window.scrollTo(0, 0); on the home page, if the hash is not empty, call document.getElementById(hash.slice(1))?.scrollIntoView().
- Render <StagePage key={n} number={n} /> when there is a stage number, otherwise <HomePage />.
Output only the code.
~~~

## 5. Làm thẻ bấm được

- **AI:** Groq
- **File gửi kèm:** `learn-dotnet/src/components/LearningPath.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/components/LearningPath.tsx`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
Change only the h3 of each stage: its title text must be wrapped in <a className="stage-link" href={"#stage-" + (index + 1)}>title</a>, using the existing index variable name. CSS will stretch this link over the whole card, so do not add onClick handlers. Keep everything else the same. Output only the full code.
~~~

## 6. Viết CSS

- **AI:** Gemini
- **File gửi kèm:** `learn-dotnet/src/index.css`, `learn-dotnet/src/components/StagePage.tsx`, `learn-dotnet/src/components/LearningPath.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages.css`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
Write stages.css, loaded together with the existing index.css. Contain only new rules, reuse the same colors and spacing, and do not repeat or override unrelated rules.
1. Clickable stage card: li.stage is position: relative; .stage-link inherits color, has no underline, and its ::after covers the whole card (content "", position absolute, inset 0, same border radius). The checkbox label inside .stage-header has position: relative and z-index: 1 so it stays clickable above the link. The card gets an accent border on hover, and a visible outline on the card when .stage-link has :focus-visible.
2. Stage page (.stage-page and the classes in StagePage.tsx): same centered max-width and side padding as the home page content, top padding, .stage-count small and muted, .output-label small and bold, .notice and .exercise as light boxes with an accent left border, .stage-nav as a wrapping flex row with the links at both ends, readable at 360px with no horizontal page scroll.
Output only the CSS.
~~~

## 7. Sửa lỗi build

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/App.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/App.tsx`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
The build fails with: src/App.tsx(14,32): error TS2503: Cannot find namespace 'JSX'.
Remove the return type annotation of App. Change nothing else. Output only the full code.
~~~

## 8. Sửa bài Basics

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/lessons.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/lessons.ts`
- **Kết quả:** Nội dung đúng, nhưng câu trả lời **bị cắt** nên file thiếu đoạn cuối.

### Nguyên văn lời giao việc

~~~text
Fix this file. Keep the structure, the interfaces and everything not mentioned:
1. Remove every Markdown asterisk around words in paragraphs, hints and task (write Program.cs, not *Program.cs*). Keep the real comment marks /* and */ in the syntax section.
2. Project structure: the .csproj file holds settings such as the target .NET version and the packages used. The project name comes from the file name, so do not say the file contains it.
3. C# syntax basics: the example must print something. Use a program with a single-line comment, a multi-line comment, and two variables named value and Value (int 1 and int 2) that are both printed, each on its own line. Set output to match.
4. Variables and types: replace the "Common primitive types are:" paragraph and the four "- " paragraphs with one paragraph that explains string, int, double and bool in a sentence. Say "Every variable has a fixed type" instead of "You must declare the type". In the example, do not print height: print name, age and isStudent on three separate lines, and declare one more variable with var that is printed too. Use no unused variables, so remove height.
5. No code or solution value may start with an empty line: put the first line of code right after the opening backtick.
Output only the full code.
~~~

## 9. Viết nốt file bị cắt

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/lessons.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/lessons.ts`
- **Kết quả:** Đạt: 6/6 ví dụ chạy đúng.

### Nguyên văn lời giao việc

~~~text
lessons.ts was cut off at "exercise: {". Output the complete file: keep everything before that point exactly as it is, then finish the exercise object and close all brackets.
Exercise: task "Store your name and age in variables and print a greeting that includes both values."; hints: "Declare a string variable for the name and an int variable for the age.", "Use string interpolation (the $ prefix) to combine the variables with the greeting text.";
solution is a String.raw template literal, first line right after the backtick, that declares name "Charlie" and age 28 and prints Hi, Charlie! You are 28 years old. with C# interpolation; output is that printed text.
Also, in the first paragraph of "Project structure", say that the .csproj file holds the target .NET version and the packages the project uses.
Output only the code.
~~~

## 10. Viết phần chấm bài

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/checkCode.ts`
- **Kết quả:** **Hỏng:** chấm sai 10/37 câu, có câu làm treo trang.

### Nguyên văn lời giao việc

~~~text
Write checkCode.ts: pure TypeScript (strict), no imports, no DOM. It compares C# code typed by a beginner with known answers. It does not run C#.
Exports:
export type Challenge =
  | { kind: 'exact'; prompt: string; answers: string[]; output: string }
  | { kind: 'greeting'; prompt: string };
export type CheckResult = { ok: true; output: string } | { ok: false; hint: string };
export function checkCode(code: string, challenge: Challenge): CheckResult

Normalizing (used for typed code and answers): replace curly double quotes with "; remove // and /* */ comments that are outside string literals; outside string literals remove all whitespace, except keep one space between two identifier characters (so "int   age=30 ;" equals "int age = 30;"). Text inside double quotes stays exactly as typed, including spaces. Write it as a character scanner, not one big regex.

kind 'exact': compare the normalized code with each normalized answer. First match of this list decides:
1. nothing left after normalizing -> "Type your code first."
2. equal -> ok with challenge.output
3. equal ignoring letter case -> "Check upper and lower case: C# is case-sensitive."
4. equal after removing all ; from both -> "Every statement ends with one semicolon (;)."
5. the code has a ' or equals the answer after removing all " and ' and all whitespace from both -> "Put text between double quotes."
6. equal after emptying every string literal in both -> "The text between the quotes is different. Check every letter, space and sign."
7. the number of ( and ) outside strings differs -> "Check the parentheses: every ( needs a )."
8. otherwise -> "Not quite. Compare your code with the example above."

kind 'greeting': the learner stores their own name and age in variables and prints both. Check in this order:
1. empty -> "Type your code first."
2. split normalized code into statements at ; outside strings. If text remains after the last ; -> "Every statement ends with one semicolon (;)."
3. a declaration `string x="..."` or `var x="..."` must exist -> otherwise "Store your name in a string variable, for example: string name = \"Ann\";"
4. a declaration `int y=digits` or `var y=digits` must exist -> otherwise "Store your age in an int variable, for example: int age = 20;"
5. a statement Console.WriteLine(...) must exist. If it exists only with different letter case -> the case-sensitive hint from above. If missing -> "Print the greeting with Console.WriteLine."
6. The argument must be either one interpolated string $"..." or parts joined with + (string literals, interpolated strings, variable names). Evaluate it: replace {variable} with its value. An unknown variable or an argument that cannot be evaluated -> "Use the variable names exactly as you declared them, for example: $\"Hi, {name}! You are {age}.\""
7. The argument must use both the name variable and the age variable -> otherwise "Print both variables: the name and the age."
Then ok with the evaluated text as output. Several Console.WriteLine statements are allowed: evaluate all, join the outputs with \n, and require that together they use both variables. Any other statement -> the hint from step 8 of 'exact' without "above": "Not quite. Compare your code with the solution."
Every hint is a constant. Output only the code.
~~~

## 11. Viết 6 đề bài

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/practice.ts`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
Write practice.ts. Start with: import type { Challenge } from './checkCode';
Export const practice: Record<number, Challenge[]> with key 1 (stage number) holding exactly these 6 challenges in this order. Challenge is { kind: 'exact'; prompt; answers: string[]; output } or { kind: 'greeting'; prompt }.
Answers are C# code in String.raw template literals, several statements on separate lines. Where a variable is declared, add a second answer using var instead of the type.
1. exact. Prompt: Type the line that prints: Hello, .NET!   Output: Hello, .NET!
2. exact. Prompt: Print "Good " with Console.Write, then "morning!" with Console.WriteLine.   Output: Good morning!
3. exact. Prompt: Declare an int variable named count with the value 5, then print it.   Output: 5
4. exact. Prompt: Declare a bool variable named isReady with the value true, then print it.   Output: True
5. exact. Prompt: Declare a string variable named city with the value "Hue", then use string interpolation to print: I live in Hue   Output: I live in Hue
6. greeting. Prompt: Type your solution here. Use your own name and age.
Output only the code.
~~~

## 12. Viết ô Try it

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/components/TryIt.tsx`
- **Kết quả:** Sai đường dẫn file CSS.

### Nguyên văn lời giao việc

~~~text
Write TryIt.tsx, React 19 + TypeScript strict: export default function TryIt({ challenge }: { challenge: Challenge }).
Imports: useId, useState from 'react' (and "import type" for event types if needed); checkCode from '../checkCode'; import type { Challenge, CheckResult } from '../checkCode'; '../tryit.css'.
Markup: <section className="try-it" aria-labelledby={titleId}> with <h3 id={titleId}>Try it</h3>, <p id={promptId} className="try-prompt">{challenge.prompt}</p>, then a <form> with
- <textarea className="try-input" aria-label="Your C# code" aria-describedby={promptId} rows={4} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" placeholder="Type your code here">
- <div className="try-actions"><button type="submit" className="try-run">Run</button><span className="try-key">Ctrl + Enter</span></div>
Submit (button, or Ctrl+Enter / Cmd+Enter in the textarea via form.requestSubmit()) calls preventDefault and sets result = checkCode(code, challenge). Editing the text clears the old result.
After the form: <div className="try-result" role="status"> always in the DOM, containing when there is a result:
- ok: <p className="try-ok">Success! Your code is correct.</p> and <pre className="try-output">{output}</pre>
- not ok: <p className="try-fail">{hint}</p>
Output only the code.
~~~

## 13. Đưa ô Try it vào trang

- **AI:** Groq
- **File gửi kèm:** `learn-dotnet/src/components/StagePage.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/components/StagePage.tsx`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
Add the practice console to this page and change nothing else:
- import TryIt from './TryIt'; import { practice } from '../practice';
- before the return: const challenge = practice[number]?.[current];  (use the real name of the part index state variable)
- for a section part: render {challenge && <TryIt key={`${number}-${current}`} challenge={challenge} />} directly after the EditorTerminal of the section
- for the exercise part of a stage that has a lesson: render the same line after the hints list and before the <details className="solution">
Output only the complete code.
~~~

## 14. Viết CSS cho ô Try it

- **AI:** Gemini
- **File gửi kèm:** `learn-dotnet/src/components/TryIt.tsx`, `learn-dotnet/src/classroom.css`
- **AI ghi kết quả vào:** `learn-dotnet/src/tryit.css`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
Write tryit.css for the TryIt component. It is shown inside .classroom, where classroom.css resets elements with rules like ".classroom button" and ".classroom pre", so start every selector with ".classroom .try-it".
Design: it must stand out from the read-only editor and terminal above it: white box, 2px accent border #512bd4, rounded, padding, margin 32px 0. h3 in accent color. .try-input: full width, box-sizing border-box, dark background #0c0c0c, text #e6e6f0, monospace 16px, line-height 1.6, vertical resize only, readable placeholder, clear focus outline. .try-run: solid accent button, white bold text, hover state. .try-key small muted. .try-ok bold dark green on light green box, .try-fail dark red on light red box, both with padding and a left border. .try-output: black background, light green monospace text, white-space pre-wrap, overflow-wrap anywhere. Contrast at least 4.5:1. Works at 360px. No animations.
Output only the CSS, nothing that is already in classroom.css.
~~~

## 15. Viết lại phần chấm bài

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/checkCode.ts`
- **Kết quả:** Còn sai 1/37 câu.

### Nguyên văn lời giao việc

~~~text
Write checkCode.ts: pure TypeScript (strict, no unused variables), no imports, no DOM. It compares beginner C# code with known answers, it does not run C#. Keep it short: tokenize once, then work only on tokens.

export type Challenge =
  | { kind: 'exact'; prompt: string; answers: string[]; output: string }
  | { kind: 'greeting'; prompt: string };
export type CheckResult = { ok: true; output: string } | { ok: false; hint: string };
export function checkCode(code: string, challenge: Challenge): CheckResult

TOKENIZER: first replace curly double quotes (\u201C \u201D) with ". Then loop with one regex with the sticky or global flag and matchAll, so it always moves forward and can never loop forever. Token = { type: 'word' | 'string' | 'interpolated' | 'symbol'; text: string }.
Alternatives in order: // comment to end of line (skip), /* */ comment (skip), whitespace (skip), $"..." (interpolated, text = content without $ and quotes), "..." (string, text = content without quotes), [\p{L}\p{N}_]+ with the u flag (word), any other single character (symbol). Strings do not span lines.

kind 'exact'. Two token lists are equal when types and texts are equal. Check in this order, against every answer:
1. no tokens -> "Type your code first."
2. equal -> ok with challenge.output
3. equal when all texts are lowercased -> "Check upper and lower case: C# is case-sensitive."
4. equal after removing ; tokens from both -> "Every statement ends with one semicolon (;)."
5. the flat text is equal: join all token texts, remove every whitespace, ' " and $ character, on both sides -> "Put text between double quotes." But if the code contains the same number of string tokens and interpolated tokens as the answer, skip this rule.
6. equal when the text of string and interpolated tokens is ignored -> "The text between the quotes is different. Check every letter, space and sign."
7. the typed code itself has a different number of ( and ) symbols -> "Check the parentheses: every ( needs a )."
8. otherwise -> "Not quite. Compare your code with the example above."

kind 'greeting': the learner stores their own name and age and prints both.
1. no tokens -> "Type your code first."
2. the last token is not ; -> "Every statement ends with one semicolon (;)."
3. split into statements at ; tokens, ignore empty ones. Classify each one by its exact tokens:
   name declaration: string|var, word, =, string token (nothing else). Age declaration: int|var, word, =, word of digits only. Print: Console . WriteLine ( ...argument tokens... )
4. no name declaration -> "Store your name in a string variable, for example: string name = \"Ann\";"
5. no age declaration -> "Store your age in an int variable, for example: int age = 20;"
6. no print statement: if one exists when lowercased -> the case hint from 'exact', else -> "Print the greeting with Console.WriteLine."
7. any statement that is none of the three kinds -> "Not quite. Compare your code with the solution."
8. evaluate each print: the argument is one or more operands separated by + symbols. Operand: string token (its text as is, {x} is NOT replaced and does NOT count as using a variable), interpolated token (replace each {x} with the value of variable x, trimmed), or one word that is a variable. Remember which variables were used. Unknown variable or anything else -> "Use the variable names exactly as you declared them, for example: $\"Hi, {name}! You are {age}.\""
9. the name and age variables were not both used -> "Print both variables: the name and the age."
10. ok, output = printed lines joined with \n. Quotes are never part of the output.

These cases must work:
exact, answer Console.WriteLine("Hello, .NET!"); : with curly quotes -> ok. Console.WriteLine(Hello, .NET!); and the version with single quotes -> rule 5. Two spaces inside the text -> rule 6.
exact, answer int count = 5; Console.WriteLine(count); : "int   count=5 ;Console.WriteLine( count );" -> ok. "int count = 5;" alone -> rule 8. Missing ; after 5 -> rule 4.
greeting: string name = "Long"; int age = 20; Console.WriteLine($"Hi, {name}! You are {age}."); -> ok, output: Hi, Long! You are 20.
greeting with Console.WriteLine("Hi {name} {age}"); without the $ -> rule 9.
Output only the code.
~~~

## 16. Sửa đường dẫn CSS

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/components/TryIt.tsx`
- **AI ghi kết quả vào:** `learn-dotnet/src/components/TryIt.tsx`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
The build cannot resolve './tryit.css'. The file is src/tryit.css and this component is src/components/TryIt.tsx, so the import must be '../tryit.css'. Change nothing else. Output only the complete code.
~~~

## 17. Sửa gợi ý dấu ngoặc

- **AI:** Groq (bị cắt), sau đó OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/checkCode.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/checkCode.ts`
- **Kết quả:** Groq bị cắt, chuyển cho OpenRouter thì đạt: 37/37.

### Nguyên văn lời giao việc

~~~text
In kind 'exact', the parentheses rule compares the typed code with the answer. It must look only at the typed code: show the hint when its number of ( differs from its number of ). Remove what becomes unused. Change nothing else. Output only the complete code.
~~~
