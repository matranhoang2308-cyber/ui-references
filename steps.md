# Lịch sử từng bước

Mỗi lần research, viết report hoặc sửa quy trình xong thì thêm 1 mục **lên trên cùng**: ngày, prompt người dùng gõ (nguyên văn), kết quả (file tạo/sửa, chủ đề, số mục), điểm cần lưu ý, câu commit đề xuất. Quy tắc nằm trong `CLAUDE.md`.

---

## 2026-12-22 · DE05 Phần B: 6 màn còn lại

**Prompt:**

> Làm tiếp 6 màn

**Kết quả:**

- Mobbin, 7 lần `search_screens` (iOS, riêng trang xem hành trình tìm trên web), xem từng ảnh, chọn 17 màn:
  - `patterns/ride-chat` (mới, 5 màn): nhắn tin với tài xế của Bolt, inDrive, Uber, Gojek, Grab.
  - `patterns/ride-share-trip` (mới, 3 màn web): trang theo dõi đơn của Uber Eats, DoorDash, sweetgreen.
  - `patterns/ride-history` thêm 6 màn: form báo sự cố (Waymo, Lime, 7-Eleven), màn đã gửi có mã (Turo), lịch sử trống (Freenow, Lyft).
  - `patterns/ride-payment-rating` thêm 1 màn: Careem chấm 4 sao hỏi điều cần cải thiện.
  - `patterns/ride-edge-states` thêm 1 màn: Live Activity của Lyft trên màn khoá.
- Report: 2 chủ đề mới do 2 subagent viết (chỉ viết JSON, tôi soát nguồn rồi ghi qua `refs.py report`); 3 chủ đề cũ viết lại trên nền report cũ.
- `de05-output.md`: nguồn ở đầu file (8 report), bảng 9 flow, cột "Còn thiếu" phần 2, cột Kho của số 26, 31, 36, 37, 39, 40, phần 5.
- `check --offline` ok 22 chủ đề, 900 mục. Trang xem: ảnh đủ, report hiện ở cả 5 chủ đề.

**Lưu ý:**

- Vẫn chưa tìm được, thiết kế theo SRS: nhánh ≤ 3 sao, trang link đã hết hạn (MSG-23), chat gửi lỗi và ẩn sau 30 phút, báo sự cố quá 7 ngày.
- Trang xem hành trình chỉ có bản giao đồ ăn; DoorDash hiện họ tên và số điện thoại người nhận, trái BR-28, report ghi là cần tránh.
- Nhiều màn lấy từ app khác ngành (Lime, 7-Eleven, Turo, Uber Eats, DoorDash, sweetgreen); đã ghi rõ trong alt và report.
- Report ghi với `--offline`: sandbox chặn NN/g và Laws of UX nên chưa kiểm link; các link đều lấy từ danh mục nguồn.
- Chưa làm phần tuỳ chọn (crawl header, empty-state, file-upload trên component.gallery).
- Repo đang công khai: ship sẽ đưa thêm 17 ảnh Mobbin lên công khai.

**Commit đề xuất:** `ship "DE05: khớp 40 component với Output, sửa chỗ lệch SRS"`

---

## 2026-12-22 · DE05 Phần B: 4 màn ưu tiên cao

**Prompt:**

> Làm Phần B

**Kết quả:**

- Mobbin iOS, 7 lần `search_screens`, xem từng ảnh, chọn 10 màn, tên và alt tiếng Việt:
  - `patterns/ride-edge-states` thêm 5 màn (20 → 25): Grab mời thêm loại xe kèm giá, Uber báo hết xe (dịch vụ thuê xe), inDrive đồng hồ chờ, Grab thông báo nhắc phí chờ, Lyft trang luật phí chờ.
  - `patterns/ride-payment-rating` thêm 3 màn: Zomato (giao đồ ăn) và GoPay (ví) báo thanh toán lỗi, Lyft thanh toán dự phòng.
  - `patterns/ride-safety` thêm 2 màn: Runbuds (app chạy bộ) đếm ngược có nút huỷ, inDrive màn SOS có biển số.
- Viết lại report 3 chủ đề trên nền report cũ: thêm trường phái, thay các ô "Không có trong ảnh" đã tìm được, thêm ý áp dụng.
- `de05-output.md`: nguồn ở đầu file, bảng 9 flow, cột "Còn thiếu" phần 2, cột Kho của số 24, 27, 34, 36, phần 5.
- `check --offline` ok 20 chủ đề, 884 mục. Trang xem: ảnh đủ, report hiện.

**Lưu ý:**

- Vẫn chưa tìm được, thiết kế theo SRS: hết 3 phút không có xe (MSG-11), đồng hồ chuyển từ miễn phí sang tính phí, đổi sang tiền mặt sau khi ví lỗi, màn SOS đã gửi.
- 3 màn lấy từ app khác ngành (Zomato, GoPay, Runbuds) và 1 màn Uber thuê xe; đã ghi rõ trong alt và report.
- Mobbin trả `ai_usage_notice` báo mức dùng AI cao trong tháng (đang beta nên không giới hạn).
- Còn 6 màn ưu tiên vừa và thấp của Phần B chưa làm.
- Repo đang công khai: ship sẽ đưa thêm 10 ảnh Mobbin lên công khai.

**Commit đề xuất:** `ship "DE05: khớp 40 component với Output, sửa chỗ lệch SRS"`

---

## 2026-12-22 · DE05: khớp 40 component với Output, sửa chỗ lệch SRS (Phần A)

**Prompt:**

> đọc file .md xem còn thiếu và bổ sung

(file `~/Downloads/cap-nhat-ui-references.md`, nằm ngoài kho)

**Kết quả:**

- `de05-output.md`, chỉ sửa file này:
  - A1: thay 10 đoạn, đoạn nào cũng tìm thấy đúng 1 lần. Gồm số component, lý do huỷ hỏi trong hộp thoại (UC-10, BR-18), tối đa 3 liên hệ khẩn cấp (BR-29), SCR-07 là Đánh giá, bắt buộc lý do khi ≤ 3 sao (BR-39), ví lỗi, thứ tự build, câu hỏi mức sao hiện tip, thêm 2 câu hỏi và 6 giả định.
  - A2: thêm bảng "9 flow: bước chính và cách xử lý khi có sự cố" vào trước phần 2.
  - A3: thay bảng component bằng 40 dòng (13 chung, 18 riêng, 9 hỗ trợ), có thêm cột Thông báo.
- Kiểm A4: đủ 40 dòng, đánh số 1–40, cột Thông báo có đủ MSG-01 tới MSG-35, không còn "28 component" và "Màn SCR-08 theo Freenow".

**Lưu ý:**

- Đã đối chiếu SRS trước khi sửa: BR-18, BR-29, BR-38, BR-39 và mã SCR-07, SCR-08 khớp với file hướng dẫn.
- Chưa làm Phần B (10 màn còn thiếu, cần Mobbin) và Phần C.

**Commit đề xuất:** `ship "DE05: khớp 40 component với Output, sửa chỗ lệch SRS"`

---

## 2026-12-21 · 4 flow cho DE05: huỷ, an toàn, lịch sử, thanh toán và đánh giá

**Prompt:**

> có các flow luôn luôn chưa

> có làm luôn

**Kết quả:**

- Mobbin iOS `search_flows`, mỗi chủ đề 3 flow đủ màn, tên và alt tiếng Việt, 57 ảnh tải về `img/`:
  - `patterns/ride-cancel`: Bolt, Lyft, inDrive.
  - `patterns/ride-safety`: Lyft, inDrive, Careem.
  - `patterns/ride-history`: inDrive, Careem, Bolt.
  - `patterns/ride-payment-rating`: Grab, Gojek, Freenow.
- Report "Đánh giá flow" cho cả 4, làm song song bằng 4 subagent (chỉ viết JSON); ghi kho qua `refs.py add` và `report`.
- `de05-output.md`: thêm 4 nguồn ở đầu file, bảng "Flow đầy đủ sau chuyến và khi có sự cố" ở phần 2, cập nhật phần 5.
- `check --offline` ok 20 chủ đề, 874 mục. Trang xem: ảnh đủ, report hiện.

**Lưu ý:**

- Subagent chỉ xem được 3/4 màn Lyft an toàn; đã mở cả 4 ảnh soát lại, mô tả khớp.
- Mobbin không trả `ai_usage_notice` cho các lần tìm flow này.
- Chưa có trên Mobbin: màn đếm ngược SOS, trang link chia sẻ, form báo sự cố, mã ticket, thanh toán lỗi, nhánh 1–3 sao.
- Repo đang công khai: ship sẽ đưa thêm 57 ảnh Mobbin lên công khai.

**Commit đề xuất:** `ship "DE05: 4 flow huỷ, an toàn, lịch sử, thanh toán"`

---

## 2026-12-21 · 4 component cho DE05: rating, radio button, list, avatar

**Prompt:**

> làm tiếp 4 cái còn lại đi

**Kết quả:**

- `find` rồi `crawl` component.gallery: rating 19, radio-button 85 (radio group nằm trong trang này), list 67, avatar 38 ví dụ.
- Mobbin iOS + web, tên và alt tiếng Việt: rating 9, radio-button 9, list 8, avatar 8.
- Report cho cả 4: rating 12 nguồn, radio-button 12, list 13, avatar 8. Làm song song bằng 4 subagent; subagent chỉ viết file JSON, mọi lần ghi kho vẫn qua `refs.py add` và `report`.
- `de05-output.md`: cột Kho đủ "có" cho 13 component chung, bảng áp dụng thêm List, Radio group, Rating, Avatar.
- `check --offline` ok 16 chủ đề, 862 mục. Trang xem: ảnh đủ, report hiện.

**Lưu ý:**

- Các nguồn không thống nhất chuyện chọn sẵn một radio: NN/g và Atlassian khuyên chọn sẵn, GOV.UK và Carbon thì không. Với SCR-03: không chọn sẵn loại xe đắt nhất.
- Avatar không có bài NN/g hay Laws of UX nào khớp trong danh mục.
- Repo đang công khai: ship sẽ đưa thêm 34 ảnh Mobbin lên công khai.

**Commit:** `ship "4 component DE05: rating, radio button, list, avatar"`

---

## 2026-12-21 · 5 component cho DE05: alert, modal, bottom sheet, toast, skeleton

**Prompt:**

> bạn đã làm cả component chưa
>
> làm tiếp 5 component đầu tiên

**Kết quả:**

- `find` rồi `crawl` component.gallery: alert 108, modal 82, toast 41, skeleton 30 ví dụ; bottom sheet là trang gộp, `crawl bottom-sheet --from drawer` lấy 3 ví dụ.
- Mobbin iOS + web (tên và alt tiếng Việt): alert 9, modal 9, toast 9, skeleton 9, bottom sheet 6 (web chỉ có 1 vì các kết quả còn lại là drawer trượt bên).
- Report đủ phần cho cả 5 (5 đến 9 nguồn mỗi cái, NN/g lấy từ danh mục). Làm song song bằng 5 subagent; subagent chỉ viết file JSON vào `/tmp/claude/de05-comp/`, mọi lần ghi kho vẫn qua `refs.py add` và `report`.
- `de05-output.md`: cột Kho đổi thành "có" cho 5 component, thêm bảng "Rút ra từ research 5 component chung".
- `check --offline` ok 12 chủ đề, 619 mục. Trang xem: ảnh đủ, report hiện, không lỗi console.

**Lưu ý:**

- Sandbox chặn host tài liệu, nên bước kiểm link chỉ cảnh báo, không loại link nào. Tài liệu được đọc qua WebFetch.
- Material m3, Spectrum, Workday, Fluent (trang dựng bằng JS, 404 hoặc 403) không đọc được, nên không dùng làm nguồn. Bottom sheet dùng tài liệu Material Components Android trên GitHub và Apple HIG (đọc bản JSON).
- Repo đang công khai: ship sẽ đưa thêm 42 ảnh Mobbin lên công khai.

**Commit:** `ship "5 component DE05: alert, modal, bottom sheet, toast, skeleton"`

---

## 2026-12-21 · Đặt xe: trạng thái ngoại lệ

**Prompt:**

> Research tiếp
>
> A. Chủ đề mới
>
> phần này viết bằng tiếng việt được không phần mô tả của mỗi screen ấy

**Kết quả:**

- Chủ đề mới `patterns/ride-edge-states` "Đặt xe: trạng thái ngoại lệ": 20 màn iOS từ Mobbin (Bolt 4, Lyft 3, Gojek 3, inDrive 3, Freenow 3, Careem 2, Grab 1, Tesla Robotaxi 1), mỗi màn có alt. Report đủ 7 phần, 3 nguồn NN/g lấy từ danh mục.
- `de05-output.md`: thêm bảng "Tình huống ngoại lệ", 2 quyết định mới ở mục hướng làm, cập nhật nguồn và việc còn thiếu.
- `check --offline` ok 7 chủ đề, 313 mục.
- Đổi tên 20 màn sang tiếng Việt (vd "Cancel with fee" thành "Huỷ có phí"), ghi lại qua `refs.py add` (ghép theo url, giữ ảnh và report).
- Theo prompt "Đổi luôn": đổi tên mục `ride-booking` ("Booking a ride" thành "Đặt xe") và `login` ("Log in", "Logging in" thành "Đăng nhập"). Tag vẫn để tiếng Anh.

**Lưu ý:**

- Tách chủ đề riêng vì gộp vào `ride-booking` sẽ làm bảng so sánh thêm hơn 10 cột. Cột bảng so sánh là màn đại diện của mỗi app, ô trỏ ảnh các màn khác của cùng app.
- Chưa tìm được màn hết giờ mà không có tài xế (MSG-11) và đồng hồ phí chờ (MSG-17).
- Link NN/g không kiểm được trong sandbox (mạng chặn), nhưng lấy từ danh mục nên đúng url.
- Repo đang công khai: commit này đưa thêm 20 ảnh Mobbin lên công khai.

**Commit:** `ship "Đặt xe: trạng thái ngoại lệ, cập nhật DE05"`

---

## 2026-12-21 · DE05 Đặt xe: report flow và component list

**Prompt:**

> (ảnh đề bài) 2. Chuẩn bị tài liệu để vibecode. Với flow đã chọn (1 trong 8 bài) đọc hiểu các tài liệu: PRD: mục tiêu, phạm vi, user story của flow; SRS / đặc tả: rule nghiệp vụ, validation, trạng thái, case lỗi. Sau đó sử dụng workflow đã build ở buổi 2 để research: Flow chi tiết; Tổng hợp các UI Component dự định sẽ build. Output: Report của flow, nên làm theo hướng nào, tại sao? Component list dự định build (liệt kê)
>
> bạn đã đọc cái đó rồi thì tôi cần bạn làm phần output giúp tôi

**Kết quả:**

- Tạo `de05-output.md`: flow chi tiết (sơ đồ màn, ma trận trạng thái, tình huống), so sánh Grab, Uber, Waymo từ kho, hướng chọn kèm lý do, 28 component (13 chung, 15 riêng), việc còn thiếu.
- Nguồn: PRD, SRS và PHAN-TICH.md của đề DE05 (thư mục scratch ngoài repo), report `patterns/ride-booking`.

**Lưu ý:**

- Không kéo thêm dữ liệu vào kho. Các trạng thái không tìm được tài xế, tài xế huỷ, SOS, hoá đơn chưa có tham khảo, cần research tiếp.
- Kho mới có 4 trong 28 component (button, chip, popover, text input).
- Repo đang công khai: file chỉ có chữ, không có ảnh Mobbin.

**Commit:** `ship "DE05: report flow và component list"`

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
