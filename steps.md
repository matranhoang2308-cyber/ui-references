# Lịch sử từng bước

Mỗi lần research, viết report hoặc sửa quy trình xong thì thêm 1 mục **lên trên cùng**: ngày, prompt người dùng gõ (nguyên văn), kết quả (file tạo/sửa, chủ đề, số mục), điểm cần lưu ý, câu commit đề xuất. Quy tắc nằm trong `CLAUDE.md`.

---

## 2026-12-20 · Sơ đồ "Cách hoạt động" trong README

**Prompt:**

> Vẽ cho tôi cấu trúc của tree workflow này theo dạng sơ đồ được không, ví chọn vô cái nào sẽ mở ra nội dung cái đó, để dễ dàng quản lý
>
> ý là dạng vẽ nhánh mũi tên đồ ắ, có làm được không, cách nó chạy dạng flow
>
> tôi cần vẽ workflow cách flow này hoạt động cho người khác nhìn sẽ hiểu nó hoạt động ra sao, đừng để mấy cái như commit gốc làm gì, cái đó chỉ tôi cần biết thôi
>
> không, có cách này đưa vào lên phần github trong phần mô tả không

**Kết quả:**

- `README.md` (gốc): thêm mục "Cách hoạt động", sơ đồ Mermaid (GitHub tự vẽ) + 6 dòng giải thích từng bước.
- Sơ đồ dành cho người ngoài: bỏ phần nội bộ (sync, self-test, steps.md, commit, tên lệnh refs.py).

**Lưu ý:**

- README gốc không phải bản chép, `refs.py` không đọc hay ghi file này, không ảnh hưởng flow.
- Có 2 chỗ mô tả quy trình: `workflow.md` (chi tiết) và sơ đồ README (gọn). Đổi bước người ngoài thấy được thì sửa cả hai. Người dùng chọn không thêm quy tắc này vào `CLAUDE.md`.
- GitHub không cho bấm khối Mermaid mở nội dung, nên giải thích nằm ở danh sách dưới sơ đồ.

**Commit:** `ship "README: sơ đồ cách hoạt động"`

---

## 2026-12-20 · Danh mục nguồn, trang gộp component.gallery, steps.md

**Prompt:**

> Nâng cấp kho tham khảo UI thêm 3 việc, học từ repo uxfoundation-vn/aid-ideation-workflow (branch main). Làm đúng quy tắc trong CLAUDE.md: sửa bản gốc trong skill ui-references-setup (assets/, scripts/), không sửa bản chép; sửa refs.py thì chạy self-test; xong chạy sync rồi check; cập nhật references/README.md và workflow.md trong cùng lần sửa.
>
> BRAINSTORM TRƯỚC, THỰC THI SAU: với mỗi việc, đề xuất cách làm (file nào, lệnh nào, khuôn dữ liệu đổi gì), chờ tôi chốt rồi mới sửa. Làm từng việc một, xong mỗi việc dừng cho tôi duyệt.
>
> VIỆC 1 — Kho link tham khảo offline
> - Thêm lệnh refs.py index: tải danh mục bài NN/g (từ sitemap.xml của nngroup.com) và danh sách luật Laws of UX (trang chủ lawsofux.com), lưu thành file JSON trong skill (chỉ tên + url, không lưu nội dung bài). Ghi ngày tải; nhắc tải lại khoảng 1 tháng 1 lần.
> - Khi viết report (component và flow), muốn gắn nguồn NN/g hoặc Laws of UX thì tra trong danh mục này trước, không đoán URL từ trí nhớ.
> - Trước khi ghi report, kiểm mọi url trong sources bằng 1 lệnh duy nhất (vòng curl lấy status code cho cả danh sách). Chỉ link trả 200 mới được giữ. Đưa bước này vào refs.py report hoặc refs.py check (check có cờ bỏ qua mạng khi offline).
> - Cập nhật skill ui-research và ui-flow-review: dùng danh mục khi cần nguồn nguyên tắc chung.
>
> VIỆC 3 — Trang gộp trên component.gallery
> - component.gallery gộp nhiều tên vào 1 trang (Chip nằm trong Badge, Snackbar trong Toast, Stepper trong Progress indicator). Thêm lệnh refs.py find <tên>: dò tên chính, tên gọi khác (aliases) và tên trong ví dụ của các trang; báo trang nào khớp và khớp theo cách nào.
> - Khớp theo tên chính: crawl cả trang như bình thường.
> - Khớp theo tên gọi khác hoặc tên trong ví dụ (trang gộp): chỉ lấy các ví dụ có tên khớp. Không dùng hướng dẫn, resources của trang đó làm chuẩn cho component này. Ghi rõ trong report là dữ liệu lấy từ trang gộp nào.
> - Giữ robots.txt và delay như hiện tại, có cache để không tải lặp.
> - Cập nhật skill ui-research: luôn chạy find trước crawl, không đoán slug. Thử với "chip".
>
> VIỆC 7 — Lưu lịch sử theo từng bước
> - Tạo file steps.md ở gốc repo. Mỗi lần research, viết report hoặc sửa quy trình xong thì thêm 1 mục: ngày, prompt tôi đã gõ (nguyên văn), kết quả (file đã tạo/sửa, chủ đề, số mục), điểm cần lưu ý.
> - Cuối mỗi lần, đề xuất 1 câu commit ngắn để tôi chạy: ship "<nội dung>". Không tự commit.
> - Thêm quy tắc này vào CLAUDE.md và workflow.md.
>
> Kết thúc: python3 tools/refs.py check ra ok mọi chủ đề, báo tôi file đã sửa, lệnh mới, và cách dùng.

Các prompt tiếp theo: "Chốt, làm việc 1" · "Đã chạy, làm việc 3" · "nãy bạn thêm cpn chip vô chi v" · "ok, bây giờ việc tiếp theo là làm gì" · "1. giữ"

**Kết quả:**

- Việc 1: `refs.py index` (chạy từ skill, ghi `assets/source-index.json`, rồi `sync`), `refs.py find-source <từ khoá>`, kiểm link nguồn trong `report` và `check` (chỉ 200; mã khác thì chặn; mạng không tới thì cảnh báo kèm host), `check --offline`, nhắc tải lại danh mục sau 30 ngày.
- Việc 3: `refs.py find <tên> [--all]`, `refs.py crawl <tên> --from <trang>`, cache trang ở `tools/cache/` 30 ngày (git-ignored).
- Chủ đề mới `components/chip`: 19 mục (10 ví dụ từ trang gộp Badge + 9 màn Mobbin có alt), report đủ phần.
- Việc 7: `steps.md`, quy tắc trong `CLAUDE.md` và `workflow.md`.
- File sửa: `skills/ui-references-setup/scripts/refs.py`, `skills/ui-references-setup/assets/README.md`, `skills/ui-research/SKILL.md`, `skills/ui-flow-review/SKILL.md`, `workflow.md`, `CLAUDE.md`, `.gitignore`, `steps.md`; bản chép `tools/refs.py`, `references/README.md` qua `sync`.
- `check --offline`: ok 6 chủ đề, 293 mục.

**Lưu ý:**

- Sandbox chặn `www.nngroup.com`, `lawsofux.com` và host docs các design system (Carbon, GOV.UK, Atlassian, Fluent, Spectrum, Polaris, MDN, Apple…). `index` và kiểm link đầy đủ phải chạy trong Terminal của người dùng, hoặc nhờ admin mở host.
- `index` phải chạy từ thư mục dự án (`cd` vào trước), không phải `~`. Lần đầu ra 1750 bài NN/g và 33 mục Laws of UX, trong đó 4 là link menu (Articles, Book, Cards, Info): đã sửa bộ đọc bỏ link menu, chạy lại `index` rồi `sync`: 1750 bài NN/g, 29 luật.
- `find "text field"` gợi ý lấy từ trang gộp Text input, nhưng thật ra cùng component: gặp tên đồng nghĩa thì tự chọn `crawl text-input`.

**Commit:** `ship "Danh mục nguồn, find trang gộp, chip, steps.md"`
