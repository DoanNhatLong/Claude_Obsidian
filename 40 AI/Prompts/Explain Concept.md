---
type: prompt
tags: [ai, prompt]
---
# Prompt: Explain Concept

```
Explain the .NET concept "{{concept}}" for a beginner.
Output Obsidian Markdown with:
- YAML frontmatter: type: concept, layer, level, status: learning, tags: [dotnet, concept]
- Sections: ## Definition, ## Example (short C# code), ## Related
- In Related, use [[wikilinks]] to these existing notes when relevant:
  Clean Architecture, Entity, Value Object, CQRS, Command, Query, MediatR, EF Core, Dapper
Keep it under 200 words. Write in English.
```
