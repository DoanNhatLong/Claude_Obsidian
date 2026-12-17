---
type: guide
created: 2026-12-16
tags: [ai, prompt, context, dotnet]
---
# How The AIs Got Context

Claude đã làm gì để Groq, OpenRouter và Gemini làm được chặng 2 và 3 "giống chặng 1", và cách đó hiệu quả tới đâu.
Số liệu và lỗi của từng chặng: [[Stage Comparison]]. Nguyên văn lời giao việc: [[Stage 1 Prompts]], [[Stage 2 Prompts]], [[Stage 3 Prompts]].

## Các AI không nhớ gì cả

Mỗi lần gọi là một tin nhắn độc lập. Groq viết bài chặng 1, nhưng khi được gọi cho chặng 2 thì nó **không biết mình từng viết chặng 1**. Nó cũng không tự mở được vault hay thư mục code.

Vì vậy Claude không làm cho các AI "nhớ" được. Claude **chọn thông tin cần thiết và gửi lại từ đầu trong mỗi lần gọi**. Phần "nhớ" nằm ở các file trong vault và code, không nằm ở AI.

## So sánh ba chặng

Cùng một việc là viết bài học, do Groq làm ở cả ba chặng:

| Groq được cho biết | Chặng 1 | Chặng 2 | Chặng 3 |
|---|---|---|---|
| Độ dài lời giao việc | 223 từ | 280 từ | 341 từ |
| File gửi kèm | Code Conventions | Code Conventions | Code Conventions |
| Người học đã biết gì | "complete beginners" | Danh sách kiến thức chặng 1 | Danh sách kiến thức chặng 1 và 2 |
| Cấu trúc dữ liệu | Claude tự thiết kế | Chép từ code chặng 1 | Chép từ code chặng 1 |
| Lỗi cũ cần tránh | Chưa có | Lỗi chặng 1 | Lỗi chặng 1 và 2 |
| Kiến thức C# dễ viết sai | Một ý về số thập phân | Không có | 7 ý |

Việc viết đề và đáp án cho ô Try it:

| | Chặng 1 | Chặng 2 | Chặng 3 |
|---|---|---|---|
| AI làm | Groq | OpenRouter | OpenRouter |
| Độ dài lời giao việc | 182 từ | 350 từ | 484 từ |
| Bài mẫu gửi kèm | Không có | `practice.ts` của chặng 1 | `controlFlowPractice.ts` của chặng 2 |
| Luật chấm bài | Không gửi | Gửi `checkCode.ts` | Gửi `checkCode.ts` |

## 5 cách Claude đưa context vào chặng 2 và 3

### 1. Nói rõ người học đã biết gì

"Làm tiếp chặng 1" vô nghĩa với AI. Claude tóm tắt kiến thức của chặng trước thành một câu:

> Chặng 2: "The reader has finished stage 1: Console.WriteLine, variables (string, int, bool, var) and string interpolation."
>
> Chặng 3: "The reader knows Console.WriteLine, variables, string interpolation, if, switch, for, while and methods."

### 2. Gửi sản phẩm cũ làm mẫu

Thay vì tả "viết giống chặng 1", Claude gửi kèm file thật. OpenRouter nhận file đề của chặng trước và file chấm bài, nên biết cần viết theo cấu trúc nào và bài được chấm ra sao.

Với bài học thì Claude chỉ chép phần cấu trúc dữ liệu, **không gửi bài mẫu hoàn chỉnh**, để lời giao việc ngắn. Đây có thể là một lý do phần chữ của cả hai chặng đều phải sửa.

### 3. Đổi lỗi cũ thành điều kiện

AI không đọc [[AI Log]]. Claude đọc lỗi đã gặp rồi viết lại thành yêu cầu:

| Lỗi đã gặp | Câu trong lời giao việc sau đó | Có tác dụng không? |
|---|---|---|
| Chặng 1: sót dấu `*`, dù đã dặn "without Markdown" | "no Markdown, asterisks or backticks" | Có, không lặp lại |
| Chặng 1: Groq bị cắt câu trả lời | "Keep the whole file under 110 lines" | Có khi viết mới. Lúc sửa bài chặng 3, Claude quên dặn và Groq lại bị cắt |
| Chặng 2: viết sai về `break` | Đoạn "Facts that must be right" | Một phần: các ý đã dặn đều đúng, nhưng có lỗi mới ở chỗ không dặn |
| Chặng 2: dùng `==`, `i++` mà không giải thích | "Explain every other word, symbol and method" | Không đủ, chặng 3 vẫn có từ khó |

### 4. Chia nhỏ, mỗi AI chỉ nhận phần cần

Claude chia mỗi chặng thành 5 việc. AI nối bài vào trang chỉ nhận lời giao việc 33 từ, file cần sửa và [[Code Conventions]]. Nó không cần biết về cách chấm bài hay giao diện.

Các AI cũng không nói chuyện với nhau. Claude quyết định trước tên file và tên biến như `controlFlow`, rồi ghi cùng một tên vào từng lời giao việc để các phần khớp nhau.

### 5. Gửi kết quả kiểm tra khi trả bài

Khi trả lại, Claude gửi file hiện tại kèm lỗi cụ thể, thay vì nói "sai rồi, làm lại":

> "Some answers contain ()() after the dictionary type. An empty dictionary is created with exactly one ()."

Các lỗi này lấy từ việc chạy code bằng .NET, build trang, hoặc Claude và Gemini đọc bài.

## Ví dụ: cùng một AI, đổi cách hỏi

Gemini kiểm tra bài học ở cả hai chặng và đều được gửi nguyên bài. Khác nhau ở câu hỏi:

| | Chặng 2 | Chặng 3 |
|---|---|---|
| Yêu cầu | "Report only real problems" | Xét từng câu, ghi OK, WRONG hoặc UNEXPLAINED |
| Kết quả | "No issues", bỏ sót lỗi về `break` | Tìm ra câu sai về lambda |

Hai bài có lỗi khác nhau nên đây chưa phải thử nghiệm công bằng. Nhưng nó gợi ý rằng **đủ context chưa chắc đã đủ, cách hỏi cũng quan trọng**.

## Nhiều context hơn có tốt hơn không?

Không hẳn. Chặng 3 có lời giao việc dài nhất nhưng bị trả lại nhiều hơn chặng 2 (3 lần so với 1 lần).

- **Việc khó hơn:** 88 đáp án phải ghép bằng hàm, chặng 2 chỉ có 29 đáp án.
- **Một câu thiếu rõ ràng làm hỏng cả bài:** "no using lines" khiến Groq viết `System.Console.WriteLine` ở mọi nơi.
- **Yêu cầu dài dễ bị làm sót:** khi phải viết lại cả file, OpenRouter làm mất dòng `import`.

Context tốt là **đúng và đủ cho một việc**, không phải càng nhiều càng tốt.

## Obsidian giúp gì ở đây?

| File trong vault | Vai trò |
|---|---|
| [[Code Conventions]] | Được gửi nguyên văn trong mọi lần gọi của chặng 2 và 3 |
| [[AI Log]] | Nơi Claude tra lại lỗi cũ để viết lời giao việc mới |
| `tools/tasks/*.toml` | Lời giao việc cũ, dùng lại làm khung cho chặng sau |

Claude cũng có giới hạn bộ nhớ khi cuộc trò chuyện quá dài. Nhờ các file này, một phiên làm việc mới vẫn có thể tiếp tục.

## Công thức cho chặng 4

1. **Vai trò:** viết file nào, cho ai đọc.
2. **Đã biết gì:** kiến thức của các chặng trước.
3. **Mẫu:** gửi kèm bài chặng 3 bản cuối. Đây là điều chưa thử.
4. **Yêu cầu:** các phần, đề bài, độ dài tối đa.
5. **Điều dễ sai:** lỗi cũ, kiến thức C# dễ nhầm, danh sách từ không được dùng.
6. **Khi sửa:** chỉ rõ lỗi, dặn giữ nguyên các phần khác và dòng `import`.
