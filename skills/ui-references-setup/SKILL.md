---
name: ui-references-setup
description: Dựng hoặc cập nhật kho tham khảo UI (references/ + tools/refs.py) trong một dự án, theo quy ước chung ở assets/conventions.js. Dùng khi người dùng bảo "dựng kho tham khảo", "setup references", "sync quy ước", "cập nhật template", hoặc muốn đổi quy ước, khuôn dữ liệu, giao diện index.html cho mọi dự án. Không dùng để research; research dùng skill ui-research.
---

# ui-references-setup

Skill này giữ **bản gốc** của quy ước, template và script. Dự án chỉ giữ bản chép.

| File trong skill | Chép vào dự án | Là gì |
|---|---|---|
| `assets/conventions.js` | `references/conventions.js` | Quy ước chung, nguồn duy nhất. `refs.py` và `index.html` đều đọc file này |
| `assets/index.html` | `references/index.html` | Trang xem, không chứa dữ liệu hay quy ước |
| `assets/README.md` | `references/README.md` | Giải thích quy ước bằng lời + quy trình research |
| `scripts/refs.py` | `tools/refs.py` | Mọi lệnh: crawl, add, check, sync, self-test |
| `assets/CLAUDE.md` | `CLAUDE.md` | Chỉ tạo khi dự án chưa có, không ghi đè |

## Dựng dự án mới hoặc cập nhật dự án cũ

Chạy từ thư mục gốc dự án:

```bash
python3 <skill>/scripts/refs.py sync
python3 tools/refs.py check
```

`sync` chỉ chép 4 file trên, tạo `manifest.js` rỗng nếu chưa có. Không đụng `data.js`, `img/` hay `manifest.js` đã có.

## Đổi quy ước, template, script

1. Hỏi người dùng xác nhận thay đổi trước khi sửa.
2. Sửa trong skill (`assets/` hoặc `scripts/`), không sửa bản chép trong dự án.
3. Đổi quy ước hay giao diện thì cập nhật `assets/README.md` trong cùng lần.
4. `cd <skill> && python3 scripts/refs.py self-test`.
5. Từ gốc từng dự án: `sync` rồi `check`. Dữ liệu cũ sai quy ước mới sẽ bị `check` báo, sửa bằng `refs.py add` chứ không sửa tay.
