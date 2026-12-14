---
type: concept
layer: application
level: beginner
status: learning
created: 2026-12-14
tags: [dotnet, concept, architecture]
---
# Application Layer

## Definition
Orchestrates use cases. Depends only on [[Domain Layer]].

## Contains
- [[CQRS]] handlers via [[MediatR]]
- [[Validator]]s
- [[Result Pattern]] for error handling

Part of [[Clean Architecture]].
