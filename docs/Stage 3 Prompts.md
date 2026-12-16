---
type: guide
created: 2026-12-16
tags: [ai, prompt, dotnet]
---
# Stage 3 Prompts

Claude đã gửi gì cho các AI để làm chặng 3 "Data handling", và từng phần lấy từ đâu.
Cách một tin nhắn được ghép lại: xem đầu [[Stage 2 Prompts]]. So sánh ba chặng: [[Stage Comparison]]. Kết quả từng lần gọi: [[AI Log]].

Mọi lần gọi đều gửi kèm nguyên file [[Code Conventions]].

## 1. Viết bài học

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/dataHandling.ts`
- **Kết quả:** Code 6/6 đúng, nhưng phần chữ quá khó cho người mới. Viết lại ở mục 6.

### Nguyên văn lời giao việc

~~~text
Write dataHandling.ts, the lesson for stage 3 "Data handling" of a .NET course. The reader knows Console.WriteLine, variables, string interpolation, if, switch, for, while and methods. Explain every other word, symbol and method the first time it appears, including [ ], < >, foreach and =>.
Start with: import type { Lesson } from '../lessons';
Export const dataHandling: Lesson = { sections, exercise }, where
Lesson = { sections: { title: string; paragraphs: string[]; code: string; output: string }[]; exercise: { task: string; hints: string[]; solution: string; output: string } }.
Sections in this order: "Arrays", "Lists", "Going through items with foreach", "Dictionaries", "LINQ basics" (Where, Select, OrderBy).
Each section: 2 or 3 short paragraphs in plain words, then one example of at most 10 lines.
Facts that must be right: the first index is 0; an index outside the array is an error while the program runs, not a compiler error; an array has a fixed length, a list can grow; Length is for arrays and Count is for lists; each dictionary key is unique and reading a missing key is an error while the program runs; the order of items in a dictionary is not guaranteed, so do not print a dictionary with a loop; LINQ methods do not change the original collection.
Exercise task: Declare a string array named words with the values pear, apple and fig, in that order. Then use foreach with a variable named word, together with OrderBy, to print the words in alphabetical order.
The exercise has 3 hints that do not give away the full solution.
Rules: every code and solution value is a complete Program.cs with top-level statements and no using lines, compiles without warnings and needs no input. output is exactly what it prints, lines joined with \n. Code is in String.raw template literals with the first line right after the opening backtick. Paragraphs, hints and task are plain text: no Markdown, asterisks or backticks. Do not mention later lessons. Keep the whole file under 110 lines. Output only the code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Tên chặng, 5 phần bài học | Chặng 3 trong `learn-dotnet/src/content.ts`: "Arrays, lists, dictionaries, LINQ basics". Claude thêm phần foreach, vì bài tập cần nó |
| `The reader knows ...` | Nội dung bài chặng 1 và 2 |
| `Lesson = { sections: ... }` và đoạn `Rules` | Dùng lại lời giao việc của chặng 2, xem [[Stage 2 Prompts]] |
| `Explain every other word, symbol ...` | Lỗi chặng 2 trong [[AI Log]]: `==` và `i++` không được giải thích |
| `Facts that must be right` | **Claude tự thêm**, rút ra từ chặng 2: Groq viết sai về `break` vì không ai dặn trước |
| `Do not mention later lessons` | Lỗi chặng 2: bài hứa dạy do-while mà không có |
| `no using lines` | **Claude tự thêm, và gây lỗi.** Không nói rõ tên ngắn dùng được ngay, nên Groq viết `System.Console.WriteLine` khắp nơi |
| Đề bài tập | Dòng `exercise` trong `content.ts`. Claude cho sẵn danh sách từ, vì ô Try it không nhận dữ liệu nhập |

## 2. Viết đề và đáp án cho ô Try it

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/controlFlowPractice.ts`, `learn-dotnet/src/checkCode.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/dataHandlingPractice.ts`
- **Kết quả:** **Hỏng.** Đáp án không biên dịch được: thiếu `;`, `Console.WriteLine(string name)`, `()()`.

### Nguyên văn lời giao việc

~~~text
Write dataHandlingPractice.ts in the style of controlFlowPractice.ts. Start with: import type { Challenge } from '../checkCode';
Export const dataHandlingPractice: Challenge[] with exactly 6 challenges of kind 'exact', in the order below.
checkCode.ts compares tokens, so whitespace does not matter, but every other correct way to write the code must be in answers. Many combinations are needed, so build the answers with small helper functions and flatMap instead of typing each one.
Array helper, 6 ways to declare an array of type T named N with values V: T[] N = { V }; / T[] N = [V]; / T[] N = new T[] { V }; / T[] N = new[] { V }; / var N = new T[] { V }; / var N = new[] { V };
1. Prompt: Declare an int array named numbers with the values 4, 8 and 15. Then print the first value using its index.
   Output: 4. Variants: the 6 array ways.
2. Prompt: Declare a List<string> named fruits that starts with the value apple. Use Add to add banana, then print fruits.Count.
   Output: 2. Variants for the declaration: List<string> fruits = followed by new List<string> { "apple" }; or new List<string>() { "apple" }; or new() { "apple" }; or ["apple"]; and var fruits = followed by one of the first two.
3. Prompt: Declare a string array named names with the values Ann and Bob. Use foreach with a variable named name to print each one.
   Output: Ann, Bob on separate lines. Variants: the 6 array ways; string name or var name; with or without braces.
4. Prompt: Declare a Dictionary<string, int> named ages with the key Ann and the value 30. Then print the value for the key Ann.
   Output: 30. Print line: Console.WriteLine(ages["Ann"]); Variants: start is Dictionary<string, int> ages = new Dictionary<string, int> or the same with var, each with or without (), or Dictionary<string, int> ages = new(); then the initializer is { ["Ann"] = 30 } or { { "Ann", 30 } }. Also: an empty dictionary created with (), followed by ages["Ann"] = 30; or ages.Add("Ann", 30);
5. Prompt: Declare an int array named numbers with the values 5, 12, 8 and 20. In one line, print how many numbers are greater than 10. Use n => n > 10.
   Output: 2. Variants: the 6 array ways; numbers.Where(n => n > 10).Count() or numbers.Count(n => n > 10).
6. Prompt: Type your solution here: declare a string array named words with pear, apple and fig, in that order. Use foreach with a variable named word and OrderBy(w => w) to print the words in alphabetical order.
   Output: apple, fig, pear on separate lines. Variants: the 6 array ways; string word or var word; with or without braces.
Code is in String.raw template literals. Outputs with several lines use \n in a normal string. Output only the code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Cấu trúc file | `controlFlowPractice.ts` của chặng 2, gửi kèm |
| 6 đề bài và dòng `Variants` | **Claude tự nghĩ**, bám theo từng phần của bài học |
| `build the answers with small helper functions` | **Claude tự thêm**, vì có tới 88 cách viết đúng, gõ tay từng cái thì quá dài. Đây là chỗ OpenRouter ghép sai |

## 3. Nối bài học vào trang

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/lessons.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/lessons.ts`
- **Kết quả:** Đạt ngay lần đầu.

### Nguyên văn lời giao việc

~~~text
Add stage 3 to this file: import { dataHandling } from './stages/dataHandling'; at the top, and the entry 3: dataHandling, after entry 2 in lessons. Change nothing else. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Toàn bộ | Lời giao việc 3 của chặng 2, chỉ đổi tên và số chặng |

## 4. Nối đề bài vào trang

- **AI:** Groq
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/practice.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/practice.ts`
- **Kết quả:** Đạt ngay lần đầu.

### Nguyên văn lời giao việc

~~~text
Add stage 3 to this file: import { dataHandlingPractice } from './stages/dataHandlingPractice'; at the top, and the entry 3: dataHandlingPractice, after entry 2 in practice. Change nothing else. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Toàn bộ | Lời giao việc 4 của chặng 2, chỉ đổi tên và số chặng |

## 5. Kiểm tra phần chữ từng câu

- **AI:** Gemini
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/dataHandling.ts`
- **AI ghi kết quả vào:** `.ai/learn-dotnet-stage3-review.md`
- **Kết quả:** **Có ích.** Tìm ra một câu sai về lambda trong foreach và 4 chỗ chưa giải thích.

### Nguyên văn lời giao việc

~~~text
Fact-check this C# lesson for beginners. Go through the paragraphs, hints and task sentence by sentence. For every sentence write one line:
OK | the sentence
WRONG | the sentence | what is true in C#
UNEXPLAINED | the sentence | the word or symbol a beginner has not seen yet
The reader already knows Console.WriteLine, variables, string interpolation, if, switch, for, while and methods.
Do not skip sentences. Do not write anything else.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Bắt xét từng câu, mỗi câu một dòng | **Claude đổi cách hỏi.** Ở chặng 2, hỏi "có lỗi không" thì Gemini đáp "No issues" dù bài có lỗi |

## 6. Viết lại bài cho dễ hiểu

- **AI:** Groq (bị cắt), sau đó OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/dataHandling.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/dataHandling.ts`
- **Kết quả:** Groq bị cắt câu trả lời nên chuyển cho OpenRouter. Nội dung đạt, nhưng làm mất dòng `import`.

### Nguyên văn lời giao việc

~~~text
Rewrite this lesson for a complete beginner. Keep the exports, the data structure, the section order and the exercise task.
1. Code: a new console project already gives access to Console, List, Dictionary and LINQ, so use the short names: Console.WriteLine, List<string>, Dictionary<string, int>. Never write System. in front of them. Call LINQ as numbers.Where(n => n > 3), numbers.Select(...), words.OrderBy(w => w).
2. Declare every variable with its real type, not var, except for LINQ results. Use braces for every foreach.
3. Text: short everyday sentences. Do not use these words: generic, T, TKey, IEnumerable, Enumerable, predicate, projects, key selector, delegate, static, indexer, query operators, lambda. Explain new in "Lists": it creates a new object, here an empty list.
4. "Going through items with foreach": remove everything about =>. Say what foreach does, what the loop variable holds in each pass, and that you must not add or remove items of the list inside the loop.
5. "LINQ basics" is the section title. Explain n => n > 3 here, as: for each item n, check if n is greater than 3. Say what Where, Select and OrderBy each do, one sentence each, and that the original collection stays the same.
6. Exercise: the solution loops directly over words.OrderBy(w => w) with string word and braces. The hints describe the steps in words and contain no complete line of code.
7. Code starts right after the opening backtick and has no empty line at the end. output must be exactly what the code prints. No Markdown marks in text.
Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Ý 1, 2: dùng tên ngắn, ghi rõ kiểu | Claude sửa lại chỗ mình dặn thiếu ở mục 1 |
| Ý 3: danh sách từ cấm | Các từ khó Claude thấy khi đọc bài của Groq, một phần do Gemini chỉ ra ở mục 5 |
| Ý 4: bỏ `=>` trong foreach | **Gemini tìm ra** ở mục 5 |
| Ý 6: gợi ý không chứa dòng code hoàn chỉnh | Claude thấy gợi ý cũ cho luôn đáp án |

## 7. Sửa cách ghép đáp án

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/dataHandlingPractice.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/dataHandlingPractice.ts`
- **Kết quả:** 88/88 đáp án đúng, nhưng làm mất dòng `import`.

### Nguyên văn lời giao việc

~~~text
Keep the prompts and outputs of the 6 challenges. Rewrite how the answers are built, because the generated C# does not compile:
- Some answers miss the semicolon at the end. Every C# statement in every answer must end with ; and there must be no variant without it.
- The loops contain Console.WriteLine(string name) and Console.WriteLine(var name). Only the loop header has the type: foreach (string name in names) Console.WriteLine(name);
- Challenge 6 must use the loop variable word, not name: foreach (string word in words.OrderBy(w => w)) Console.WriteLine(word);
- Some answers contain ()() after the dictionary type. An empty dictionary is created with exactly one ().
Use these helpers and nothing more complicated:
arrayWays(type, name, values): string[] returns the 6 declarations, each ending with ;
loops(variable, source): string[] returns 4 strings: string or var in the header, with { Console.WriteLine(variable); } or with Console.WriteLine(variable); and no braces.
Combine with flatMap and join the parts with one space. For challenge 4 write plain arrays of complete declarations: 5 starts x 2 initializers = 10, and 3 empty starts (Dictionary<string, int> ages = new Dictionary<string, int>(); / var ages = new Dictionary<string, int>(); / Dictionary<string, int> ages = new();) x 2 ways to add = 6.
Number of answers must be: 6, 6, 24, 16, 12, 24. No duplicates. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| 4 lỗi được liệt kê | Kết quả Claude chạy đáp án bằng .NET |
| `Number of answers must be: 6, 6, 24, 16, 12, 24` | **Claude tự tính**, để kiểm tra được là không thiếu cách viết nào |

## 8. Kiểm tra lại từng câu

- **AI:** Gemini
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/dataHandling.ts`
- **AI ghi kết quả vào:** `.ai/learn-dotnet-stage3-review.md`
- **Kết quả:** Không còn câu sai. Gemini báo 12 chỗ "chưa giải thích", nhưng hầu hết được giải thích ngay trong bài.

### Nguyên văn lời giao việc

~~~text
Fact-check this C# lesson for beginners. Go through the paragraphs, hints and task sentence by sentence. For every sentence write one line:
OK | the sentence
WRONG | the sentence | what is true in C#
UNEXPLAINED | the sentence | the word or symbol a beginner has not seen yet
The reader already knows Console.WriteLine, variables, string interpolation, if, switch, for, while and methods.
Do not skip sentences. Do not write anything else.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Toàn bộ | Giống mục 5 |

## 9. Trả lại dòng import cho bài học

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/dataHandling.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/dataHandling.ts`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
The build fails because the type Lesson is not imported. Add this as the first line: import type { Lesson } from '../lessons';
Change nothing else. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Dòng cần thêm | Lỗi build: `Cannot find name 'Lesson'` |

## 10. Trả lại dòng import cho đề bài

- **AI:** OpenRouter
- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/dataHandlingPractice.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/dataHandlingPractice.ts`
- **Kết quả:** Đạt.

### Nguyên văn lời giao việc

~~~text
The build fails because the type Challenge is not imported. Add this as the first line: import type { Challenge } from '../checkCode';
Change nothing else. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Dòng cần thêm | Lỗi build: `Cannot find name 'Challenge'` |

## File gốc

- `tools/tasks/learn-dotnet-stage3.toml`: mục 1 đến 5
- `tools/tasks/learn-dotnet-stage3-fix.toml`: mục 6 đến 8
- `tools/tasks/learn-dotnet-stage3-fix2.toml`: mục 9 và 10
