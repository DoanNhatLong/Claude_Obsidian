---
type: concept
layer: domain
level: intermediate
status: learning
created: 2026-12-14
tags: [dotnet, concept, ddd]
---
# Domain Event

## Definition
Something that happened in the domain, e.g. `TicketCreated`.

## Flow
[[Entity]] raises event → [[MediatR]] notification handler reacts.
