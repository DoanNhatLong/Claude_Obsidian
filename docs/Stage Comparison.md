---
type: guide
created: 2026-12-16
tags: [ai, prompt, dotnet]
---
# Stage Comparison

So sánh ba lần giao việc cho AI: [[Stage 1 Prompts]], [[Stage 2 Prompts]], [[Stage 3 Prompts]].
Số liệu lấy từ [[AI Log]], không tính phần làm giao diện phòng học.

## Số liệu

| | Chặng 1 | Chặng 2 | Chặng 3 |
|---|---|---|---|
| Phải làm | Trang, bộ chấm bài và nội dung | Chỉ nội dung | Chỉ nội dung |
| Số lần gọi AI | 18 | 6 | 11 |
| Số lần gọi Groq / OpenRouter / Gemini | 11 / 5 / 2 | 3 / 2 / 1 | 3 / 6 / 2 |
| Token của các AI ngoài | 55.037 | 20.393 | 36.479 |
| Thời gian AI chạy | 5 phút | 3 phút | 5 phút |
| Số lần Claude trả lại (FAIL) | 4 | 1 | 3 |
| Câu trả lời bị cắt, công cụ phát hiện được | 1 | 0 | 1 |
| Số đáp án Try it | 8, thêm bài tập tự do | 29 | 88 |
| Đáp án đúng ngay lần đầu | Có | Có | Không |

Lần gọi bị cắt được ghi 0 token, nên tổng token thực tế cao hơn một chút. Chặng 1 còn một lần Groq bị cắt nữa mà công cụ khi đó chưa phát hiện được.

Đừng so thẳng chặng 1 với hai chặng sau, vì khối lượng việc khác nhau. **Cặp đáng so nhất là chặng 2 và chặng 3.**

## Lỗi cũ có lặp lại không?

| Lỗi | Chặng 1 | Chặng 2 | Chặng 3 |
|---|---|---|---|
| Sót ký hiệu Markdown trong bài | Có | Không | Không |
| Câu sai về C# | Có, nhỏ | Có: `break` trong switch | Có: lambda trong foreach |
| Dùng ký hiệu chưa giải thích | Không ghi nhận | Có: `==`, `i++` | Có: `new`, `IEnumerable` |
| Groq bị cắt câu trả lời | Có | Không | Có |
| Gemini tìm ra lỗi thật | Không dùng để kiểm tra | Không: "No issues" | **Có** |

## Vì sao chặng 3 tệ hơn chặng 2, dù lời giao việc dài hơn?

1. **Việc khó hơn.** 88 đáp án phải ghép bằng hàm, thay vì liệt kê 29 đáp án.
2. **Một câu dặn thiếu gây lỗi lan rộng.** "Không dùng dòng using" mà không nói tên ngắn dùng được ngay, nên cả bài đầy `System.Console.WriteLine`.
3. **Cấm thì dễ, bảo "viết dễ hiểu" thì khó.** "Plain words" không đủ. Liệt kê đúng các từ không được dùng mới có tác dụng.
4. **Yêu cầu sửa quá nhiều trong một lần.** Groq bị cắt, còn OpenRouter làm mất dòng `import`.

## Nên làm gì ở các chặng sau

| Việc | Lý do |
|---|---|
| Giữ cách hỏi Gemini từng câu | Lần đầu tiên nó tìm ra lỗi thật |
| Gửi kèm bài chặng 3 bản cuối làm mẫu | AI bắt chước mẫu tốt hơn nghe mô tả |
| Liệt kê từ cấm và điều dễ sai ngay từ đầu | Đỡ một vòng sửa |
| Giao Groq việc ngắn, OpenRouter việc dài | Groq hay bị cắt khi yêu cầu dài |
| Dặn rõ "giữ nguyên các dòng import" | Tránh lỗi build như chặng 3 |
