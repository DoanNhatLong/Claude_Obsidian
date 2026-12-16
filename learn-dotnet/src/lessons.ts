import { controlFlow } from './stages/controlFlow';
import { dataHandling } from './stages/dataHandling';

export interface LessonSection {
    title: string;
    paragraphs: string[];
    code: string;
    output: string;
}

export interface Lesson {
    sections: LessonSection[];
    exercise: {
        task: string;
        hints: string[];
        solution: string;
        output: string;
    };
}

export const lessons: Record<number, Lesson> = {
    1: {
        sections: [
            {
                title: "Project structure",
                paragraphs: [
                    "A .NET console project is defined by a .csproj file. The file contains the target .NET version and the packages the project uses. When you create a new project called HelloDotNet, the file is named HelloDotNet.csproj.",
                    "The source code lives in Program.cs. With top‑level statements you can write the whole program directly in this file without declaring a class or a Main method.",
                    "When you build the project the compiler creates the bin and obj folders. bin holds the compiled binaries (DLL or EXE) and obj stores intermediate files used during the build.",
                    "A minimal hello‑world program consists of a single line that writes text to the console."
                ],
                code: String.raw`Console.WriteLine("Hello, .NET!");`,
                output: "Hello, .NET!"
            },
            {
                title: "Writing to the console",
                paragraphs: [
                    "The Console class provides static methods for interacting with the terminal. Console.WriteLine writes the supplied text and then moves the cursor to the next line.",
                    "Console.Write writes text without adding a line break, so the next output continues on the same line.",
                    "Both methods accept any object; the object is converted to a string using its ToString implementation."
                ],
                code: String.raw`Console.Write("Hello, ");
Console.WriteLine("world!");`,
                output: "Hello, world!"
            },
            {
                title: "C# syntax basics",
                paragraphs: [
                    "C# statements end with a semicolon. The compiler uses the semicolon to know where one statement finishes and the next begins.",
                    "Comments are ignored by the compiler. Single‑line comments start with //, while multi‑line comments are enclosed between /* and */.",
                    "C# is case‑sensitive, so value and Value are considered different identifiers."
                ],
                code: String.raw`// This is a single-line comment
/* This is a multi-line comment */
int value = 1;
int Value = 2;
Console.WriteLine(value);
Console.WriteLine(Value);`,
                output: "1\n2"
            },
            {
                title: "Variables and types",
                paragraphs: [
                    "C# is a statically typed language. Every variable has a fixed type, e.g., string for text, int for whole numbers, double for floating‑point numbers, and bool for true/false values.",
                    "The var keyword lets the compiler infer the type from the assigned value, but the variable still has a fixed type after inference."
                ],
                code: String.raw`string name = "Alice";
int age = 30;
bool isStudent = true;
var grade = 95;
Console.WriteLine(name);
Console.WriteLine(age);
Console.WriteLine(isStudent);
Console.WriteLine(grade);`,
                output: "Alice\n30\nTrue\n95"
            },
            {
                title: "Putting values into text",
                paragraphs: [
                    "C# supports string interpolation, which lets you embed expressions directly inside a string literal.",
                    "An interpolated string starts with a $ before the opening quote. Inside the string, expressions are placed in curly braces {}.",
                    "Interpolation makes code easier to read compared with concatenating many pieces with the + operator."
                ],
                code: String.raw`string name = "Bob";
int age = 25;
Console.WriteLine($"Hello, {name}. You are {age} years old.");`,
                output: "Hello, Bob. You are 25 years old."
            }
        ],
        exercise: {
            task: "Store your name and age in variables and print a greeting that includes both values.",
            hints: [
                "Declare a string variable for the name and an int variable for the age.",
                "Use string interpolation (the $ prefix) to combine the variables with the greeting text."
            ],
            solution: String.raw`string name = "Charlie";
int age = 28;
Console.WriteLine($"Hi, {name}! You are {age} years old.");`,
            output: "Hi, Charlie! You are 28 years old."
        }
    },
    2: controlFlow,
    3: dataHandling
};
