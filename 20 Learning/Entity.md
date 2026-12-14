---
type: concept
layer: domain
level: beginner
status: learning
created: 2026-12-14
tags: [dotnet, concept, ddd]
---
# Entity

## Definition
An object with an identity (Id) that persists over time.

## Rules
- Private setters, factory method `Create(...)`
- Can raise a [[Domain Event]]

```csharp
public sealed class Ticket : Entity
{
    public string Title { get; private set; }
    public static Ticket Create(string title) => new() { Title = title };
}
```

See also: [[Value Object]], [[Domain Layer]]
