---
name: ui-research
description: Research tham khảo UI (component từ component.gallery, màn hình và luồng từ Mobbin) rồi ghi vào kho references/ của dự án theo quy ước chung. Dùng khi người dùng bảo "research <component/flow>", "kéo button/text field", "tìm flow login/onboarding", "thêm tham khảo", "crawl component.gallery", "lấy màn hình Mobbin".
---

# ui-research

Skill này chỉ nói **cách làm**. Quy ước và quy trình nằm trong dự án, không chép lại ở đây.

## Trước khi bắt đầu

1. Dự án chưa có `references/conventions.js` hoặc `tools/refs.py`: dừng, dùng skill `ui-references-setup` (`sync`) trước.
2. Đọc `references/README.md`, nhất là mục **Quy ước** và **Quy trình research**. Đọc `references/conventions.js` để biết giá trị hợp lệ.
3. Làm đúng các bước trong "Quy trình research", theo thứ tự. Không tự chế bước khác.

## Lấy dữ liệu theo nguồn

**component.gallery** (`components/`). **Luôn chạy `find` trước, không đoán slug**: site gộp nhiều tên vào 1 trang (Chip nằm trong Badge, Snackbar trong Toast, Stepper trong Progress indicator).

```bash
python3 tools/refs.py find <tên>            # dò tên chính, tên gọi khác, tên trong ví dụ (trang đã cache)
python3 tools/refs.py find <tên> --all      # không thấy: tải đủ ~60 trang một lần (~3 phút, cache 30 ngày) rồi dò lại
```

`find` in mỗi trang khớp và **khớp theo cách nào**, kèm lệnh nên chạy:
- **tên chính** → `python3 tools/refs.py crawl <slug>`: lấy cả trang như bình thường.
- **tên gọi khác** hoặc **tên trong ví dụ** = **trang gộp** → `python3 tools/refs.py crawl <tên> --from <trang>`: chỉ lấy các ví dụ có tên khớp. **Không** dùng hướng dẫn, mô tả, Resources của trang gộp làm chuẩn cho component này (chúng viết cho tên chính, vd hướng dẫn Badge nói về nhãn tĩnh, không đúng với chip bấm được). Đọc docs gốc của các design system trong các ví dụ đã lấy. Trong report, nguồn component.gallery là url trang gộp, `note` ghi "trang gộp <Tên>: chỉ dùng N ví dụ tên <tên>".
- Không thấy cả khi `--all`: bỏ component.gallery, chỉ dùng Mobbin, không phải lỗi.

Trang tải về được cache ở `tools/cache/` 30 ngày (`--force` để tải mới); robots.txt và nghỉ 3 giây giữa 2 lần tải vẫn giữ.

Mọi component **bắt buộc** có report theo khuôn chung (bước "Viết report" trong README), không có ngoại lệ. `check` báo FAIL nếu thiếu, nên crawl xong là viết report ngay:

- Mở `url` của 5 đến 8 design system lớn trong chủ đề (Material, Carbon, Atlassian, Polaris, GOV.UK, Fluent…), đọc phần usage, states, anatomy.
- Mỗi ý phải trích nguồn bằng số `refs`. Không có nguồn thì không viết.
- Nguồn nguyên tắc chung (NN/g, Laws of UX): tra `python3 tools/refs.py find-source <từ khoá>`, chỉ dùng url có trong danh mục, không đoán từ trí nhớ. `report` tự kiểm mọi link trước khi ghi: link trả khác 200 bị chặn; link mạng không tới được thì chỉ cảnh báo.
- Viết đúng khuôn hiển thị trong README (mục Report): mọi ý có `name` (tiêu đề ngắn) và `text` (chi tiết, `**từ khoá**` để in đậm); chỉ gắn `tone` cho ý nổi bật, thiếu thông tin thì `tone: "gap"`.

```bash
python3 tools/refs.py report components/<slug> <report.json>
```

**Mobbin cho component** (`components/`): làm **song song** với component.gallery, chung 1 trang:

- `search_screens` mô tả 1 màn có component đó (vd "form with labeled text fields", "popover menu anchored to a button"). Không nói platform thì gọi cả `ios` và `web` song song, `limit` 4 đến 5 mỗi platform.
- Xem từng ảnh, bỏ kết quả lạc đề (modal thay vì popover, trình dựng wireframe…).
- Item như Mobbin bên dưới, `type: "screen"`, `name` = tên màn; `add components/<slug>` tự tải ảnh về `img/`. Trang tự tách 2 phần theo nguồn.

**Mobbin** (`patterns/`), qua MCP plugin Mobbin:

- Màn hình: `search_screens`. Luồng: `search_flows`. Luôn chỉ rõ platform (`ios`, `android`, `web`).
- Mỗi kết quả thành 1 item theo khuôn trong README:
  - `source`: `mobbin`; `type`: `screen` hoặc `flow`; `platform`: platform đã tìm.
  - `owner`: tên app; `name`: tên màn hoặc tên luồng.
  - `url`: link sạch `https://mobbin.com/screens/<id>` hoặc `https://mobbin.com/flows/<id>`.
  - `images`: các `image_url` gốc. Flow: lấy **đủ mọi màn**, xếp theo `position` của Mobbin, vì trang chi tiết đánh số màn theo đúng thứ tự này. `add` tự tải về `img/` vì link hết hạn sau 30 ngày.
  - `alts`: 1 mô tả cho mỗi ảnh, cùng thứ tự với `images`, dạng "<App> — <màn này làm gì>" (vd "Grab — chọn điểm đón trên bản đồ"). Viết sau khi **xem ảnh thật**, không ghi "bước 1". Thiếu thì `check` FAIL.
  - `tags`: thành phần thấy trên màn (email, password, SSO…); `fetched`: ngày hôm nay `YYYY-MM-DD`.
- Ghi danh sách item vào 1 file JSON tạm trong `$TMPDIR`, rồi:

```bash
python3 tools/refs.py add patterns/<slug> <file.json> [Title]
```

Kéo flow hoặc màn hình về xong thì **bắt buộc** chạy skill `ui-flow-review` cho chủ đề đó: `check` báo FAIL khi `patterns/` chưa có report đánh giá, và report cần viết lại mỗi khi chủ đề có thêm mục.

**Nguồn khác:** chuyển về đúng khuôn như trên rồi `add`. Nguồn mới cần tải ảnh thì đề xuất thêm vào `download_sources` qua skill `ui-references-setup`, không tự sửa.

## Kết thúc

- `python3 tools/refs.py check` phải ra `ok` cho mọi chủ đề.
- Báo người dùng: chủ đề nào, thêm bao nhiêu mục, có report chưa, link `references/index.html#<kind>/<slug>/1`. Flow thì kèm link trang chi tiết `#<kind>/<slug>/view/<số thứ tự mục>` và số màn.
- Bị chặn mạng: báo host cần thêm vào Allowed egress hosts, không tìm đường vòng.
