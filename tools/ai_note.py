"""Generate an Obsidian concept note by chaining multiple free AI APIs.

Usage:
    python tools/ai_note.py "Unit of Work"
    python tools/ai_note.py "Unit of Work" --pipeline groq,gemini,openrouter --force
    python tools/ai_note.py --design "Auto-assign tickets to the least busy agent" --name "Ticket Auto Assign"
    python tools/ai_note.py --design "..." --name "..." --dry-run   # print prompts, no API calls

Step 1 (drafter) writes the note, each next step (reviewer) improves it.
Uses only the Python standard library.
"""
import argparse
import difflib
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from ai_log import log_calls

VAULT = Path(__file__).resolve().parent.parent
LEARNING_DIR = VAULT / "20 Learning"
DESIGNS_DIR = VAULT / "10 Projects" / "Designs"
TEMPLATES_DIR = VAULT / "99 Templates"
INVALID_FILENAME_CHARS = re.compile(r'[<>:"/\\|?*]')


def load_env(path: Path) -> dict:
    env = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, value = line.split("=", 1)
                env[key.strip()] = value.strip()
    return env


def post_json(url: str, payload: dict, headers: dict) -> dict:
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "User-Agent": "ai-note/1.0", **headers},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            data = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        body = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {error.code} from {url}: {body[:500]}") from error
    # OpenRouter can report a provider error with HTTP 200.
    if "error" in data:
        raise RuntimeError(f"Error from {url}: {data['error']}")
    return data


def call_openai_compatible(base_url: str, key: str, model: str, prompt: str) -> tuple[str, int]:
    data = post_json(
        f"{base_url}/chat/completions",
        {"model": model, "messages": [{"role": "user", "content": prompt}]},
        {"Authorization": f"Bearer {key}"},
    )
    if data["choices"][0].get("finish_reason") == "length":
        raise RuntimeError("The answer was cut off: output limit reached")
    return data["choices"][0]["message"]["content"], data.get("usage", {}).get("total_tokens", 0)


def call_groq(env: dict, prompt: str) -> tuple[str, int]:
    return call_openai_compatible(
        "https://api.groq.com/openai/v1", env["GROQ_API_KEY"], env["GROQ_MODEL"], prompt
    )


def call_openrouter(env: dict, prompt: str) -> tuple[str, int]:
    return call_openai_compatible(
        "https://openrouter.ai/api/v1", env["OPENROUTER_API_KEY"], env["OPENROUTER_MODEL"], prompt
    )


def call_gemini(env: dict, prompt: str) -> tuple[str, int]:
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"{env['GEMINI_MODEL']}:generateContent"
    )
    data = post_json(
        url,
        {"contents": [{"parts": [{"text": prompt}]}]},
        {"x-goog-api-key": env["GEMINI_API_KEY"]},
    )
    if data["candidates"][0].get("finishReason") == "MAX_TOKENS":
        raise RuntimeError("The answer was cut off: output limit reached")
    tokens = data.get("usageMetadata", {}).get("totalTokenCount", 0)
    return data["candidates"][0]["content"]["parts"][0]["text"], tokens


PROVIDERS = {
    "groq": (call_groq, "GROQ_API_KEY"),
    "gemini": (call_gemini, "GEMINI_API_KEY"),
    "openrouter": (call_openrouter, "OPENROUTER_API_KEY"),
}


def describe_changes(before: str, after: str) -> str:
    if not before:
        return f"Wrote {len(after.splitlines())} lines"
    diff = [d[0] for d in difflib.ndiff(before.splitlines(), after.splitlines())]
    return f"Changed: +{diff.count('+')} / -{diff.count('-')} lines"


def strip_code_fence(text: str) -> str:
    text = text.strip()
    if text.startswith("```"):
        text = text.split("\n", 1)[1] if "\n" in text else ""
        if text.rstrip().endswith("```"):
            text = text.rstrip()[:-3]
    return text.strip() + "\n"


def draft_prompt(concept: str, template: str, notes: list[str]) -> str:
    return f"""Write an Obsidian note about the .NET concept "{concept}" for a beginner.
Follow this template exactly (fill YAML properties; set created to today's date):
{template}
Rules:
- English only, under 250 words, include a short C# example.
- In "## Related" use [[wikilinks]] ONLY to these existing notes: {", ".join(notes)}
- Output raw Markdown only, no code fence around the whole note."""


def review_prompt(concept: str, draft: str, notes: list[str]) -> str:
    return f"""You are reviewing an Obsidian note about the .NET concept "{concept}".
Fix technical mistakes, make explanations clearer, keep the YAML frontmatter and section structure.
Add [[wikilinks]] where relevant, but ONLY to these existing notes: {", ".join(notes)}
English only. Output the full corrected note as raw Markdown, no code fence, no comments.

NOTE:
{draft}"""


def design_draft_prompt(requirement: str, title: str, template: str, notes: list[str]) -> str:
    return f"""You are a senior .NET architect. Write a feature design document titled "{title}".
Requirement: {requirement}
Context: ASP.NET Core project using Clean Architecture, CQRS with MediatR, EF Core for writes, Dapper for reads.
Follow this template exactly (fill every section; set created to today's date):
{template}
Rules:
- English only, concise, tables where the template has tables.
- In "## Concepts Used" list concepts as [[wikilinks]]. Prefer these existing notes: {", ".join(notes)}
  If a needed concept is not in the list, write it as plain text followed by "(to learn)".
- Output raw Markdown only, no code fence around the whole document."""


def design_review_prompt(requirement: str, draft: str, notes: list[str]) -> str:
    return f"""You are reviewing a .NET feature design document.
Original requirement: {requirement}
Check: Clean Architecture layer rules, every write is a Command and every read is a Query,
business rules in the domain, missing edge cases (validation, concurrency, not-found, authorization),
database changes consistent with the domain model.
Fix problems directly, keep the YAML frontmatter and section structure.
[[wikilinks]] only to these existing notes: {", ".join(notes)}
English only. Output the full corrected document as raw Markdown, no code fence, no comments.

DOCUMENT:
{draft}"""


def safe_filename(name: str) -> str:
    cleaned = INVALID_FILENAME_CHARS.sub("", name).strip()
    return cleaned[:80] or "Untitled"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("text", help="Concept name, or the requirement when --design is used")
    parser.add_argument("--design", action="store_true", help="Create a design document instead of a concept note")
    parser.add_argument("--name", help="Design title / file name (default: derived from the requirement)")
    parser.add_argument("--dry-run", action="store_true", help="Print the first prompt and exit, no API calls")
    parser.add_argument("--pipeline", help="Comma-separated providers, e.g. groq,gemini")
    parser.add_argument("--force", action="store_true", help="Overwrite an existing note")
    args = parser.parse_args()

    env = load_env(VAULT / ".env")
    pipeline = [p.strip() for p in (args.pipeline or env.get("PIPELINE", "groq,gemini")).split(",") if p.strip()]

    if args.design:
        title = safe_filename(args.name or " ".join(args.text.split()[:6]))
        target = DESIGNS_DIR / f"{title}.md"
        template_name = "Design Template.md"
    else:
        title = safe_filename(args.text)
        target = LEARNING_DIR / f"{title}.md"
        template_name = "Concept Template.md"

    template = (TEMPLATES_DIR / template_name).read_text(encoding="utf-8")
    notes = sorted(p.stem for p in LEARNING_DIR.glob("*.md") if p.stem != title)

    def first_prompt() -> str:
        if args.design:
            return design_draft_prompt(args.text, title, template, notes)
        return draft_prompt(title, template, notes)

    def next_prompt(draft: str) -> str:
        if args.design:
            return design_review_prompt(args.text, draft, notes)
        return review_prompt(title, draft, notes)

    if args.dry_run:
        print(f"Target: {target}\nPipeline: {' -> '.join(pipeline)}\n\n{first_prompt()}")
        return 0

    for name in pipeline:
        if name not in PROVIDERS:
            print(f"Unknown provider '{name}'. Available: {', '.join(PROVIDERS)}")
            return 1
        key_name = PROVIDERS[name][1]
        if not env.get(key_name) or env[key_name].startswith("your_"):
            print(f"Missing {key_name} in .env")
            return 1

    if target.exists() and not args.force:
        print(f"Note already exists: {target} (use --force to overwrite)")
        return 1

    text = ""
    calls = []
    log_title = f"{'Design' if args.design else 'Concept'}: {title}"
    for index, name in enumerate(pipeline):
        task = "Draft" if index == 0 else "Review"
        print(f"[{index + 1}/{len(pipeline)}] {task} with {name}...")
        prompt = first_prompt() if index == 0 else next_prompt(text)
        record = {"ai": name, "model": env[f"{name.upper()}_MODEL"], "task": task, "tokens": 0}
        calls.append(record)
        started = time.perf_counter()
        try:
            answer, record["tokens"] = PROVIDERS[name][0](env, prompt)
            answer = strip_code_fence(answer)
        except Exception as error:
            record["seconds"] = time.perf_counter() - started
            record["result"] = f"FAILED: {str(error)[:200]}"
            log_calls(log_title, args.text, "None (pipeline failed)", calls)
            raise RuntimeError(f"{name} failed: {error}") from error
        record["seconds"] = time.perf_counter() - started
        record["result"] = describe_changes(text, answer)
        text = answer

    target.parent.mkdir(parents=True, exist_ok=True)
    footer = f"\n---\n*Generated by: {' -> '.join(pipeline)}*\n"
    target.write_text(text + footer, encoding="utf-8")
    log_calls(log_title, args.text, f"[[{title}]]", calls)
    print(f"Saved: {target}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except RuntimeError as error:
        print(f"Error: {error}")
        sys.exit(1)
