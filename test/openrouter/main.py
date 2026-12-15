"""Console check for the OpenRouter API key.

Usage (from the vault root):
    python test/openrouter/main.py

Reads OPENROUTER_API_KEY and OPENROUTER_MODEL from the vault .env file.
Exit code: 0 = key works, 1 = something failed.
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ENV_FILE = Path(__file__).resolve().parents[2] / ".env"
BASE_URL = "https://openrouter.ai/api/v1"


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
            "User-Agent": "api-key-check/1.0",
        },
    )
    with urllib.request.urlopen(request, timeout=90) as response:
        return json.loads(response.read().decode("utf-8"))


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    env = load_env(ENV_FILE)
    key = env.get("OPENROUTER_API_KEY", "")
    model = sys.argv[1] if len(sys.argv) > 1 else env.get("OPENROUTER_MODEL", "")

    if not key or key.startswith("your_"):
        print("[FAIL] OPENROUTER_API_KEY is missing in .env")
        return 1

    try:
        # /models is public on OpenRouter, only /key proves that the key is valid.
        info = request_json("/key", key)["data"]
        daily = info.get("free_model_daily_requests") or {}
        print(f"[OK]   Key accepted, free tier: {info.get('is_free_tier')}, spent: ${info.get('usage')}")
        print(f"       Free requests left today: {daily.get('remaining', '?')}/{daily.get('limit', '?')}")

        free_models = sorted(m["id"] for m in request_json("/models", key)["data"] if m["id"].endswith(":free"))
        print(f"[OK]   {len(free_models)} free models available:")
        for name in free_models:
            print(f"         {name}")

        if model not in free_models:
            print(f"[FAIL] OPENROUTER_MODEL '{model}' is not a free model, pick one from the list above")
            return 1

        started = time.perf_counter()
        reply = request_json("/chat/completions", key, {
            "model": model,
            "messages": [{"role": "user", "content": "Reply with one short sentence: what is CQRS?"}],
        })
        # OpenRouter can report a provider error with HTTP 200.
        if "error" in reply:
            print(f"[FAIL] {model}: {reply['error']}")
            return 1
        elapsed = time.perf_counter() - started
        print(f"[OK]   Chat with {model} ({elapsed:.2f}s): {reply['choices'][0]['message']['content']}")
        return 0
    except urllib.error.HTTPError as error:
        print(f"[FAIL] HTTP {error.code}: {error.read().decode('utf-8', errors='replace')[:500]}")
    except (urllib.error.URLError, TimeoutError) as error:
        print(f"[FAIL] Network error: {error}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
