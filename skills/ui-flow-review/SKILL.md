---
name: ui-flow-review
description: Đánh giá UX/UI các flow và màn hình đã kéo về kho references/ (patterns/), so sánh giữa các app, rút ra cái học được và cái cần tránh, rồi ghi thành report "Đánh giá flow" theo khuôn chung. Dùng khi người dùng bảo "đánh giá flow", "review flow login", "so sánh flow Grab và Uber", "flow này học được gì", hoặc ngay sau khi ui-research kéo flow về.
---

# ui-flow-review

Skill này chỉ nói **cách làm**. Khuôn report nằm trong dự án: `reports.patterns` của `references/conventions.js` và mục **Report** của `references/README.md`. Đọc cả hai trước khi viết.

## Nguyên tắc

- **So sánh giữa các flow** trong cùng chủ đề, không đánh giá từng flow riêng lẻ.
- **Mọi nhận xét phải có bằng chứng.** Nhận xét về màn hình dùng `shots` (`"<mục>:<màn>"`), nguyên tắc chung dùng `refs` tới nguồn (NN/g, Apple HIG, Material, Baymard…). Không thấy trên ảnh thì không viết.
- **Link NN/g và Laws of UX lấy từ danh mục**, không đoán: `python3 tools/refs.py find-source <từ khoá>` (vd `find-source skeleton`, `find-source hick`). Không có trong danh mục thì không gắn. `refs.py report` tự kiểm mọi link trước khi ghi, chỉ giữ link trả 200.
- **So theo cột app:** bước, tiêu chí và trạng thái đều là bảng matrix, mỗi app một cột.
- **Tiêu chí tự do theo từng flow:** chọn 4 đến 7 tiêu chí quan trọng nhất với loại flow đó (ví dụ đặt xe: tốc độ đặt, minh bạch giá, rõ điểm đón, trạng thái chờ). Có thể dựa trên heuristic của NN/g nhưng không bắt buộc đủ 10.
- **Mỗi ý = `name` + `text`:** `name` là tiêu đề 3 đến 6 chữ nói ý chính, `text` là chi tiết, in đậm từ khoá bằng `**…**`. Áp cả cho ô của matrix.
- **Ít màu:** chỉ gắn `tone` do/dont cho ý thật sự nổi bật, khoảng 1 đến 3 ý mỗi phần. Thứ ảnh không cho thấy (màn lỗi, trường hợp biên) ghi `tone: "gap"`, không cần bằng chứng, không gắn `dont`.
- Viết tiếng Việt, ngắn, mỗi ý một việc. Đây là đánh giá chủ quan dựa trên ảnh, report tự ghi chú điều đó.

## Các bước

1. **Mở dữ liệu.** Đọc `references/patterns/<slug>/data.js`, ghi lại số thứ tự từng mục (0, 1, 2…), app, tên và số màn.
2. **Xem từng màn** theo thứ tự trong `images` (ảnh nằm ở `references/patterns/<slug>/img/`). Ghi màn nào làm bước gì.
3. **Goal và hành trình** (`journey`): ý đầu là goal của người dùng (họ muốn đạt gì, không phải app muốn gì), các ý sau là 3 đến 6 giai đoạn chung của mọi app, mỗi giai đoạn kèm `shots` của các app.
4. **Trường phái** (`schools`, groups): gom các app giống nhau về tính năng, cách tiếp cận người dùng và logic xử lý thành từng cụm. Mỗi app thuộc **đúng 1 cụm**. Mặc định 3 mặt so sánh "Tính năng", "Cách tiếp cận người dùng", "Logic xử lý", thêm mặt khác nếu flow cần. Đặt tên cụm theo cách làm (ví dụ "Đặt nhanh, nhiều upsell"), không theo tên app. Ít app thì cụm có thể chỉ 1 app; viết lại khi có thêm flow.
5. **So sánh từng bước** (`steps`, matrix): đặt tên các bước chung của flow, mỗi bước một hàng, điền ô cho từng mục kèm `shots`. Mục không có bước đó thì bỏ ô. Gắn `tone` khi một app làm rõ ràng tốt hơn hoặc kém hơn.
6. **Đánh giá theo tiêu chí** (`criteria`, matrix): mỗi tiêu chí một hàng, mỗi app một ô nói app đó làm thế nào, kèm `shots` và `refs` nếu dựa trên nguyên tắc.
7. **Trạng thái và lỗi** (`states`, matrix): loading, rỗng, lỗi, xác nhận, trường hợp biên; mỗi app một ô. App không có màn đó thì ô `tone: "gap"`, không đoán.
8. **Đánh giá chung** (`overview`): 1 ý kết luận chung (không `tone`), rồi **Học được** (`tone: "do"`) và **Cần tránh** (`tone: "dont"`), rút từ các bước 3 đến 7.
9. **Gợi ý áp dụng** (`apply`): bài học biến thành việc làm được cho thiết kế của mình, mỗi dòng một gợi ý.
10. **Ghi và kiểm tra:**

```bash
python3 tools/refs.py report patterns/<slug> <report.json>
python3 tools/refs.py check
```

11. **Báo người dùng:** chủ đề, các flow đã so sánh, 2 đến 3 điểm học được nổi bật, link `references/index.html#patterns/<slug>/1`.
