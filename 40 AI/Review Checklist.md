---
type: guide
tags: [ai, checklist]
---
# Review Checklist

Used by Claude to check output from the AI pipeline (`tools/ai_note.py`).

## All notes
- [ ] Valid YAML frontmatter, follows the matching template's properties
- [ ] All sections of the template present, in order
- [ ] English only
- [ ] Every `[[link]]` points to an existing note (or is listed as a concept to learn)
- [ ] No invented libraries, APIs or method names
- [ ] C# code compiles in principle (syntax, naming)

## Concept notes
- [ ] Definition is correct and beginner-friendly
- [ ] Example matches the definition

## Design notes
- [ ] Follows [[Clean Architecture]] layer rules (dependencies point inward)
- [ ] Every write is a [[Command]], every read is a [[Query]] ([[CQRS]])
- [ ] Business rules live in the domain, not in endpoints
- [ ] Edge cases cover validation, concurrency, not-found, authorization
- [ ] Database changes are consistent with the domain model

## Verdict
- **PASS**: report one line (file path)
- **MINOR**: fix directly, report what was fixed in one line
- **FAIL**: report issues to the user, ask whether to re-run the pipeline
