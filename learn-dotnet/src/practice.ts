import type { Challenge } from './checkCode';
import { controlFlowPractice } from './stages/controlFlowPractice';
import { dataHandlingPractice } from './stages/dataHandlingPractice';

export const practice: Record<number, Challenge[]> = {
  1: [
    {
      kind: 'exact',
      prompt: 'Type the line that prints: Hello, .NET!',
      answers: [
        String.raw`Console.WriteLine("Hello, .NET!");`,
      ],
      output: 'Hello, .NET!',
    },
    {
      kind: 'exact',
      prompt:
        'Print "Good " with Console.Write, then "morning!" with Console.WriteLine.',
      answers: [
        String.raw`Console.Write("Good ");
Console.WriteLine("morning!");`,
      ],
      output: 'Good morning!',
    },
    {
      kind: 'exact',
      prompt:
        'Declare an int variable named count with the value 5, then print it.',
      answers: [
        String.raw`int count = 5;
Console.WriteLine(count);`,
        String.raw`var count = 5;
Console.WriteLine(count);`,
      ],
      output: '5',
    },
    {
      kind: 'exact',
      prompt:
        'Declare a bool variable named isReady with the value true, then print it.',
      answers: [
        String.raw`bool isReady = true;
Console.WriteLine(isReady);`,
        String.raw`var isReady = true;
Console.WriteLine(isReady);`,
      ],
      output: 'True',
    },
    {
      kind: 'exact',
      prompt:
        'Declare a string variable named city with the value "Hue", then use string interpolation to print: I live in Hue',
      answers: [
        String.raw`string city = "Hue";
Console.WriteLine($"I live in {city}");`,
        String.raw`var city = "Hue";
Console.WriteLine($"I live in {city}");`,
      ],
      output: 'I live in Hue',
    },
    {
      kind: 'greeting',
      prompt: 'Type your solution here. Use your own name and age.',
    },
  ],
  2: controlFlowPractice,
  3: dataHandlingPractice,
};
