---
type: guide
tags: [ai, guide]
created: 2026-12-14
---
# AI Workflow

## Option A: Copy-paste (ChatGPT / Gemini free web)
1. Open a prompt in `40 AI/Prompts`
2. Copy it, replace `{{...}}`, paste into chat
3. Paste the answer back as a new note in `20 Learning`

## Option B: Copilot plugin (Gemini + Groq + OpenRouter)
1. Settings → Community plugins → Turn on → Browse → install **Copilot** → Enable
2. Copilot settings → API Keys: paste Gemini, Groq, OpenRouter keys
3. Copilot settings → Models: enable the models you want
4. Open chat (`Ctrl + P` → "Copilot: Open chat"), switch model in the dropdown
5. Try: "Explain [[CQRS]] using my notes"

> [!warning] Privacy
> Free tiers may use your data for training. Do not put secrets in notes.

## Option B2: Python pipeline (AIs working together)
Script: `tools/ai_note.py`. Keys in `.env` (git-ignored).

```
python tools/ai_note.py "Unit of Work"
python tools/ai_note.py "Specification Pattern" --pipeline groq,gemini,openrouter
```

Flow: first provider drafts → each next provider reviews → saved to `20 Learning`.

| Provider | Role idea | Get key |
|---|---|---|
| Groq | Fast drafter | console.groq.com |
| Gemini | Reviewer | aistudio.google.com |
| OpenRouter | Extra reviewer (`:free` models) | openrouter.ai |

## Option C: Claude Code (agent working directly on files)
Claude Code reads/writes notes here following `CLAUDE.md`.

## Why the vault is AI-friendly
- Consistent properties (`type`, `layer`, `level`, `status`)
- Small notes, one concept each
- Explicit `[[links]]` give context
