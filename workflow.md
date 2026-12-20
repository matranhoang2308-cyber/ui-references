# Kho tham khảo UI
tags: Setup, Research, Report, Kiểm tra, Duyệt
- mô tả: Gom tham khảo UI, đánh giá, xem ở index.html

## Nền tảng kho
- nhóm: Nền tảng
- mô tả: Quy ước chung, template, tool ghi dữ liệu
- ai làm: Claude + skill ui-references-setup
- thư mục: skills/ui-references-setup/

### Quy ước chung
- mô tả: Nguồn sự thật duy nhất cho mọi quy ước
- ai làm: Claude + skill ui-references-setup
- tag: Setup
- thư mục: skills/ui-references-setup/assets/conventions.js

### Template trang xem
- mô tả: index.html đọc quy ước để vẽ trang và report
- ai làm: Claude + skill ui-references-setup
- tag: Setup
- thư mục: skills/ui-references-setup/assets/index.html

### Tool ghi dữ liệu
- mô tả: refs.py: crawl, add, report, check, sync
- ai làm: Claude + skill ui-references-setup
- tag: Setup
- thư mục: skills/ui-references-setup/scripts/refs.py

### Self-test
- mô tả: Chạy refs.py self-test sau mỗi lần sửa
- ai làm: Claude + skill ui-references-setup
- tag: Kiểm tra

### Sync sang dự án
- mô tả: Chép quy ước, template, tool, README vào dự án
- ai làm: Claude + skill ui-references-setup
- tag: Setup
- thư mục: references/, tools/
- nối tới: Chọn chủ đề

## Research
- nhóm: Thu thập
- mô tả: Kéo component và flow về kho
- mở sẵn: có

### Chọn chủ đề
- mô tả: Người dùng nêu component hoặc flow cần tìm
- ai làm: Con người
- tag: Research
- nối tới: Tìm trang trên component.gallery, Tìm trên Mobbin

### Research component
- nhóm: Component
- mô tả: Mẫu từ các design system và màn app thật trên Mobbin

#### Tìm trang trên component.gallery
- mô tả: refs.py find <tên>: tên chính, tên gọi khác, tên trong ví dụ (trang gộp)
- ai làm: Claude + skill ui-research
- tag: Research
- nối tới: Crawl component.gallery

#### Crawl component.gallery
- mô tả: refs.py crawl <slug>, trang gộp thì crawl <tên> --from <trang>, chỉ lưu metadata và link
- ai làm: Claude + skill ui-research
- tag: Research
- thư mục: references/components/

#### Tìm component trên Mobbin
- mô tả: search_screens ios + web song song, 4–5 mỗi platform, bỏ ảnh lạc đề
- ai làm: Claude + skill ui-research
- tag: Research
- thư mục: references/components/<slug>/img/

#### Đọc docs design system
- mô tả: Đọc tài liệu gốc của 5 đến 8 design system
- ai làm: Claude + skill ui-research
- tag: Research, Report

#### Viết Mô tả component
- mô tả: Tóm tắt + 5 phần, đặt tên theo phe, mỗi ý có nguồn
- ai làm: Claude + skill ui-research
- tag: Report
- nối tới: Ghi report

### Research flow
- nhóm: Flow
- mô tả: Màn hình và luồng app thật

#### Tìm trên Mobbin
- mô tả: search_flows hoặc search_screens theo platform, xem ảnh rồi viết alt cho từng màn
- ai làm: Claude + Mobbin (MCP)
- tag: Research

#### Thêm vào kho
- mô tả: refs.py add, tự tải ảnh về img/
- ai làm: Claude + skill ui-research
- tag: Research
- thư mục: references/patterns/
- nối tới: Xem từng màn

## Đánh giá flow
- nhóm: Đánh giá
- mô tả: So sánh các flow trong cùng chủ đề
- ai làm: Claude + skill ui-flow-review
- thư mục: skills/ui-flow-review/

### Xem từng màn
- mô tả: Ghi màn nào làm bước gì, theo thứ tự
- ai làm: Claude + skill ui-flow-review
- tag: Report

### Goal và hành trình
- mô tả: Goal người dùng và các giai đoạn chung
- ai làm: Claude + skill ui-flow-review
- tag: Report

### Trường phái
- mô tả: Gom app giống nhau, mỗi app đúng 1 cụm
- ai làm: Claude + skill ui-flow-review
- tag: Report

### So sánh theo app
- mô tả: Bước, tiêu chí, trạng thái: mỗi app 1 cột
- ai làm: Claude + skill ui-flow-review
- tag: Report

### Học được và cần tránh
- mô tả: Rút ra từ các bảng so sánh
- ai làm: Claude + skill ui-flow-review
- tag: Report

### Gợi ý áp dụng
- mô tả: Bài học thành việc làm được
- ai làm: Claude + skill ui-flow-review
- tag: Report
- nối tới: Ghi report

## Lưu và kiểm tra
- nhóm: Kiểm tra
- mô tả: Ghi report, kiểm toàn kho, người dùng duyệt

### Ghi report
- mô tả: refs.py report, chặn report sai khuôn, nguồn thừa và link không trả 200
- ai làm: Claude
- tag: Report, Kiểm tra

### Check toàn kho
- mô tả: refs.py check phải ok mọi chủ đề, kiểm cả link nguồn (--offline để bỏ qua)
- ai làm: Claude
- tag: Kiểm tra

### Người dùng duyệt
- mô tả: Xem trên index.html, chốt hoặc trả về
- ai làm: Con người
- tag: Duyệt
- nối tới: Ghi steps.md, Xem từng màn, Viết Mô tả component

### Ghi steps.md
- mô tả: Thêm 1 mục lên đầu steps.md: ngày, prompt nguyên văn, kết quả, lưu ý, câu ship đề xuất
- ai làm: Claude
- tag: Duyệt
- thư mục: steps.md
- nối tới: Commit mốc

### Commit mốc
- mô tả: Claude đề xuất ship "<nội dung>", chỉ commit khi người dùng gõ "ship"
- ai làm: Con người
- tag: Duyệt

## Trang xem tham khảo
- nhóm: Dùng chung
- loại: công cụ
- mô tả: references/index.html, mở bằng file://
- thư mục: references/index.html

## component.gallery
- nhóm: Dùng chung
- loại: công cụ
- mô tả: Nguồn component, không dùng train AI

## Mobbin
- nhóm: Dùng chung
- loại: công cụ
- mô tả: Nguồn màn và flow, qua MCP plugin

## Danh mục nguồn NN/g và Laws of UX
- nhóm: Dùng chung
- loại: công cụ
- mô tả: refs.py index tải tên + url mỗi tháng, find-source tra offline
- thư mục: skills/ui-references-setup/assets/source-index.json

## Docs design system
- nhóm: Dùng chung
- loại: công cụ
- mô tả: Carbon, GOV.UK, Material, Fluent…
