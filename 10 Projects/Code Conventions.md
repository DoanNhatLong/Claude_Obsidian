---
type: convention
priority: critical
created: 2026-12-15
tags: [convention, code]
---
# Code Conventions

Sent to every AI that writes or reviews code in this vault. Keep it short: one rule per line.
Used by: [[Learn DotNet]]

## Who Writes the Code
- `web/` (the Test Key tool): Claude Code writes all code itself. Never use the external AIs there.
- The learning project, such as `learn-dotnet/`: the external AIs write the code, Claude delegates and checks.

## Stack
- Websites use React + TypeScript + Vite, including static sites. No plain HTML pages.
- No extra libraries unless the task asks for them.

## Language
- Code, comments, UI text and file names are in English.

## React
- One component per file in `src/components/`, function components with a default export.
- Page text lives in a data file such as `src/content.ts`, not inside components.
- Text in data files is plain text: no Markdown marks, backticks or code fences.
- Import only what is used. Unused imports break the build.

## Interface
- Works at 360px width without horizontal page scrolling.
- Every control has a label and a visible keyboard focus.

## Secrets
- API keys stay in `.env`. Never put them in source files or browser code.
