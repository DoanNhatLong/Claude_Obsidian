import type { Challenge } from '../checkCode';

export const controlFlowPractice: Challenge[] = [
  {
    kind: 'exact',
    prompt: 'Declare an int variable named age with the value 20. If age >= 18, print Adult, otherwise print Minor.',
    answers: [
      String.raw`int age = 20; if (age >= 18) { Console.WriteLine("Adult"); } else { Console.WriteLine("Minor"); }`,
      String.raw`int age = 20; if (age >= 18) Console.WriteLine("Adult"); else Console.WriteLine("Minor");`,
      String.raw`var age = 20; if (age >= 18) { Console.WriteLine("Adult"); } else { Console.WriteLine("Minor"); }`,
      String.raw`var age = 20; if (age >= 18) Console.WriteLine("Adult"); else Console.WriteLine("Minor");`,
    ],
    output: 'Adult',
  },
  {
    kind: 'exact',
    prompt: 'Declare an int variable named day with the value 2. Use a switch statement on day: case 1 prints Monday, case 2 prints Tuesday, default prints Other day. End each with break.',
    answers: [
      String.raw`int day = 2; switch (day) { case 1: Console.WriteLine("Monday"); break; case 2: Console.WriteLine("Tuesday"); break; default: Console.WriteLine("Other day"); break; }`,
      String.raw`var day = 2; switch (day) { case 1: Console.WriteLine("Monday"); break; case 2: Console.WriteLine("Tuesday"); break; default: Console.WriteLine("Other day"); break; }`,
    ],
    output: 'Tuesday',
  },
  {
    kind: 'exact',
    prompt: 'Use a for loop with an int variable named i to print the numbers 1 to 3, each on its own line. Use i <= 3 as the condition.',
    answers: [
      String.raw`for (int i = 1; i <= 3; i++) { Console.WriteLine(i); }`,
      String.raw`for (int i = 1; i <= 3; i++) Console.WriteLine(i);`,
      String.raw`for (int i = 1; i <= 3; ++i) { Console.WriteLine(i); }`,
      String.raw`for (int i = 1; i <= 3; ++i) Console.WriteLine(i);`,
      String.raw`for (int i = 1; i <= 3; i += 1) { Console.WriteLine(i); }`,
      String.raw`for (int i = 1; i <= 3; i += 1) Console.WriteLine(i);`,
    ],
    output: '1\n2\n3',
  },
  {
    kind: 'exact',
    prompt: 'Declare an int variable named count with the value 3. While count > 0, print count, then subtract 1 from it.',
    answers: [
      String.raw`int count = 3; while (count > 0) { Console.WriteLine(count); count--; }`,
      String.raw`int count = 3; while (count > 0) { Console.WriteLine(count); count -= 1; }`,
      String.raw`int count = 3; while (count > 0) { Console.WriteLine(count); count = count - 1; }`,
      String.raw`var count = 3; while (count > 0) { Console.WriteLine(count); count--; }`,
      String.raw`var count = 3; while (count > 0) { Console.WriteLine(count); count -= 1; }`,
      String.raw`var count = 3; while (count > 0) { Console.WriteLine(count); count = count - 1; }`,
    ],
    output: '3\n2\n1',
  },
  {
    kind: 'exact',
    prompt: 'Write a method named Square that takes an int named number and returns number * number. Then print Square(4).',
    answers: [
      String.raw`static int Square(int number) { return number * number; } Console.WriteLine(Square(4));`,
      String.raw`Console.WriteLine(Square(4)); static int Square(int number) { return number * number; }`,
      String.raw`int Square(int number) { return number * number; } Console.WriteLine(Square(4));`,
      String.raw`Console.WriteLine(Square(4)); int Square(int number) { return number * number; }`,
      String.raw`static int Square(int number) => number * number; Console.WriteLine(Square(4));`,
      String.raw`Console.WriteLine(Square(4)); static int Square(int number) => number * number;`,
      String.raw`int Square(int number) => number * number; Console.WriteLine(Square(4));`,
      String.raw`Console.WriteLine(Square(4)); int Square(int number) => number * number;`,
    ],
    output: '16',
  },
  {
    kind: 'exact',
    prompt: 'Type your solution here: declare secret = 3 and guess = 1 as int variables. While guess != secret, print Too low and add 1 to guess. After the loop, print Correct!',
    answers: [
      String.raw`int secret = 3; int guess = 1; while (guess != secret) { Console.WriteLine("Too low"); guess++; } Console.WriteLine("Correct!");`,
      String.raw`int secret = 3; int guess = 1; while (guess != secret) { Console.WriteLine("Too low"); guess += 1; } Console.WriteLine("Correct!");`,
      String.raw`int secret = 3; int guess = 1; while (guess != secret) { Console.WriteLine("Too low"); guess = guess + 1; } Console.WriteLine("Correct!");`,
    ],
    output: 'Too low\nToo low\nCorrect!',
  },
];
