---
type: project
status: active
created: 2026-12-15
tags: [project, dotnet]
---

# Learn DotNet

## What is .NET
.NET is a free, open‑source platform for building many kinds of software.  
- **C#** is the main language you will write in.  
- The **runtime** (also called the CLR) runs your compiled code, manages memory, and provides services like garbage collection.  
- The **Base Class Library (BCL)** supplies ready‑made types for strings, collections, file I/O, networking, etc.  
- The **SDK** contains the compiler, tools, and templates you need to create, build, and publish .NET apps.

All of these pieces work together: you write C# code, the SDK compiles it to an assembly, the CLR executes it, and the BCL gives you the building blocks.

## What you can build
- **Console apps** – simple command-line tools created with the console template.  
- **Desktop apps** – Windows Forms or WPF applications for rich UI.  
- **Web apps** – ASP.NET Core sites that run on any OS.  
- **Mobile apps** – .NET MAUI apps for iOS and Android.  
- **Cloud services** – Azure Functions or minimal APIs for serverless workloads.

## Learning path
| Stage | Goal | Topics | Mini exercise |
|------|------|--------|---------------|
| 1 Basics | Write and run a simple program | C# syntax, variables, `Console.WriteLine`, project structure | Create a program that prints your name. |
| 2 Control flow | Make decisions and repeat actions | `if/else`, `switch`, loops, methods | Build a number‑guessing game that runs in the console. |
| 3 Data handling | Store and manipulate collections | Arrays, lists, dictionaries, LINQ basics | Read a list of words and output them in alphabetical order. |
| 4 Object‑oriented | Model real‑world concepts | Classes, objects, inheritance, interfaces | Define a `Car` class with properties and a method that prints its details. |
| 5 Project structure | Organize larger code bases | Namespaces, multiple files, NuGet packages | Add a NuGet package (e.g., `Newtonsoft.Json`) and serialize an object. |
| 6 First web API | Expose data over HTTP | ASP.NET Core minimal API, routing, dependency injection, testing with `curl` | Create a tiny API that returns a JSON list of books. |

Follow the stages in order; each builds on the previous one.

## Your first program
Download the SDK from https://dotnet.microsoft.com/download.

**Step (a): create the project and change to its directory**

```bash
dotnet new console -n HelloDotNet
cd HelloDotNet
```

**Step (b): open `Program.cs` and replace its content with the following code**

```csharp
// Program.cs
Console.WriteLine("Hello, .NET world!");
```

**Step (c): run the program**

```bash
dotnet run
```

**Output**

```
Hello, .NET world!
```

That’s all the code needed to see something on the screen.

## Common beginner questions
**Q1: Do I need Visual Studio?**  
A: No. The .NET SDK works from any command line, and you can edit code in VS Code, Vim, or any text editor.

**Q2: What’s the difference between .NET and .NET Framework?**  
A: .NET (the current, cross‑platform runtime) runs on Windows, macOS, and Linux. .NET Framework is Windows‑only and is no longer receiving new features.

**Q3: Is C# the only language?**  
A: No. .NET also supports F#, Visual Basic, and other languages, but C# is the most widely used for beginners.

**Q4: How do I add external libraries?**  
A: Use the NuGet package manager with `dotnet add package <PackageName>`; the SDK resolves and restores them automatically.

## Where to go next
- Download the SDK and try more tutorials: https://dotnet.microsoft.com/download  
- Deep dive into documentation and samples: https://learn.microsoft.com/dotnet/  
- Explore C# language features and best practices: https://learn.microsoft.com/dotnet/csharp/
