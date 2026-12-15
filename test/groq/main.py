"""Console check for the Groq API key.

Usage (from the vault root):
    python test/groq/main.py

Reads GROQ_API_KEY and GROQ_MODEL from the vault .env file.
Exit code: 0 = key works, 1 = something failed.
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ENV_FILE = Path(__file__).resolve().parents[2] / ".env"
BASE_URL = "https://api.groq.com/openai/v1"


def load_env(path: Path) -> dict:
    env = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                name, value = line.split("=", 1)
                env[name.strip()] = value.strip()
    return env


def request_json(path: str, key: str, payload: dict | None = None) -> dict:
    request = urllib.request.Request(
        BASE_URL + path,
        data=json.dumps(payload).encode("utf-8") if payload else None,
        headers={
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            # The default urllib User-Agent may be blocked by the API gateway.
            "User-Agent": "api-key-check/1.0",
        },
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    env = load_env(ENV_FILE)
    key = env.get("GROQ_API_KEY", "")
    model = env.get("GROQ_MODEL", "")

    if not key or key.startswith("your_"):
        print("[FAIL] GROQ_API_KEY is missing in .env")
        return 1

    try:
        models = sorted(m["id"] for m in request_json("/models", key)["data"])
        print(f"[OK]   Key accepted, {len(models)} models available:")
        for name in models:
            print(f"         {name}")

        if model not in models:
            print(f"[FAIL] GROQ_MODEL '{model}' is not available, pick one from the list above")
            return 1

        started = time.perf_counter()
        reply = request_json("/chat/completions", key, {
            "model": model,
            "messages": [{"role": "user", "content": "Reply with one short sentence: what is CQRS?"}],
        })
        elapsed = time.perf_counter() - started
        print(f"[OK]   Chat with {model} ({elapsed:.2f}s): {reply['choices'][0]['message']['content']}")
        return 0
    except urllib.error.HTTPError as error:
        print(f"[FAIL] HTTP {error.code}: {error.read().decode('utf-8', errors='replace')[:500]}")
    except urllib.error.URLError as error:
        print(f"[FAIL] Network error: {error.reason}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
