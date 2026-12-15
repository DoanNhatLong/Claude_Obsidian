export interface Term {
  name: string;
  text: string;
}

export interface Stage {
  title: string;
  goal: string;
  topics: string;
  exercise: string;
}

export interface Step {
  title: string;
  code: string;
  label: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ExternalLink {
  text: string;
  url: string;
}

// Intro
export const intro = `.NET is a free, open‑source platform for building many kinds of software.`;

// Core concepts
export const concepts: Term[] = [
  {
    name: 'C#',
    text: 'is the main language you will write in.'
  },
  {
    name: 'Runtime (CLR)',
    text: 'runs your compiled code, manages memory, and provides services like garbage collection.'
  },
  {
    name: 'Base Class Library (BCL)',
    text: 'supplies ready‑made types for strings, collections, file I/O, networking, etc.'
  },
  {
    name: 'SDK',
    text: 'contains the compiler, tools, and templates you need to create, build, and publish .NET apps.'
  }
];

// Summary of concepts
export const conceptsSummary = `All of these pieces work together: you write C# code, the SDK compiles it to an assembly, the CLR executes it, and the BCL gives you the building blocks.`;

// Application types
export const appTypes: Term[] = [
  {
    name: 'Console apps',
    text: 'simple command-line tools created with the console template.'
  },
  {
    name: 'Desktop apps',
    text: 'Windows Forms or WPF applications for rich UI.'
  },
  {
    name: 'Web apps',
    text: 'ASP.NET Core sites that run on any OS.'
  },
  {
    name: 'Mobile apps',
    text: '.NET MAUI apps for iOS and Android.'
  },
  {
    name: 'Cloud services',
    text: 'Azure Functions or minimal APIs for serverless workloads.'
  }
];

// Learning stages
export const stages: Stage[] = [
  {
    title: 'Basics',
    goal: 'Write and run a simple program',
    topics: 'C# syntax, variables, Console.WriteLine, project structure',
    exercise: 'Create a program that prints your name.'
  },
  {
    title: 'Control flow',
    goal: 'Make decisions and repeat actions',
    topics: 'if/else, switch, loops, methods',
    exercise: 'Build a number‑guessing game that runs in the console.'
  },
  {
    title: 'Data handling',
    goal: 'Store and manipulate collections',
    topics: 'Arrays, lists, dictionaries, LINQ basics',
    exercise: 'Read a list of words and output them in alphabetical order.'
  },
  {
    title: 'Object‑oriented',
    goal: 'Model real‑world concepts',
    topics: 'Classes, objects, inheritance, interfaces',
    exercise: 'Define a Car class with properties and a method that prints its details.'
  },
  {
    title: 'Project structure',
    goal: 'Organize larger code bases',
    topics: 'Namespaces, multiple files, NuGet packages',
    exercise: 'Add a NuGet package (e.g., Newtonsoft.Json) and serialize an object.'
  },
  {
    title: 'First web API',
    goal: 'Expose data over HTTP',
    topics: 'ASP.NET Core minimal API, routing, dependency injection, testing with curl',
    exercise: 'Create a tiny API that returns a JSON list of books.'
  }
];

// Download link
export const downloadUrl = 'https://dotnet.microsoft.com/download';

// Step‑by‑step instructions
export const steps: Step[] = [
  {
    title: 'create the project and change to its directory',
    code: `dotnet new console -n HelloDotNet
cd HelloDotNet`,
    label: 'Bash commands to create a new console project and navigate into it'
  },
  {
    title: 'open Program.cs and replace its content with the following code',
    code: `// Program.cs
Console.WriteLine("Hello, .NET world!");`,
    label: 'C# source that writes a greeting to the console'
  },
  {
    title: 'run the program',
    code: `dotnet run`,
    label: 'Bash command that builds and runs the console application'
  }
];

// Program output
export const programOutput = `Hello, .NET world!`;

// Frequently asked questions
export const faqs: Faq[] = [
  {
    question: 'Do I need Visual Studio?',
    answer: 'No. The .NET SDK works from any command line, and you can edit code in VS Code, Vim, or any text editor.'
  },
  {
    question: 'What’s the difference between .NET and .NET Framework?',
    answer: '.NET (the current, cross‑platform runtime) runs on Windows, macOS, and Linux. .NET Framework is Windows‑only and is no longer receiving new features.'
  },
  {
    question: 'Is C# the only language?',
    answer: 'No. .NET also supports F#, Visual Basic, and other languages, but C# is the most widely used for beginners.'
  },
  {
    question: 'How do I add external libraries?',
    answer: 'Use the NuGet package manager with dotnet add package <PackageName>; the SDK resolves and restores them automatically.'
  }
];

// External resources
export const links: ExternalLink[] = [
  {
    text: 'Download the SDK and try more tutorials',
    url: 'https://dotnet.microsoft.com/download'
  },
  {
    text: 'Deep dive into documentation and samples',
    url: 'https://learn.microsoft.com/dotnet/'
  },
  {
    text: 'Explore C# language features and best practices',
    url: 'https://learn.microsoft.com/dotnet/csharp/'
  }
];
