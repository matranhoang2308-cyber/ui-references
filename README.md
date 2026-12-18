# Kho tham khảo UI

Kho tham khảo UI cho designer: component từ [component.gallery](https://component.gallery), màn hình và flow từ [Mobbin](https://mobbin.com). Mỗi chủ đề có kèm report: component có **Mô tả** (dùng khi nào, khác gì, state, đặt tên, best practice), flow có **Đánh giá flow** (goal và hành trình, trường phái, so sánh từng app, học được và cần tránh).

Việc research và viết report do Claude Code làm qua 3 skill trong `skills/`. Mọi quy ước nằm ở một chỗ, nên lần research nào cũng ra cùng một khuôn.

## Xem

Clone repo rồi mở `references/index.html` (bấm đúp, không cần server). Menu trái liệt kê mọi chủ đề và số mục.

## Cấu trúc

```
references/              kho dữ liệu và trang xem (xem references/README.md)
  index.html             trang xem: menu, badge, tìm, report, xem ảnh theo flow
  conventions.js         quy ước chung, nguồn duy nhất
  components/<slug>/     data.js của từng component
  patterns/<slug>/       data.js và img/ của từng flow
tools/refs.py            ghi dữ liệu: crawl, add, report, check
skills/                  3 skill cho Claude Code
  ui-references-setup/   bản gốc của quy ước, template, tool; lệnh sync sang dự án
  ui-research/           cách research component và flow
  ui-flow-review/        cách đánh giá và so sánh các flow
workflow.md              bản đồ workflow (format "Bản đồ workflow")
CLAUDE.md                quy tắc cho Claude khi làm trong dự án
```

`references/conventions.js`, `references/index.html`, `references/README.md`, `tools/refs.py` là **bản chép** từ skill `ui-references-setup`. Sửa trong skill rồi chạy `sync`, không sửa thẳng bản chép.

## Quy trình

1. **Research:** bảo Claude "research popover" hoặc "kéo flow onboarding iOS". Skill `ui-research` kéo dữ liệu về qua `tools/refs.py`.
2. **Viết report:** component lấy từ tài liệu gốc của các design system, flow dùng skill `ui-flow-review`. Mỗi ý đều có nguồn hoặc ảnh làm bằng chứng.
3. **Kiểm tra:** `python3 tools/refs.py check` phải ra `ok` cho mọi chủ đề.
4. **Duyệt:** xem trên `references/index.html`.
5. **Lưu mốc:** `ship "nội dung thay đổi"` trong Terminal.

Chi tiết từng bước: [workflow.md](workflow.md) và mục "Quy trình research" trong [references/README.md](references/README.md).

## Cài skill cho Claude Code

Link 3 skill vào `~/.claude/skills/`:

```bash
for s in ui-references-setup ui-research ui-flow-review; do ln -s "$PWD/skills/$s" ~/.claude/skills/$s; done
```

Cần thêm plugin Mobbin (MCP) để research flow.

## Lưu ý về dữ liệu

- Chỉ để tham khảo. component.gallery ghi `ai-train=no`: chỉ lưu metadata và link, ảnh hiển thị từ link gốc.
- Ảnh Mobbin được tải về vì link gốc hết hạn sau 30 ngày. Repo để **private**, không phát tán lại.
- Report là phần tổng hợp hoặc đánh giá chủ quan dựa trên ảnh, không phải số liệu test với người dùng thật.
