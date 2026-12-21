# DE05 · Đặt xe chở khách: report flow và component list

Nguồn: PRD và SRS của đề DE05 (đọc toàn bộ), cùng 6 report "Đánh giá flow" trong kho:

- `patterns/ride-booking`: 3 flow đặt xe đầy đủ của Grab, Uber, Waymo.
- `patterns/ride-edge-states`: 20 màn ngoại lệ (tìm lâu, huỷ, bị huỷ, an toàn, hoá đơn) của 8 app.
- `patterns/ride-cancel`: 3 flow huỷ chuyến của Bolt, Lyft, inDrive.
- `patterns/ride-safety`: 3 flow an toàn và SOS của Lyft, inDrive, Careem.
- `patterns/ride-history`: 3 flow lịch sử chuyến và báo sự cố của inDrive, Careem, Bolt.
- `patterns/ride-payment-rating`: 3 flow thanh toán và đánh giá của Grab, Gojek, Freenow.

## Tóm tắt

- Độ khó của đề không nằm ở 8 màn hình mà ở 3 việc: **trạng thái do tài xế điều khiển**, **dữ liệu thời gian thực khi mạng chập chờn**, **tiền phải giải thích được**.
- Hướng đề xuất: **"Minh bạch trạng thái và tiền, không chặn flow"**. Học Uber ở cách báo thời gian và thẻ không chặn, học Grab ở gợi ý điểm đón có số liệu, học Waymo ở chỉ đường đi bộ tới điểm đón. Không đi theo hướng nhiều upsell và popup của Grab.
- SCR-05 Theo dõi chuyến là màn rủi ro nhất: 1 màn, 4 trạng thái chuyến × có mạng hoặc mất mạng × ngày hoặc đêm. Nên thiết kế màn này trước.
- Cần build 28 component: 13 component chung, 15 component riêng cho đặt xe. Kho đã có đủ 13 component chung.

## 1. Flow chi tiết

```mermaid
flowchart LR
  subgraph B1["Bước 1 · Đặt chuyến"]
    S1["SCR-01 Trang chủ bản đồ"] --> S2["SCR-02 Chọn điểm đón, đến"] --> S3["SCR-03 Chọn loại xe và giá"]
  end
  subgraph B2["Bước 2 · Tìm tài xế"]
    S4["SCR-04 Đang tìm tài xế"]
  end
  subgraph B3["Bước 3 · Theo dõi và an toàn"]
    S5["SCR-05 Theo dõi chuyến"]
  end
  subgraph B4["Bước 4 · Thanh toán, đánh giá, huỷ"]
    S6["SCR-06 Kết thúc và thanh toán"] --> S7["SCR-07 Đánh giá"]
    S8["SCR-08 Lịch sử"]
  end
  S1 -- "lối tắt Nhà/Công ty" --> S3
  S3 --> S4 --> S5 --> S6
  S5 -- "tài xế huỷ (MSG-13)" --> S4
  S4 -- "hết 3 phút (MSG-11)" --> S3
  S1 --> S8 -- "Đặt lại" --> S3
```

### Khách thấy gì và làm được gì ở từng trạng thái

| Trạng thái chuyến | Màn | Khách thấy | Khách làm được | Tiền |
| --- | --- | --- | --- | --- |
| Đang chọn (Bước 1) | SCR-01 → 03 | Ghim điểm đón, gợi ý, loại xe kèm giá và "{n} phút" | Đổi điểm, chọn xe, chọn thanh toán, ghi chú | Giá ước tính, cao điểm ×hệ số |
| `DANG_TIM_TAI_XE` | SCR-04 | Vòng tìm 2 → 5 km, đồng hồ mm:ss, sau 60 giây hiện MSG-10 | Huỷ miễn phí | Giá chốt |
| `KHONG_TIM_DUOC` | SCR-04 (panel) | MSG-11, loại xe khác đang có tài xế kèm giá | Thử lại, chọn loại khác | 0 ₫ |
| `TAI_XE_DANG_DEN` | SCR-05 | Xe chạy trên bản đồ, "Đến trong {n} phút", thẻ tài xế, biển số to | Gọi, nhắn (số ẩn), an toàn, huỷ | Huỷ có phí sau 2 phút |
| `TAI_XE_DA_DEN` | SCR-05 | "Tài xế đã đến", đồng hồ chờ miễn phí, mã 4 số ban đêm | Như trên | Phí huỷ |
| `DANG_CHO_KHACH` | SCR-05 | "Phí chờ {x} ₫" tăng theo phút (MSG-17) | Như trên | Phí chờ + phí huỷ |
| `DANG_DI` | SCR-05 | Lộ trình, giờ tới nơi, chia sẻ hành trình nổi bật | Chia sẻ, SOS. Không huỷ được (MSG-35) | Giá chốt |
| `CHO_THANH_TOAN` | SCR-06 | Từng dòng giá, so với giá ước tính kèm lý do | Chờ | Giá cuối |
| `HOAN_THANH` | SCR-06 → 07 | "Đã thanh toán" | Chấm sao, lý do, tip (chỉ ví), bỏ qua | Tip |
| `DA_HUY` | SCR-01 + toast | MSG-28 hoặc MSG-30 | Đặt lại | Phí huỷ |

Lớp phủ chung cho SCR-04 tới SCR-06: banner mất kết nối (MSG-14, MSG-15). App chỉ đổi màn khi máy chủ xác nhận, không tự đoán.

### Tình huống phải có màn hoặc trạng thái riêng

- **Bước 1:** không có quyền vị trí (MSG-01), định vị lệch hơn 50 m (MSG-02), ngoài vùng phục vụ (MSG-03), khoảng cách không hợp lệ (MSG-06), cao điểm lần đầu (MSG-04), giá đổi sau 5 phút (MSG-05), ví không đủ (MSG-24), còn nợ phí huỷ (MSG-33), không có xe (MSG-09).
- **Bước 2:** tìm dưới 60 giây và từ 60 giây trở lên, tìm lại sau khi tài xế huỷ, hết giờ tìm, mất mạng.
- **Bước 3:** vị trí tài xế đứng yên hơn 30 giây (MSG-15), chuyến đêm 22:00–05:00, SOS giữ 2 giây rồi đếm ngược 3 giây, kết thúc cách điểm đến hơn 500 m (MSG-19), trang web cho người thân.
- **Bước 4:** ví lỗi thì chuyển sang tiền mặt (MSG-26), trả thiếu (MSG-29), phí huỷ đổi giữa lúc báo và lúc xác nhận (MSG-27), chấm từ 3 sao trở xuống thì bắt buộc lý do.

## 2. Research: app thật làm thế nào

Lấy từ report `ride-booking` trong kho, gồm 3 flow trên Mobbin:

| Giai đoạn | Grab | Uber | Waymo | Học gì cho DE05 |
| --- | --- | --- | --- | --- |
| Bắt đầu | Vào thẳng ô điểm đến | Qua lưới dịch vụ, thêm 1 bước | Báo "xe tới trong 12 phút" ngay trang đầu | Ô điểm đến + lối tắt ngay SCR-01 để đạt mục tiêu đặt xe trong 30 giây |
| Điểm đón | Gợi ý kèm khoảng cách, cảnh báo đường cấm, ô ghi chú | Ghim sau bước chọn xe, nói rõ xe dừng phía nào của đường | Đường chấm chỉ lối đi bộ tới điểm đón | Điểm đón chuẩn có số liệu + ghi chú (BR-10, BR-12), giảm cuộc gọi vì sai điểm đón |
| Chọn xe | Giá + ETA, chọn nhiều loại một lúc; nút chính bị cắt chữ | Giá + giờ tới nơi, tag "Faster", skeleton khi tải, nút "Choose UberX" | Chỉ một loại xe | Mỗi loại xe hiện giá + "{n} phút"; skeleton khi đang tính giá; nút ghi rõ "Đặt {loại xe}" |
| Tìm tài xế | Thanh tiến trình + upsell | Tiến trình chia đoạn + thẻ nội dung không chặn | Spinner | Luôn nói hệ thống đang làm gì (mục tiêu: tỉ lệ huỷ khi đang tìm ≤ 10%) |
| Tài xế đang tới | Thẻ tài xế, nhưng thêm popup và quảng cáo | "Pickup in 1 min" + phía đường | Biển số, số chỗ, Share | Biển số là chữ to nhất, không chen popup |
| Kết thúc | Không có trong flow | Tip + chấm sao, Submit khoá tới khi chấm, có Skip | Chấm sao không bắt buộc | Giống Uber: khoá Gửi khi thiếu sao, có Bỏ qua |

### Tình huống ngoại lệ

Lấy từ chủ đề `ride-edge-states` (20 màn iOS của Bolt, Lyft, Gojek, inDrive, Freenow, Careem, Grab, Tesla Robotaxi), xem ở `references/index.html#patterns/ride-edge-states/1`. Đây là các tình huống mà 3 flow ở trên không có.

| Tình huống | App làm thế nào | Áp dụng vào DE05 |
| --- | --- | --- |
| Tìm lâu (MSG-10) | Gojek vẽ vòng khu vực tìm trên bản đồ, rồi mời tìm thêm loại xe **cùng giá, cùng điểm đón**, có nút bật tắt. inDrive báo "tài xế phản hồi trong 5 phút" | Vòng tìm lớn dần (BR-14) kèm câu "giá giữ nguyên" |
| Khách huỷ (MSG-27) | Bolt ghi **dòng phí huỷ 3,60€** kèm lý do, có nút "Wait for driver". Tesla nói rõ huỷ lúc này không mất phí. Lyft báo "5+ tài xế trong 1 dặm" và gợi ý sửa điểm đón. inDrive đặt nút chính là "chờ tài xế". Freenow hỏi lý do huỷ | Hộp thoại huỷ ghi số tiền và lý do, nút chính là Giữ chuyến. Có lối sửa điểm đón hoặc gọi tài xế. Danh sách lý do huỷ lấy theo Freenow |
| Chuyến bị huỷ (MSG-13, MSG-28) | Careem hiện thông báo đầu màn "Your ride was cancelled. Book again" | Bị huỷ thì có nút đặt lại 1 chạm, giữ điểm đón và giá |
| Tài xế đang tới | Bolt đặt biển số trong khung nổi bật. Freenow hiện giá dạng khoảng "8–14€" kèm nút (i) | Thẻ tài xế: biển số là chữ to nhất |
| An toàn (UC-08) | inDrive có nút đỏ to **Call 911** tách khỏi các nút khác. Bolt có Safety toolkit 3 việc. Lyft có PIN xác nhận xe. Grab để SOS ở cuối danh sách, ngay cạnh banner quảng cáo (cần tránh) | Nút gọi 113 riêng, to, đứng đầu bảng an toàn; bảng an toàn không có quảng cáo. Mã đêm 4 số làm theo kiểu PIN của Lyft |
| Hoá đơn (SCR-06, SCR-08) | Gojek liệt kê từng phí, có nút Need help và Download bill. Lyft ghi giá chuyến kèm km và phút. Freenow tách Price breakdown thành màn riêng | Component Dòng giá: mỗi phí có tên và số tiền, có nút Báo sự cố |

**Vẫn chưa tìm được trên Mobbin:** màn hết giờ mà không có tài xế (MSG-11) và đồng hồ phí chờ (MSG-17). Hai màn này thiết kế theo SRS.

### Flow đầy đủ sau chuyến và khi có sự cố

Lấy từ 4 chủ đề flow, mỗi chủ đề 3 app, xem đủ từng màn theo thứ tự.

| Flow | App làm thế nào | Áp dụng vào DE05 | Còn thiếu |
| --- | --- | --- | --- |
| Huỷ chuyến (`ride-cancel`) | Bolt ghi **đúng số phí** ngay trong hộp thoại. Lyft nói rõ "huỷ miễn phí" và hỏi lý do **sau khi** đã huỷ, bỏ qua được. inDrive giữ khách qua 3 bảng liên tiếp (cần tránh, dễ thành deceptive pattern) | MSG-27 ghi số tiền hoặc "Miễn phí vì…", có thể kèm đếm ngược 2 phút miễn phí. Nút chính Giữ chuyến, chỉ giữ khách **một lần**. Lý do ngắn, hỏi sau, bỏ qua được. Xong thì toast rồi về màn chính | |
| An toàn, SOS (`ride-safety`) | Chỉ Lyft có bước chống bấm nhầm: chọn cách nhờ giúp rồi **trượt** để gửi. inDrive: liên hệ khẩn cấp có chấm đỏ, màn trống ghi "thêm tối đa 5". Careem: chip Safety cố định, tách riêng "Report safety issue". Lyft và Careem đặt quảng cáo gần nút an toàn (cần tránh) | MSG-20 (giữ 2 giây + đếm ngược 3 giây) chặt hơn Lyft, giữ theo SRS. Bảng an toàn không có quảng cáo. Màn trống liên hệ khẩn cấp theo inDrive | Màn đếm ngược, trang mở link chia sẻ, MSG-23 |
| Lịch sử, báo sự cố (`ride-history`) | inDrive có dòng lịch sử tốt nhất: ngày, A→B, giá, chip "You cancelled", nút Đặt lại / Chuyến về. Careem tách thanh toán theo nguồn, có "Report a problem" ngay từ chuyến. Bolt có danh sách loại sự cố tốt nhưng đẩy FAQ lên trước | Dòng lịch sử theo inDrive. Báo sự cố mở từ chi tiết chuyến, chọn loại trước. Không trộn dịch vụ khác vào danh sách, không để nút đỏ "Xoá khỏi lịch sử" nổi bật | Form báo sự cố, mã ticket (MSG-32), giới hạn 24 giờ / 7 ngày |
| Thanh toán, đánh giá (`ride-payment-rating`) | Freenow đặt tổng tiền + Price breakdown ngay trên màn đánh giá, tip mặc định 0 €, có nút chữ Skip, chấm 4 sao thì hiện chip lý do. Grab cộng tip vào tổng trong hoá đơn nhưng chen quảng cáo giữa form (cần tránh). Gojek ghi nghĩa thang "1 là thất vọng, 5 là tuyệt vời" nhưng chỉ có 1 mức tip | Màn SCR-08 theo Freenow: tổng tiền ở đầu, tip mặc định 0, bỏ qua được. Ghi nghĩa 2 đầu thang sao. Không app nào bắt buộc nhập lý do, DE05 cũng không nên bắt | Thanh toán lỗi, đổi sang tiền mặt, nhánh 1–3 sao |

## 3. Nên làm theo hướng nào, tại sao

Report trong kho chia 3 hướng:

- Grab: "Đặt nhanh, nhiều upsell".
- Uber: "Lên kế hoạch, minh bạch thời gian".
- Waymo: "Xe tự lái, tự phục vụ".

**Chọn: hướng Uber làm nền, ghép thêm 2 điểm mạnh của Grab và Waymo.**

| Quyết định | Tại sao (theo đề) | Tham khảo |
| --- | --- | --- |
| Mỗi màn chỉ hỏi một việc, không popup quảng cáo hay xin quyền giữa flow | Đề bắt phải hiển thị đúng trạng thái khi trạng thái đổi liên tục, popup chen vào sẽ che mất thay đổi. Mục tiêu đặt xe trong 30 giây | Grab chen 2 modal + nhiều banner (cần tránh); Uber dùng thẻ không chặn |
| Mọi con số tiền đi kèm một dòng giải thích bằng chữ | Mục tiêu khiếu nại về giá ≤ 1%, chênh lệch giá ≤ 10%. Có 7 loại tiền: ước tính, cao điểm, phí chờ, phí huỷ, điều chỉnh lộ trình, nợ, tip | Waymo dùng bottom sheet nói lý do lỗi thanh toán |
| Thời gian là thông tin chính: "{n} phút" trên từng loại xe, mm:ss khi tìm, đồng hồ chờ | PRD §1.2: khách chờ mà không biết hệ thống đang làm gì thì huỷ và đặt lại | Uber hiện giờ tới nơi; Waymo đặt thời gian làm trục |
| Điểm đón chuẩn có khoảng cách + ghi chú + chỉ đường đi bộ | Mục tiêu: chuyến phải gọi điện vì sai điểm đón ≤ 10% | Grab gợi ý có số liệu; Waymo vẽ đường chấm đi bộ |
| Một khuôn banner trạng thái cho MSG-10, 13, 14, 15, 17, phân biệt bằng icon + chữ, không chỉ bằng màu | Trạng thái do tài xế đổi, khách cần nhận ra ngay; đáp ứng accessibility | Uber và Waymo dùng chữ mô tả rõ |
| Biển số to nhất trên thẻ tài xế, mã đêm đặt cạnh biển số | Mục tiêu lên nhầm xe ≈ 0 | Waymo đặt biển số nổi bật |
| Nút SOS cố định, tách khỏi nút chia sẻ, giữ 2 giây để gọi | Tránh bấm nhầm, nhưng vẫn mở được trong 1 giây | inDrive có nút Call 911 riêng (nên học); Grab để SOS lẫn trong danh sách, cạnh quảng cáo (cần tránh) |
| Hộp thoại huỷ ghi số tiền, nút chính là Giữ chuyến, có lối sửa điểm đón | Khách huỷ khi đang tìm phải ≤ 10%. Khách bực khi bị trừ phí huỷ mà không rõ lý do (PRD §1.2) | Bolt ghi rõ phí; Lyft và inDrive gợi ý cách khác thay vì huỷ |

**Không chọn:**

- **Hướng Grab (upsell, tìm nhiều loại xe cùng lúc):** SRS chỉ cho đặt một loại xe. Popup chen giữa flow đi ngược bài toán "luôn thấy đúng trạng thái".
- **Hướng Waymo (chip khung giờ, xe tự lái):** đặt xe hẹn giờ nằm ngoài phạm vi đề, và đề có tài xế thật. Chỉ lấy ý chỉ đường đi bộ tới điểm đón.

## 4. Component list dự định build

Cột "Kho": **có** là đã có tham khảo trong `references/components/`, **chưa** là cần research thêm.

### Component chung

| # | Component | Dùng ở | Biến thể, trạng thái cần có | Kho |
| --- | --- | --- | --- | --- |
| 1 | Button | Mọi màn | Primary, secondary, text; disabled, loading ("Đặt {loại xe}") | có |
| 2 | Text input / Search field | SCR-02 | Focus sẵn, gợi ý từ 2 ký tự, xoá nhanh, lỗi inline (MSG-03, 06) | có |
| 3 | Chip | SCR-01 lối tắt, SCR-07 lý do và lời khen, tip | Chọn một, chọn nhiều, selected | có |
| 4 | Popover / Tooltip | Nhãn điểm đón SCR-01, giải thích cao điểm | "Đang xác định…" | có |
| 5 | Banner / Alert | MSG-01, 02, 10, 13, 14, 15, 17, 19 | Info, warning, error, offline; có hoặc không có nút | có |
| 6 | Toast | MSG-08, 18, 21, 22, 25, 28, 31, 32 | Thành công, lỗi | có |
| 7 | Dialog / Modal | MSG-04, 05, 07, 20, 26, 27, 29, 33 | 1 hoặc 2 nút, nút phá huỷ ("Xác nhận huỷ") | có |
| 8 | Bottom sheet | SCR-03, SCR-05 thẻ chuyến, bảng an toàn | Thu gọn, mở rộng | có |
| 9 | Skeleton | Ô giá SCR-03 (`DANG_TINH_GIA`), danh sách | Dòng, thẻ | có |
| 10 | List item | Gợi ý địa chỉ, đã lưu, lịch sử | Có icon, khoảng cách, ngôi sao lưu | có |
| 11 | Radio group (dạng thẻ) | Danh sách loại xe SCR-03 | Khả dụng, cao điểm, không khả dụng, đang tính giá | có |
| 12 | Rating (sao) | SCR-07 | 1–5, bắt buộc | có |
| 13 | Avatar | Thẻ tài xế, header SCR-07 | Ảnh, chữ cái đầu | có |

### Component riêng cho đặt xe

| # | Component | Dùng ở | Biến thể, trạng thái cần có |
| --- | --- | --- | --- |
| 14 | Map + ghim điểm đón | SCR-01, 02 | Ghim cố định giữa màn, đang kéo, độ chính xác thấp |
| 15 | Điểm đón chuẩn (chip trên bản đồ) | SCR-01 | Tối đa 3, đang chọn tô đậm |
| 16 | Marker xe | SCR-01 xe gần bạn, SCR-05 | Xe máy, ô tô; di chuyển nội suy, mất tín hiệu |
| 17 | Thẻ lộ trình | SCR-03 | "{km} km · {phút} phút" |
| 18 | Vòng khu vực tìm | SCR-04 | 2 → 5 km lớn dần theo 30 giây |
| 19 | Thẻ tóm tắt chuyến | SCR-04, 05 | Loại xe, điểm đón, điểm đến, giá chốt |
| 20 | Thẻ tài xế | SCR-05, 07, lịch sử | Ảnh, tên, sao, hãng, màu, **biển số to nhất** |
| 21 | Badge mã xác nhận | SCR-05 | 4 số, chỉ chuyến đêm, ở `TAI_XE_DA_DEN` và `DANG_CHO_KHACH` |
| 22 | Đồng hồ chờ / phí chờ | SCR-05 | Miễn phí còn mm:ss, rồi "Phí chờ {x} ₫" |
| 23 | Thanh trạng thái chuyến | SCR-05 | 4 trạng thái chuyến × có mạng hoặc mất mạng |
| 24 | Nút liên hệ | SCR-05 | Gọi, nhắn (số ẩn), badge tin chưa đọc |
| 25 | Nút an toàn (FAB) + bảng an toàn | SCR-05 | Gọi 113 giữ 2 giây, đếm ngược 3 giây, gửi liên hệ khẩn cấp, báo đội an toàn |
| 26 | Dòng giá | SCR-03, 06, MSG-27, 30, 33, chi tiết lịch sử | Nhãn, số tiền, dòng giải thích; cộng, trừ, tổng |
| 27 | Chọn tip | SCR-07 | 5.000 / 10.000 / 20.000 ₫ / tự nhập ≤ 100.000 ₫; chỉ khi trả bằng ví |
| 28 | Dòng lịch sử chuyến | SCR-08 | Hoàn thành, đã huỷ, không tìm được; còn hạn đánh giá hoặc báo sự cố |

**Thứ tự build:** 26 Dòng giá, 5 Banner và 23 Thanh trạng thái trước, vì dùng ở nhiều màn nhất. Sau đó 20 Thẻ tài xế và 22 Đồng hồ chờ để ráp SCR-05.

### Rút ra từ research 9 component chung

Chi tiết và nguồn nằm trong report của từng component trong kho (`references/index.html#components/<tên>/1`).

| Component | Áp dụng vào DE05 |
| --- | --- |
| Alert / Banner | Mức độ (info, success, warning, error) phải có **icon và chữ**, không chỉ màu. Cảnh báo và lỗi phải kèm hành động để đi tiếp. Banner trạng thái chuyến (MSG-13, 14, 15, 17) để hiện lâu, không tự tắt. Không báo lỗi bằng toast vì khách dễ lỡ |
| Modal / Dialog | Không hỏi chung chung "Bạn chắc chứ?". MSG-27 phải nói rõ hậu quả và số tiền, nút là động từ cụ thể ("Xác nhận huỷ", "Giữ chuyến"). Hộp cảnh báo không đóng khi chạm ra nền. Không mở modal chồng lên modal. Đang gửi thì khoá nút chính, lỗi thì giữ modal mở |
| Bottom sheet | SCR-03 và SCR-05 dùng sheet **không chặn** (bản đồ vẫn dùng được), có các nấc cao: thu gọn, nửa màn, mở hết. Mỗi lúc chỉ một sheet: bảng an toàn không mở thêm sheet khác. Luôn có nút đóng rõ ràng, không chỉ dựa vào thanh kéo |
| Toast | Chỉ dùng để xác nhận việc đã xong, không gấp: MSG-21, 22, 25, 28, 31, 32. Mỗi lần một toast, tối đa một hành động. Toast có hành động thì để đến khi khách tự đóng. Kết quả đã thấy rõ trên màn thì không cần toast |
| Skeleton | Ô giá ở SCR-03 (`DANG_TINH_GIA`) dùng skeleton đúng hình dòng loại xe, vì chờ từ 1 đến 10 giây. Không dùng chung với spinner ở cùng một chỗ. Skeleton không nhận focus; báo cho trình đọc màn hình là đang tải |
| List | Dòng có 3 phần: đầu dòng là icon loại địa điểm, giữa là tên và địa chỉ, cuối dòng là khoảng cách (chỉ để xem) và ngôi sao lưu (nút riêng, có nhãn cho trình đọc màn hình). Cả dòng bấm được. Từ quan trọng đặt lên đầu vì người dùng chỉ đọc khoảng 2 chữ đầu |
| Radio group (dạng thẻ) | Danh sách loại xe SCR-03 là **radio card**: cả thẻ là vùng chạm, có giá, "{n} phút" và nhãn cao điểm. Các nguồn không thống nhất có nên chọn sẵn hay không; **không chọn sẵn loại xe đắt nhất**. Báo lỗi đặt ở cả nhóm, không đặt ở từng lựa chọn |
| Rating | SCR-07 là thang có chữ: chọn số sao thì hiện chữ cho mức đó (giống Lyft, Freenow, Gojek). Bản nhập điểm hoạt động như radio group cho bàn phím và trình đọc màn hình. Ở thẻ tài xế, điểm chỉ để xem nên dùng bản tĩnh kèm số |
| Avatar | Ảnh tài xế hình tròn, kích thước lấy theo một thang cố định. Không có ảnh thì hiện chữ cái đầu. Tên đã hiện ngay cạnh thì để alt rỗng. Dấu xác minh hay hạng tài xế là lớp riêng đặt trên ảnh |

## 5. Còn thiếu, cần làm tiếp

- **Đã research ngoại lệ** (`ride-edge-states`, 20 màn). Còn thiếu màn hết giờ mà không có tài xế và đồng hồ phí chờ: có thể thử tìm trên Android hoặc web.
- **Đã research 4 flow sau chuyến và sự cố** (huỷ, an toàn, lịch sử, thanh toán và đánh giá). Còn thiếu các màn ghi ở cột "Còn thiếu" phần 2: thiết kế theo SRS.
- **Đã research đủ 13 component chung.** 15 component riêng cho đặt xe không có trên component.gallery; tham khảo ảnh trong `ride-booking` và `ride-edge-states`.
- **Hỏi lại người ra đề, hoặc ghi giả định trong bài nộp:**
  - Tip khi chấm đúng 3 sao: BR-38 cho phép, UC-11 thì không.
  - "Tài xế đã đến" do máy tự nhận ở khoảng cách ≤ 100 m, hay tài xế bấm? Câu trả lời quyết định lúc đồng hồ phí chờ bắt đầu chạy.
  - Bảng an toàn hiện tới `CHO_THANH_TOAN` (BR-30) hay chỉ tới `DANG_DI` (UC-08)?
  - Nút [Nạp ví] ở MSG-24 dẫn đi đâu, khi nạp ví nằm ngoài phạm vi đề?
  - Chưa có danh sách lý do huỷ cho khách (MSG-27).
