---
type: guide
created: 2026-12-16
tags: [ai, prompt, dotnet]
---
# Stage 2 Prompts

Tài liệu này cho thấy Claude đã gửi gì cho các AI để làm chặng 2 "Control flow", và từng phần trong đó lấy từ đâu.
Dự án: [[Learn DotNet]] · Kết quả từng lần gọi: [[AI Log]]

## Bạn nhắn một câu, AI nhận được gì?

Bạn nhắn: *"làm chặng 2 đi, tương tự chặng 1"*. Câu này **không được gửi cho AI nào**, vì chúng không biết "chặng 1" là gì. Claude đổi nó thành 6 lời giao việc chi tiết bằng tiếng Anh.

Mỗi tin nhắn gửi đi có đúng hai phần, do `tools/ai_task.py` ghép lại:

~~~text
<lời giao việc: dòng prompt trong file .toml>

=== FILE: 10 Projects/Code Conventions.md ===
<toàn bộ nội dung file, chép nguyên văn>
=== END FILE ===
~~~

## Các nguồn đã dùng

| Nguồn | Cho AI biết điều gì | Gửi bằng cách nào |
|---|---|---|
| Tin nhắn của bạn | Làm chặng 2, giống chặng 1 | Claude diễn giải lại |
| [[Code Conventions]] | Quy ước code | Gửi kèm **nguyên file**, cả 6 lần |
| `learn-dotnet/src/content.ts` | Tên chặng, chủ đề, bài tập | Claude đọc rồi viết vào lời giao việc |
| Code chặng 1: `lessons.ts`, `practice.ts`, `checkCode.ts` | Cấu trúc phải theo | Gửi kèm nguyên file khi cần, hoặc Claude chép phần cần |
| [[AI Log]] | Lỗi cũ cần tránh | Claude đổi thành điều kiện trong lời giao việc |
| Claude tự thêm | Chi tiết mà các nguồn trên không có | Viết thẳng vào lời giao việc |

**Không được gửi:** cuộc trò chuyện này, `CLAUDE.md`, API key, và các ghi chú khác trong vault (kể cả `20 Learning`).

## 1. Groq viết bài học

- **File gửi kèm:** `10 Projects/Code Conventions.md`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/controlFlow.ts`
- **Kết quả:** Đạt phần code ngay lần đầu. Phần chữ phải sửa 4 đoạn (xem lời giao việc 6).

### Nguyên văn lời giao việc

~~~text
Write controlFlow.ts, the lesson for stage 2 "Control flow" of a .NET course. The reader has finished stage 1: Console.WriteLine, variables (string, int, bool, var) and string interpolation. Do not use anything else without explaining it.
Start with: import type { Lesson } from '../lessons';
Export const controlFlow: Lesson = { sections, exercise }, where
Lesson = { sections: { title: string; paragraphs: string[]; code: string; output: string }[]; exercise: { task: string; hints: string[]; solution: string; output: string } }.
Sections in this order: "Making decisions with if and else" (comparison operators, else if), "Choosing with switch" (case, break, default), "Repeating with for" (the three parts of the for line), "Repeating with while" (when to use it instead of for, endless loops), "Grouping code in methods" (parameters, return value, calling a method).
Each section: 2 or 3 short paragraphs in plain words, then one example of at most 12 lines.
Exercise task: A small guessing game without keyboard input. Declare an int named secret with the value 3 and an int named guess with the value 1. While guess is not equal to secret, print Too low and add 1 to guess. After the loop, print Correct!
The exercise has 3 hints that do not give away the full solution.
Rules: every code and solution value is a complete Program.cs with top-level statements that compiles without warnings and needs no input. output is exactly what it prints, lines joined with \n. Code is in String.raw template literals with the first line right after the opening backtick. Paragraphs, hints and task are plain text: no Markdown, asterisks or backticks. Keep the whole file under 110 lines. Output only the code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| `stage 2 "Control flow"` | Tên chặng trong `learn-dotnet/src/content.ts` |
| `The reader has finished stage 1: ...` | Nội dung bài chặng 1 trong `learn-dotnet/src/lessons.ts` |
| `Lesson = { sections: ... }` | Chép từ kiểu dữ liệu trong `lessons.ts`, để trang học hiện có dùng được luôn |
| 5 phần: if/else, switch, for, while, methods | Dòng `topics` của chặng 2 trong `content.ts`: "if/else, switch, loops, methods". Claude tách loops thành for và while để đủ 5 phần như chặng 1 |
| Ý trong ngoặc như `case, break, default` | **Claude tự thêm**, để AI không bỏ sót ý chính |
| Đề bài tập đoán số | Dòng `exercise` của chặng 2 trong `content.ts`. **Claude đổi lại**: cho sẵn các lượt đoán, vì ô Try it không nhận dữ liệu nhập |
| `compiles without warnings`, `exactly what it prints` | Cách kiểm tra đã dùng ở chặng 1: chạy từng ví dụ bằng .NET rồi so kết quả |
| `no Markdown, asterisks or backticks`, `first line right after the opening backtick` | Lỗi chặng 1 ghi trong [[AI Log]]: Groq để sót dấu `*`, code có dòng trống ở đầu. Phần cấm Markdown cũng có trong [[Code Conventions]] |
| `under 110 lines` | Lỗi chặng 1 trong [[AI Log]]: câu trả lời dài của Groq bị cắt giữa chừng |

## 2. OpenRouter viết đề và đáp án cho ô Try it

- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/practice.ts`, `learn-dotnet/src/checkCode.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/controlFlowPractice.ts`
- **Kết quả:** Đạt ngay lần đầu: 29/29 đáp án chạy đúng.

### Nguyên văn lời giao việc

~~~text
Write controlFlowPractice.ts in the style of practice.ts. Start with: import type { Challenge } from '../checkCode';
Export const controlFlowPractice: Challenge[] with exactly 6 challenges of kind 'exact', in the order below.
checkCode.ts compares tokens, so whitespace does not matter, but every other correct way to write the code must be listed in answers. For each challenge list every combination of the variants given.
1. Prompt: Declare an int variable named age with the value 20. If age >= 18, print Adult, otherwise print Minor.
   Output: Adult. Variants: int or var; with braces around both branches or without braces.
2. Prompt: Declare an int variable named day with the value 2. Use a switch statement on day: case 1 prints Monday, case 2 prints Tuesday, default prints Other day. End each with break.
   Output: Tuesday. Variants: int or var.
3. Prompt: Use a for loop with an int variable named i to print the numbers 1 to 3, each on its own line. Use i <= 3 as the condition.
   Output: 1, 2, 3 on separate lines. Variants: i++, ++i or i += 1; with or without braces.
4. Prompt: Declare an int variable named count with the value 3. While count > 0, print count, then subtract 1 from it.
   Output: 3, 2, 1 on separate lines. Variants: int or var; count--, count -= 1 or count = count - 1. Always braces.
5. Prompt: Write a method named Square that takes an int named number and returns number * number. Then print Square(4).
   Output: 16. Variants: normal body or expression body (=>); with or without static; the print line after or before the method.
6. Prompt: Type your solution here: declare secret = 3 and guess = 1 as int variables. While guess != secret, print Too low and add 1 to guess. After the loop, print Correct!
   Output: Too low, Too low, Correct! on separate lines. Variants: guess++, guess += 1 or guess = guess + 1.
Write the answers in String.raw template literals. Outputs with several lines use \n in a normal string. Output only the code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| `in the style of practice.ts`, `kind 'exact'` | File đề của chặng 1 và file chấm bài, cả hai được gửi kèm |
| `checkCode.ts compares tokens ...` | Claude tóm tắt cách chấm của `checkCode.ts`, để AI hiểu vì sao phải liệt kê mọi cách viết đúng |
| 6 đề bài | **Claude tự nghĩ**, mỗi đề bám theo một phần của bài học. Đề 6 lấy từ bài tập ở lời giao việc 1 |
| Dòng `Variants` | **Claude tự thêm**: cách chấm chỉ so đáp án, nên thiếu một cách viết là người học làm đúng vẫn bị báo sai |

## 3. OpenRouter nối bài học vào trang

- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/lessons.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/lessons.ts`
- **Kết quả:** Đạt ngay lần đầu.

### Nguyên văn lời giao việc

~~~text
Add stage 2 to this file: import { controlFlow } from './stages/controlFlow'; at the top, and the entry 2: controlFlow, after entry 1 in lessons. Change nothing else. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Tên `controlFlow` và `./stages/controlFlow` | Tên đặt ở lời giao việc 1 |
| `Change nothing else` | Để AI không tiện tay sửa bài chặng 1 đang chạy tốt |

## 4. Groq nối đề bài vào trang

- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/practice.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/practice.ts`
- **Kết quả:** Đạt ngay lần đầu.

### Nguyên văn lời giao việc

~~~text
Add stage 2 to this file: import { controlFlowPractice } from './stages/controlFlowPractice'; at the top, and the entry 2: controlFlowPractice, after entry 1 in practice. Change nothing else. Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Tên `controlFlowPractice` | Tên đặt ở lời giao việc 2 |
| `Change nothing else` | Giống lời giao việc 3 |

## 5. Gemini kiểm tra phần chữ

- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/controlFlow.ts`
- **AI ghi kết quả vào:** `.ai/learn-dotnet-stage2-review.md`
- **Kết quả:** **Không đạt:** trả lời "No issues" dù bài có một câu sai về C#.

### Nguyên văn lời giao việc

~~~text
Review this C# lesson for complete beginners. Look only for: wrong statements about C#, words or features used without being explained, hints that give away the solution, Markdown marks in the text.
Numbered list, most serious first, maximum 5 items, each with the exact sentence and a corrected sentence. Report only real problems. If there are none, output "No issues".
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| 4 loại lỗi cần tìm | **Claude tự thêm**, theo các lỗi từng gặp ở chặng 1 |
| `Report only real problems` | **Claude tự thêm**, để AI không bịa lỗi cho đủ số |

## 6. Groq sửa phần chữ

- **File gửi kèm:** `10 Projects/Code Conventions.md`, `learn-dotnet/src/stages/controlFlow.ts`
- **AI ghi kết quả vào:** `learn-dotnet/src/stages/controlFlow.ts`
- **Kết quả:** Đạt. Chỉ 4 đoạn thay đổi.

### Nguyên văn lời giao việc

~~~text
Change only these paragraphs in the file, keep all code, outputs and everything else exactly as it is:
1. "Choosing with switch", paragraph 2: it says execution falls through to the next case without break. That is wrong in C#. Say: each case label is one possible value, and every case that contains code must end, usually with break. If you forget it, the C# compiler reports an error.
2. "Making decisions with if and else", paragraph 3: explain in plain words that == means equal to, != means not equal to, and >= means greater than or equal to. Add that a single = stores a value, so it is not a comparison.
3. "Repeating with for", paragraph 3: replace it. Say that i++ means add 1 to i, and that in the example i starts at 1 and the loop stops when i is greater than 5.
4. "Repeating with while", paragraph 3: it promises a do-while lesson that does not exist. Replace it with: In the example, count++ adds 1 each time, so the condition becomes false after three passes.
Output only the complete code.
~~~

### Lấy từ đâu

| Phần trong lời giao việc | Nguồn |
|---|---|
| Ý 1: `break` trong switch | **Claude tìm ra khi đọc bài.** Bài viết quên `break` thì chạy tiếp sang case sau, đúng với C hoặc JavaScript nhưng sai với C# |
| Ý 2 và 3: giải thích `==`, `!=`, `i++` | **Claude tìm ra khi đọc bài.** Chặng 1 chưa dạy các ký hiệu này |
| Ý 4: bỏ lời hứa về do-while | So với `content.ts`: không có chặng nào dạy do-while |

## Rút ra điều gì

- **Lời giao việc tốt phần lớn đến từ ghi chú và lỗi cũ.** Các lỗi của Groq ở chặng 1 (dấu `*`, câu trả lời bị cắt) không lặp lại, vì đã thành điều kiện trong lời giao việc 1.
- **Chỗ phải sửa là chỗ không nguồn nào nói tới.** Không file nào dặn rằng C# xử lý `break` khác ngôn ngữ khác, nên Groq viết sai và Gemini cũng không nhận ra.
- **Muốn các chặng sau tốt hơn,** hãy thêm quy ước vào [[Code Conventions]]. Đó là file duy nhất mà lần nào AI cũng nhận được.

## File gốc

- `tools/tasks/learn-dotnet-stage2.toml`: lời giao việc 1 đến 5
- `tools/tasks/learn-dotnet-stage2-fix.toml`: lời giao việc 6

Obsidian không hiện file `.toml`, hãy mở bằng VS Code hoặc Notepad.
