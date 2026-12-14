---
tags: [kien-thuc, dotnet, kien-truc]
created: 2026-12-14
---
# Clean Architecture

## Các tầng
1. **Domain** — entity, logic nghiệp vụ, không phụ thuộc gì
2. **Application** — use case (CQRS command/query)
3. **Infrastructure** — database, dịch vụ bên ngoài
4. **API** — endpoint

> [!tip] Quy tắc phụ thuộc
> Tầng trong không được biết gì về tầng ngoài.

## Dùng ở đâu
- [[Project Ticket]]
