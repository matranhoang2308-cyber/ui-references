# Dự án: kho tham khảo UI

Kho tham khảo UI gom từ component.gallery và Mobbin. Xem tất cả ở `references/index.html`. Quy ước, khuôn dữ liệu và **quy trình research** nằm trong `references/README.md`: đọc file đó trước khi research hay sửa gì trong `references/` hoặc `tools/`.

## Quy tắc

- Mỗi lần research làm đúng mục "Quy trình research" trong `references/README.md`, không tự chế cách khác. Muốn đổi quy trình thì sửa mục đó trước.
- `references/conventions.js`, `references/index.html`, `references/README.md`, `tools/refs.py` là **bản chép** từ skill `ui-references-setup`. Muốn đổi thì sửa trong skill (`assets/`, `scripts/`), chạy `self-test`, rồi `python3 <skill>/scripts/refs.py sync`. Không sửa thẳng bản chép, lần sync sau sẽ ghi đè.
- Mọi lần ghi dữ liệu đi qua `tools/refs.py` (`crawl` hoặc `add`). Không sửa tay `data.js` hay `manifest.js`. Xong thì chạy `python3 tools/refs.py check`.
- Đổi cấu trúc, khuôn dữ liệu, cách chạy hay giao diện `references/index.html` thì cập nhật `references/README.md` **trong cùng lần sửa**.
- Đổi quy trình, skill hay cấu trúc thì cập nhật `workflow.md` (bản đồ workflow, theo format "Bản đồ workflow") **trong cùng lần sửa**.
- Sửa `refs.py` thì chạy `self-test`.
- Chỉ tạo file đang thật sự cần, không tạo sẵn file cho tương lai.
- Dữ liệu chỉ để tham khảo: chỉ lưu metadata và link về trang gốc. Ảnh component.gallery hiển thị từ link gốc, không tải về.
