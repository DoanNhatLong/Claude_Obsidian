"""Generate an Obsidian concept note by chaining multiple free AI APIs.

Usage:
    python tools/ai_note.py "Unit of Work"
    python tools/ai_note.py "Unit of Work" --pipeline groq,gemini,openrouter --force

Step 1 (drafter) writes the note, each next step (reviewer) improves it.
Uses only the Python standard library.
"""
import argparse
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

VAULT = Path(__file__).resolve().parent.parent
LEARNING_DIR = VAULT / "20 Learning"
TEMPLATE = VAULT / "99 Templates" / "Concept Template.md"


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
        headers={"Content-Type": "application/json", **headers},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        body = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {error.code} from {url}: {body[:500]}") from error


def call_openai_compatible(base_url: str, key: str, model: str, prompt: str) -> str:
    data = post_json(
        f"{base_url}/chat/completions",
        {"model": model, "messages": [{"role": "user", "content": prompt}]},
        {"Authorization": f"Bearer {key}"},
    )
    return data["choices"][0]["message"]["content"]


def call_groq(env: dict, prompt: str) -> str:
    return call_openai_compatible(
        "https://api.groq.com/openai/v1", env["GROQ_API_KEY"], env["GROQ_MODEL"], prompt
    )


def call_openrouter(env: dict, prompt: str) -> str:
    return call_openai_compatible(
        "https://openrouter.ai/api/v1", env["OPENROUTER_API_KEY"], env["OPENROUTER_MODEL"], prompt
    )


def call_gemini(env: dict, prompt: str) -> str:
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"{env['GEMINI_MODEL']}:generateContent"
    )
    data = post_json(
        url,
        {"contents": [{"parts": [{"text": prompt}]}]},
        {"x-goog-api-key": env["GEMINI_API_KEY"]},
    )
    return data["candidates"][0]["content"]["parts"][0]["text"]


PROVIDERS = {
    "groq": (call_groq, "GROQ_API_KEY"),
    "gemini": (call_gemini, "GEMINI_API_KEY"),
    "openrouter": (call_openrouter, "OPENROUTER_API_KEY"),
}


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


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("concept", help="Concept name, becomes the note title")
    parser.add_argument("--pipeline", help="Comma-separated providers, e.g. groq,gemini")
    parser.add_argument("--force", action="store_true", help="Overwrite an existing note")
    args = parser.parse_args()

    env = load_env(VAULT / ".env")
    pipeline = [p.strip() for p in (args.pipeline or env.get("PIPELINE", "groq,gemini")).split(",") if p.strip()]

    for name in pipeline:
        if name not in PROVIDERS:
            print(f"Unknown provider '{name}'. Available: {', '.join(PROVIDERS)}")
            return 1
        key_name = PROVIDERS[name][1]
        if not env.get(key_name) or env[key_name].startswith("your_"):
            print(f"Missing {key_name} in .env")
            return 1

    target = LEARNING_DIR / f"{args.concept}.md"
    if target.exists() and not args.force:
        print(f"Note already exists: {target} (use --force to overwrite)")
        return 1

    notes = sorted(p.stem for p in LEARNING_DIR.glob("*.md") if p.stem != args.concept)
    template = TEMPLATE.read_text(encoding="utf-8")

    text = ""
    for index, name in enumerate(pipeline):
        call = PROVIDERS[name][0]
        role = "Drafting" if index == 0 else "Reviewing"
        print(f"[{index + 1}/{len(pipeline)}] {role} with {name}...")
        prompt = draft_prompt(args.concept, template, notes) if index == 0 else review_prompt(args.concept, text, notes)
        text = strip_code_fence(call(env, prompt))

    footer = f"\n---\n*Generated by: {' -> '.join(pipeline)}*\n"
    target.write_text(text + footer, encoding="utf-8")
    print(f"Saved: {target}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except RuntimeError as error:
        print(f"Error: {error}")
        sys.exit(1)
