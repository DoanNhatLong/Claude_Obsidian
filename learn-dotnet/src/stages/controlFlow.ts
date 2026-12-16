import type { Lesson } from '../lessons';

export const controlFlow: Lesson = {
  sections: [
    {
      title: "Making decisions with if and else",
      paragraphs: [
        "The if statement lets your program choose between two paths based on a condition. The condition must evaluate to a bool value.",
        "You can chain else if blocks to test additional conditions, and an optional else block runs when none of the previous conditions are true.",
        "The operator == means equal to, != means not equal to, and >= means greater than or equal to. A single = stores a value, so it is not a comparison."
      ],
      code: String.raw`int temperature = 15;
if (temperature > 20)
{
    Console.WriteLine("Warm");
}
else if (temperature > 10)
{
    Console.WriteLine("Mild");
}
else
{
    Console.WriteLine("Cold");
}`,
      output: "Mild"
    },
    {
      title: "Choosing with switch",
      paragraphs: [
        "When you have many discrete values to compare, a switch statement is often clearer than many if‑else blocks.",
        "Each case label is one possible value, and every case that contains code must end, usually with break. If you forget it, the C# compiler reports an error.",
        "A default case is optional but useful for handling any values that were not explicitly listed."
      ],
      code: String.raw`string day = "Tuesday";
switch (day)
{
    case "Monday":
        Console.WriteLine("Start");
        break;
    case "Tuesday":
        Console.WriteLine("Second day");
        break;
    default:
        Console.WriteLine("Another day");
        break;
}`,
      output: "Second day"
    },
    {
      title: "Repeating with for",
      paragraphs: [
        "A for loop repeats a block of code a known number of times. It has three parts separated by semicolons: initialization, condition, and iterator.",
        "The initialization runs once before the first iteration, the condition is checked before each pass, and the iterator runs after each pass.",
        "i++ means add 1 to i, and in the example i starts at 1 and the loop stops when i is greater than 5."
      ],
      code: String.raw`for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);
}`,
      output: "1\n2\n3\n4\n5"
    },
    {
      title: "Repeating with while",
      paragraphs: [
        "A while loop repeats as long as its condition stays true. Use it when you don’t know in advance how many times you need to loop.",
        "Be careful to change something inside the loop; otherwise you get an endless loop that never ends.",
        "In the example, count++ adds 1 each time, so the condition becomes false after three passes."
      ],
      code: String.raw`int count = 0;
while (count < 3)
{
    Console.WriteLine("Loop");
    count++;
}`,
      output: "Loop\nLoop\nLoop"
    },
    {
      title: "Grouping code in methods",
      paragraphs: [
        "Methods let you give a name to a reusable piece of code. They can accept parameters and optionally return a value.",
        "Parameters act like local variables that receive the values you pass when calling the method.",
        "The return keyword sends a value back to the caller; if a method returns nothing you use void."
      ],
      code: String.raw`int Add(int a, int b)
{
    return a + b;
}
int result = Add(4, 5);
Console.WriteLine(result);`,
      output: "9"
    }
  ],
  exercise: {
    task: "A small guessing game without keyboard input. Declare an int named secret with the value 3 and an int named guess with the value 1. While guess is not equal to secret, print Too low and add 1 to guess. After the loop, print Correct!",
    hints: [
      "Use a while loop whose condition checks whether guess and secret are different.",
      "Inside the loop print the message and then increase guess by one.",
      "Place the final Console.WriteLine after the loop so it runs only once."
    ],
    solution: String.raw`int secret = 3;
int guess = 1;
while (guess != secret)
{
    Console.WriteLine("Too low");
    guess++;
}
Console.WriteLine("Correct!");`,
    output: "Too low\nToo low\nCorrect!"
  }
};
