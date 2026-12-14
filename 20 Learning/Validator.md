---
type: concept
layer: application
level: beginner
status: learning
created: 2026-12-14
tags: [dotnet, concept, library]
---
# Validator

## Definition
FluentValidation class that checks a [[Command]] before the handler runs.

```csharp
RuleFor(x => x.Title).NotEmpty().MaximumLength(200);
```
