import type { Lesson } from '../lessons';

export const dataHandling: Lesson = {
  sections: [
    {
      title: 'Arrays',
      paragraphs: [
        'An array holds a fixed number of values of the same type. You write the type with square brackets after it, for example string[] means an array of strings.',
        'The first item is at position 0. So colors[0] gives you the first color. Using an index that is too large or negative causes an error when the program runs.',
        'The Length property tells you how many items are in the array.'
      ],
      code: `string[] colors = { "red", "green", "blue" };
Console.WriteLine($"First color: {colors[0]}");
Console.WriteLine($"Number of colors: {colors.Length}");`,
      output: 'First color: red\nNumber of colors: 3'
    },
    {
      title: 'Lists',
      paragraphs: [
        'A List can grow or shrink while the program runs. You write the element type inside angle brackets, for example List<string> is a list of strings.',
        'The Count property tells you how many items are in the list right now.',
        'The word new creates a new object. Here new List<string>() creates an empty list. You add items with the Add method.'
      ],
      code: `List<int> numbers = new List<int>();
numbers.Add(10);
numbers.Add(20);
numbers.Add(30);
Console.WriteLine($"Count: {numbers.Count}");
Console.WriteLine($"Second item: {numbers[1]}");`,
      output: 'Count: 3\nSecond item: 20'
    },
    {
      title: 'Going through items with foreach',
      paragraphs: [
        'The foreach loop visits each item in a collection one by one. You do not need an index variable.',
        'In each pass the loop variable holds the current item. You can read it but you cannot change the collection size inside the loop. Adding or removing items while looping causes an error.'
      ],
      code: `List<string> fruits = new List<string> { "apple", "banana", "cherry" };
foreach (string fruit in fruits)
{
    Console.WriteLine(fruit);
}`,
      output: 'apple\nbanana\ncherry'
    },
    {
      title: 'Dictionaries',
      paragraphs: [
        'A Dictionary stores pairs of a key and a value. Each key must be unique. Reading a key that does not exist causes an error when the program runs.',
        'You get a value by writing the key in square brackets, like ages["Bob"]. The order of items is not fixed, so a foreach loop may print them in any order.',
        'The Count property tells you how many key-value pairs are stored.'
      ],
      code: `Dictionary<string, int> ages = new Dictionary<string, int>
{
    ["Alice"] = 30,
    ["Bob"] = 25
};
Console.WriteLine($"Bob is {ages["Bob"]} years old.");
Console.WriteLine($"Entries: {ages.Count}");`,
      output: 'Bob is 25 years old.\nEntries: 2'
    },
    {
      title: 'LINQ basics',
      paragraphs: [
        'LINQ gives you methods to filter, transform and sort collections. These methods do not change the original collection; they return a new sequence with the result.',
        'Where keeps only the items that match a condition. You write the condition as n => n > 3, which means: for each item n, check if n is greater than 3.',
        'Select changes each item into a new form. OrderBy sorts the items from smallest to largest.'
      ],
      code: `int[] numbers = { 5, 2, 8, 1 };
var filtered = numbers.Where(n => n > 3);
var projected = filtered.Select(n => n * 2);
var ordered = projected.OrderBy(n => n);
foreach (int n in ordered)
{
    Console.WriteLine(n);
}`,
      output: '10\n16'
    }
  ],
  exercise: {
    task: 'Declare a string array named words with the values pear, apple and fig, in that order. Then use foreach with a variable named word, together with OrderBy, to print the words in alphabetical order.',
    hints: [
      'Create the array with the three words in the given order.',
      'Call OrderBy on the array to get the words sorted alphabetically.',
      'Loop over the sorted result with foreach, use string word as the loop variable, and print each word.'
    ],
    solution: `string[] words = { "pear", "apple", "fig" };
foreach (string word in words.OrderBy(w => w))
{
    Console.WriteLine(word);
}`,
    output: 'apple\nfig\npear'
  }
};
