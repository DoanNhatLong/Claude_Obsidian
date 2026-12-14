---
type: concept
layer: application
level: beginner
status: learning
created: 2026-12-14
tags: [dotnet, concept, pattern]
---
# CQRS

## Definition
Command Query Responsibility Segregation: separate writes from reads.

| Side | Note | Data access |
|---|---|---|
| Write | [[Command]] | [[EF Core]] |
| Read | [[Query]] | [[Dapper]] |

Dispatched via [[MediatR]].
