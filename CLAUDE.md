# Project Rules: Obsidian Trial Vault

This folder is a trial Obsidian vault used to learn how Obsidian works.

## Token Budget Confirmation
- Before starting any task estimated to consume more than ~10,000 tokens (reading many/large files, generating many notes, large refactors, web research, spawning subagents, etc.), STOP and notify the user first.
- The notice (in Vietnamese) must include:
  - What will be done
  - Rough token estimate and why it is that large
  - A cheaper alternative, if one exists
- Only proceed after the user explicitly agrees. If unsure whether a task exceeds the limit, ask.

## Vault Conventions
- Notes are plain Markdown (`.md`) files.
- Never delete or modify the `.obsidian/` folder (Obsidian settings) unless the user asks.

## AI Delegation (Claude as Orchestrator)
- When the user asks to design a feature or create a concept note, do NOT write the content yourself.
- Delegate to the pipeline:
  - Concept: `python tools/ai_note.py "<Concept>"`
  - Design: `python tools/ai_note.py --design "<requirement>" --name "<Short Title>"`
- Then read the generated file and check it against `40 AI/Review Checklist.md`.
- Report following the checklist verdict: PASS = one line, MINOR = fix + one line, FAIL = list issues and ask before re-running.
- If the pipeline fails (missing key, rate limit, model not found), report the error and ask before writing the content yourself.

### Exceptions: Claude writes directly (no delegation)
Important notes are written by Claude Code itself, never by the pipeline:
- The user marks the request as important/special (e.g. "quan trọng", "đặc biệt", "Claude tự viết").
- Conventions and rules: coding conventions, naming rules, architecture decisions (ADR), project-wide standards.
- Vault infrastructure: `CLAUDE.md`, templates in `99 Templates/`, `40 AI/Review Checklist.md`, prompts in `40 AI/Prompts/`, `tools/` code.
- Any note with property `priority: critical` (writing or editing it).
- If unsure whether a request is important, ask the user before choosing.
The token budget rule above still applies to these tasks.
