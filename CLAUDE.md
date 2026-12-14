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
