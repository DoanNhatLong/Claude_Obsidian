"""Console check for the Gemini API key.

Usage (from the vault root):
    python test/gemini/main.py [model]

Reads GEMINI_API_KEY and GEMINI_MODEL from the vault .env file.
Exit code: 0 = key works, 1 = something failed.
Daily limits are not exposed by the API: https://aistudio.google.com/rate-limit
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ENV_FILE = Path(__file__).resolve().parents[2] / ".env"
BASE_URL = "https://generativelanguage.googleapis.com/v1beta"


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
            "x-goog-api-key": key,
            "Content-Type": "application/json",
            "User-Agent": "api-key-check/1.0",
        },
    )
    with urllib.request.urlopen(request, timeout=90) as response:
        return json.loads(response.read().decode("utf-8"))


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    env = load_env(ENV_FILE)
    key = env.get("GEMINI_API_KEY", "")
    model = sys.argv[1] if len(sys.argv) > 1 else env.get("GEMINI_MODEL", "")

    if not key or key.startswith("your_"):
        print("[FAIL] GEMINI_API_KEY is missing in .env")
        return 1

    try:
        models = [m["name"].removeprefix("models/") for m in request_json("/models?pageSize=1000", key)["models"]]
        print(f"[OK]   Key accepted, {len(models)} models listed (not all are free)")

        if model not in models:
            print(f"[FAIL] GEMINI_MODEL '{model}' is not available. Flash models:")
            for name in sorted(m for m in models if "flash" in m):
                print(f"         {name}")
            return 1

        started = time.perf_counter()
        reply = request_json(f"/models/{model}:generateContent", key, {
            "contents": [{"parts": [{"text": "Reply with one short sentence: what is CQRS?"}]}],
        })
        elapsed = time.perf_counter() - started
        print(f"[OK]   Chat with {model} ({elapsed:.2f}s): {reply['candidates'][0]['content']['parts'][0]['text'].strip()}")
        return 0
    except urllib.error.HTTPError as error:
        print(f"[FAIL] HTTP {error.code}: {error.read().decode('utf-8', errors='replace')[:500]}")
    except (urllib.error.URLError, TimeoutError) as error:
        print(f"[FAIL] Network error: {error}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
