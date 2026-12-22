# DE05 · Đặt xe chở khách: report flow và component list

Nguồn: PRD và SRS của đề DE05 (đọc toàn bộ), cùng 8 report "Đánh giá flow" trong kho:

- `patterns/ride-booking`: 3 flow đặt xe đầy đủ của Grab, Uber, Waymo.
- `patterns/ride-edge-states`: 25 màn ngoại lệ (tìm lâu, huỷ, bị huỷ, chờ và phí chờ, an toàn, hoá đơn) của 9 app.
- `patterns/ride-cancel`: 3 flow huỷ chuyến của Bolt, Lyft, inDrive.
- `patterns/ride-safety`: 3 flow an toàn và SOS của Lyft, inDrive, Careem, cùng 2 màn lẻ: SOS của inDrive, đếm ngược của Runbuds (app chạy bộ).
- `patterns/ride-history`: 3 flow lịch sử chuyến và báo sự cố của inDrive, Careem, Bolt, cùng 6 màn lẻ: form báo sự cố (Waymo, Lime, 7-Eleven), màn đã gửi có mã (Turo), lịch sử trống (Freenow, Lyft).
- `patterns/ride-chat`: 5 màn nhắn tin với tài xế của Bolt, inDrive, Uber, Gojek, Grab.
- `patterns/ride-share-trip`: 3 trang web theo dõi đơn của Uber Eats, DoorDash, sweetgreen (giao đồ ăn, chưa có app đặt xe).
- `patterns/ride-payment-rating`: 3 flow thanh toán và đánh giá của Grab, Gojek, Freenow, cùng 3 màn lẻ về thanh toán lỗi: Zomato (giao đồ ăn), GoPay (ví), Lyft.

## Tóm tắt

- Độ khó của đề không nằm ở 8 màn hình mà ở 3 việc: **trạng thái do tài xế điều khiển**, **dữ liệu thời gian thực khi mạng chập chờn**, **tiền phải giải thích được**.
- Hướng đề xuất: **"Minh bạch trạng thái và tiền, không chặn flow"**. Học Uber ở cách báo thời gian và thẻ không chặn, học Grab ở gợi ý điểm đón có số liệu, học Waymo ở chỉ đường đi bộ tới điểm đón. Không đi theo hướng nhiều upsell và popup của Grab.
- SCR-05 Theo dõi chuyến là màn rủi ro nhất: 1 màn, 4 trạng thái chuyến × có mạng hoặc mất mạng × ngày hoặc đêm. Nên thiết kế màn này trước.
- Cần build 40 component: 13 component chung, 18 component riêng cho đặt xe, 9 component hỗ trợ và ngoại lệ. Kho đã có đủ 13 component chung.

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

### 9 flow: bước chính và cách xử lý khi có sự cố

| Flow | Các bước chính | Khi có sự cố | Nhánh phải có màn hoặc trạng thái | Kho đã có |
| --- | --- | --- | --- | --- |
| Đặt chuyến (UC-01, 02) | Điểm đón → điểm đến → loại xe → cách trả tiền → Đặt | Không có quyền vị trí: tự nhập điểm đón. Giá đổi: hỏi lại với giá mới. | Từ chối vị trí, ngoài vùng, giá đổi, còn nợ phí; lưu địa điểm | 3 flow đủ bước: Grab, Uber, Waymo |
| Tìm tài xế (UC-03, 04) | Tìm từ 2 tới 5 km, tối đa 3 phút → có tài xế | Không có xe: không mất phí, gợi ý loại khác. Tài xế huỷ: tự tìm lại, giữ giá. | Hết 3 phút không có xe; tìm lại tối đa 2 lần, giữ giá, xoá phí chờ | Đang tìm, tìm lâu, bị huỷ rồi đặt lại; Grab mời thêm loại xe kèm giá. Màn hết 3 phút: chưa tìm được, thiết kế theo SRS |
| Chờ và lên xe (UC-05) | Đang đến → đã đến → đọc mã nếu đi đêm → lên xe | Hết giờ chờ miễn phí: hiện phí chờ. Mất vị trí xe: giữ vị trí cuối, có banner. | Đồng hồ chờ miễn phí chuyển sang tính phí; vị trí xe đứng yên quá 30 giây | Xe sắp tới, biển số, mã PIN; inDrive đếm ngược khi tài xế chờ, Lyft giải thích luật phí chờ, Grab thông báo nhắc phí chờ |
| Gọi, nhắn tài xế (UC-07) | Gọi qua số trung gian, hoặc nhắn tin có tin mẫu | Gọi hoặc gửi lỗi: cho thử lại, không hiện số thật của tài xế. | Tin mẫu, gửi lỗi, ẩn nút sau 30 phút, không lộ số thật | 5 màn nhắn tin: Bolt, inDrive, Uber, Gojek, Grab, đều có tin mẫu. Gửi lỗi, ẩn sau 30 phút: chưa thấy |
| An toàn, chia sẻ (UC-08) | Mở bảng an toàn → chia sẻ, gọi 113 hoặc báo đội an toàn | Bấm nhầm 113: có 3 giây để huỷ. Gửi SMS lỗi: vẫn gọi được 113. | Đếm ngược 3 giây và nút huỷ; đã gửi; gửi lỗi vẫn gọi được 113 | Bảng an toàn: Lyft, inDrive, Careem; màn SOS có biển số (inDrive); đếm ngược có nút huỷ (Runbuds, app chạy bộ). Màn đã gửi: chưa tìm được |
| Kết thúc, trả tiền (UC-06, 09) | Tới nơi → xem từng dòng giá → trả ví hoặc tiền mặt | Ví lỗi: đổi sang tiền mặt. Dừng xa điểm đến: nêu lý do, cho báo sự cố. | Ví lỗi đổi sang tiền mặt, trả thiếu, kết thúc xa điểm đến hơn 500 m | Hoá đơn; Waymo báo lỗi thẻ lúc đặt xe; thanh toán lỗi của Zomato (giao đồ ăn) và GoPay (ví). Đổi sang tiền mặt: chưa tìm được |
| Huỷ chuyến (UC-10) | Bấm Huỷ → xem phí, chọn lý do → xác nhận | Phí đổi lúc xác nhận: hỏi lại. Khách không ra: chịu phí huỷ và phí chờ. | Phí đổi lúc xác nhận thì hỏi lại; khách không ra thì chịu phí | 3 flow: Bolt, Lyft, inDrive |
| Đánh giá, tip (UC-11) | Chấm sao → lý do hoặc lời khen → tip → gửi | Từ 3 sao trở xuống: phải chọn lý do. Gửi lỗi: giữ nội dung đã nhập. | Từ 3 sao trở xuống bắt buộc lý do; gửi lỗi giữ nội dung; tip lỗi | 3 flow và Careem 4 sao hỏi điều cần cải thiện. Nhánh ≤ 3 sao: chưa tìm được, thiết kế theo SRS |
| Lịch sử, sự cố (UC-12) | Chọn chuyến → đặt lại, đánh giá hoặc báo sự cố | Quá 7 ngày: thay nút báo sự cố bằng hotline. Gửi lỗi: giữ nội dung. | Gửi form, nhận mã yêu cầu, gửi lỗi, quá 7 ngày | 3 flow; form báo sự cố (Waymo, Lime, 7-Eleven), màn đã gửi có mã (Turo), lịch sử trống (Freenow, Lyft). Quá 7 ngày: chưa thấy |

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

Lấy từ chủ đề `ride-edge-states` (25 màn iOS của Bolt, Lyft, Gojek, inDrive, Freenow, Careem, Grab, Tesla Robotaxi, Uber), xem ở `references/index.html#patterns/ride-edge-states/1`. Đây là các tình huống mà 3 flow ở trên không có.

| Tình huống | App làm thế nào | Áp dụng vào DE05 |
| --- | --- | --- |
| Tìm lâu (MSG-10) | Gojek vẽ vòng khu vực tìm trên bản đồ, rồi mời tìm thêm loại xe **cùng giá, cùng điểm đón**, có nút bật tắt. inDrive báo "tài xế phản hồi trong 5 phút" | Vòng tìm lớn dần (BR-14) kèm câu "giá giữ nguyên" |
| Khách huỷ (MSG-27) | Bolt ghi **dòng phí huỷ 3,60€** kèm lý do, có nút "Wait for driver". Tesla nói rõ huỷ lúc này không mất phí. Lyft báo "5+ tài xế trong 1 dặm" và gợi ý sửa điểm đón. inDrive đặt nút chính là "chờ tài xế". Freenow hỏi lý do huỷ | Hộp thoại huỷ ghi số tiền và lý do, nút chính là Giữ chuyến. Có lối sửa điểm đón hoặc gọi tài xế. Danh sách lý do huỷ lấy theo Freenow |
| Chuyến bị huỷ (MSG-13, MSG-28) | Careem hiện thông báo đầu màn "Your ride was cancelled. Book again" | Bị huỷ thì có nút đặt lại 1 chạm, giữ điểm đón và giá |
| Tài xế đang tới | Bolt đặt biển số trong khung nổi bật. Freenow hiện giá dạng khoảng "8–14€" kèm nút (i) | Thẻ tài xế: biển số là chữ to nhất |
| An toàn (UC-08) | inDrive có nút đỏ to **Call 911** tách khỏi các nút khác. Bolt có Safety toolkit 3 việc. Lyft có PIN xác nhận xe. Grab để SOS ở cuối danh sách, ngay cạnh banner quảng cáo (cần tránh) | Nút gọi 113 riêng, to, đứng đầu bảng an toàn; bảng an toàn không có quảng cáo. Mã đêm 4 số làm theo kiểu PIN của Lyft |
| Hoá đơn (SCR-06, SCR-08) | Gojek liệt kê từng phí, có nút Need help và Download bill. Lyft ghi giá chuyến kèm km và phút. Freenow tách Price breakdown thành màn riêng | Component Dòng giá: mỗi phí có tên và số tiền, có nút Báo sự cố |

**Đã tìm thêm (22/12):** đồng hồ chờ của inDrive (đếm ngược 4:50), trang luật phí chờ của Lyft, thông báo nhắc phí chờ của Grab. **Vẫn chưa tìm được:** màn hết giờ mà không có tài xế (MSG-11), chỉ có màn gần giống là Grab mời thêm loại xe và Uber thuê xe báo hết xe. Màn đồng hồ đổi từ miễn phí sang tính phí cũng chưa thấy. Hai chỗ này thiết kế theo SRS.

### Flow đầy đủ sau chuyến và khi có sự cố

Lấy từ 4 chủ đề flow, mỗi chủ đề 3 app, xem đủ từng màn theo thứ tự.

| Flow | App làm thế nào | Áp dụng vào DE05 | Còn thiếu |
| --- | --- | --- | --- |
| Huỷ chuyến (`ride-cancel`) | Bolt ghi **đúng số phí** ngay trong hộp thoại. Lyft nói rõ "huỷ miễn phí" và hỏi lý do **sau khi** đã huỷ, bỏ qua được. inDrive giữ khách qua 3 bảng liên tiếp (cần tránh, dễ thành deceptive pattern) | MSG-27 ghi số tiền hoặc "Miễn phí vì…", có thể kèm đếm ngược 2 phút miễn phí. Nút chính Giữ chuyến, chỉ giữ khách **một lần**. Danh sách lý do ngắn, chọn ngay trong hộp thoại rồi mới bấm Xác nhận huỷ (UC-10). Huỷ khi đang tìm tài xế thì không hỏi lý do (BR-18). Xong thì toast rồi về màn chính | |
| An toàn, SOS (`ride-safety`) | Chỉ Lyft có bước chống bấm nhầm: chọn cách nhờ giúp rồi **trượt** để gửi. inDrive: liên hệ khẩn cấp có chấm đỏ, màn trống ghi "thêm tối đa 5". Careem: chip Safety cố định, tách riêng "Report safety issue". Lyft và Careem đặt quảng cáo gần nút an toàn (cần tránh) | MSG-20 (giữ 2 giây + đếm ngược 3 giây) chặt hơn Lyft, giữ theo SRS. Bảng an toàn không có quảng cáo. Màn trống liên hệ khẩn cấp theo inDrive, nhưng tối đa 3 người theo SRS, không phải 5 | Màn đã gửi, trang mở link chia sẻ, MSG-23. Đếm ngược đã có mẫu: Runbuds (app chạy bộ) |
| Lịch sử, báo sự cố (`ride-history`) | inDrive có dòng lịch sử tốt nhất: ngày, A→B, giá, chip "You cancelled", nút Đặt lại / Chuyến về. Careem tách thanh toán theo nguồn, có "Report a problem" ngay từ chuyến. Bolt có danh sách loại sự cố tốt nhưng đẩy FAQ lên trước | Dòng lịch sử theo inDrive. Báo sự cố mở từ chi tiết chuyến, chọn loại trước. Không trộn dịch vụ khác vào danh sách, không để nút đỏ "Xoá khỏi lịch sử" nổi bật | Giới hạn 24 giờ / 7 ngày. Form báo sự cố và mã yêu cầu đã có mẫu: Waymo, Turo |
| Thanh toán, đánh giá (`ride-payment-rating`) | Freenow đặt tổng tiền + Price breakdown ngay trên màn đánh giá, tip mặc định 0 €, có nút chữ Skip, chấm 4 sao thì hiện chip lý do. Grab cộng tip vào tổng trong hoá đơn nhưng chen quảng cáo giữa form (cần tránh). Gojek ghi nghĩa thang "1 là thất vọng, 5 là tuyệt vời" nhưng chỉ có 1 mức tip | Màn SCR-07 theo Freenow: tổng tiền ở đầu, tip mặc định 0, bỏ qua được. Ghi nghĩa 2 đầu thang sao. Không app nào trong kho bắt buộc nhập lý do, nhưng SRS bắt buộc ít nhất 1 lý do khi chấm từ 3 sao trở xuống (BR-39), nên DE05 làm theo SRS | Đổi sang tiền mặt sau khi ví lỗi; nhánh 1–3 sao. Màn ví lỗi đã có mẫu: Zomato và GoPay nói rõ tiền đã trừ hay chưa, Lyft tự thử phương thức dự phòng, Waymo trong `ride-booking` báo lỗi lúc đặt xe |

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

| # | Component | Dùng ở | Trạng thái cần có | Thông báo | Kho |
| --- | --- | --- | --- | --- | --- |
| 1 | Button | Mọi màn | Chính, phụ, dạng chữ; khoá, đang tải |  | có |
| 2 | Ô nhập, ô tìm | SCR-02, 03, 07 | Focus, có gợi ý, xoá nhanh, lỗi tại chỗ, đếm ký tự | MSG-03, 06 | có |
| 3 | Chip | SCR-01, 07 | Chọn một, chọn nhiều, đang chọn |  | có |
| 4 | Tooltip | SCR-01, 03 | Tên điểm đón, “Đang xác định…”, giải thích cao điểm |  | có |
| 5 | Banner | SCR-01, 04, 05, 06 | Thông tin, cảnh báo, lỗi, mất mạng; có hoặc không có nút | MSG-01, 02, 10, 13, 14, 15, 17, 19, 35 | có |
| 6 | Toast | Mọi màn | Thành công, lỗi mạng | MSG-08, 18, 21, 22, 25, 28, 31, 32 | có |
| 7 | Dialog | SCR-03, 05, 06 | 1 nút, 2 nút, có danh sách lý do, có số tiền | MSG-04, 05, 07, 20, 26, 27, 29, 33 | có |
| 8 | Bottom sheet | SCR-03, 05 | Thu gọn, mở rộng; không chặn bản đồ |  | có |
| 9 | Skeleton | SCR-03, 08 | Dòng loại xe, dòng lịch sử |  | có |
| 10 | Dòng danh sách | SCR-02 | Đã lưu, gần đây, gợi ý; gắn sao |  | có |
| 11 | Thẻ chọn loại xe | SCR-03 | Có xe, đang chọn, cao điểm, hết xe, đang tính giá, lỗi giá | MSG-09 | có |
| 12 | Chấm sao | SCR-07 | 1 tới 5 sao, có chữ cho từng mức |  | có |
| 13 | Avatar | SCR-05, 07 | Ảnh, chữ cái đầu |  | có |

### Component riêng cho đặt xe

| # | Component | Dùng ở | Trạng thái cần có | Thông báo | Kho |
| --- | --- | --- | --- | --- | --- |
| 14 | Bản đồ và ghim | SCR-01, 02 | Đứng yên, đang kéo, định vị kém |  | `ride-booking` |
| 15 | Điểm đón chuẩn | SCR-01 | Tối đa 3, điểm đang chọn tô đậm |  | `ride-booking` (Grab) |
| 16 | Biểu tượng xe | SCR-01, 05 | Xe máy, ô tô; đang chạy, mất tín hiệu |  | `ride-booking` |
| 17 | Lộ trình | SCR-03, 05, 08 | Đường đi kèm km và phút |  | `ride-booking` |
| 18 | Cách trả tiền | SCR-03 | Tiền mặt, ví đủ tiền, ví thiếu tiền | MSG-24 | một phần: `ride-booking` (Grab) |
| 19 | Vòng khu vực tìm | SCR-04 | Từ 2 tới 5 km, lớn dần |  | `ride-edge-states` (Gojek) |
| 20 | Tóm tắt chuyến | SCR-04 | Loại xe, hai điểm, giá chốt, “Giá giữ nguyên” |  | `ride-edge-states` (inDrive) |
| 21 | Thanh trạng thái chuyến | SCR-05 | Đang đến, đã đến, tính phí chờ, đang đi; mất mạng | MSG-14, 15, 17 | `ride-booking` (Uber) |
| 22 | Thẻ tài xế | SCR-05, 07, 08 | Biển số to nhất; bản đầy đủ, bản gọn |  | `ride-edge-states` (Bolt, Freenow) |
| 23 | Mã xác nhận | SCR-05 | 4 số, chỉ chuyến đêm |  | một phần: `ride-edge-states` (Lyft, PIN) |
| 24 | Đồng hồ chờ | SCR-05 | Miễn phí, tính phí, đã tới mức tối đa | MSG-17 | một phần: `ride-edge-states` (inDrive, Lyft) |
| 25 | Nút Gọi, Nhắn | SCR-05 | Thường, có tin mới, lỗi, ẩn khi quá hạn |  | `ride-booking` (Grab) |
| 26 | Tin nhắn, tin mẫu | Mở từ SCR-05 | Đã gửi, lỗi, tin của tài xế |  | `ride-chat` |
| 27 | Nút, bảng an toàn | SCR-05 | Giữ 2 giây, đếm ngược 3 giây, chưa có liên hệ, đã gửi | MSG-20, 21, 22 | `ride-safety` (thêm đếm ngược Runbuds, màn SOS inDrive) |
| 28 | Dòng giá | SCR-06, 08 | Thường, có giải thích, tổng |  | `ride-edge-states` (Gojek, Lyft) |
| 29 | Chọn tip | SCR-07 | 3 mức, tự nhập, lỗi trừ ví; chỉ khi dùng ví |  | `ride-payment-rating` |
| 30 | Dòng lịch sử chuyến | SCR-08 | Hoàn thành, đã huỷ, không tìm được |  | `ride-history` (inDrive) |
| 31 | Thêm ảnh sự cố | Mở từ SCR-08 | Trống, đã có ảnh, đủ 3 ảnh, lỗi |  | một phần: `ride-history` (Waymo, 7-Eleven) |

### Component hỗ trợ và ngoại lệ

Số 33 và 40 là đề xuất thêm, SRS không ghi. Các số còn lại có trong SRS.

| # | Component | Dùng ở | Trạng thái cần có | Vai trò trong flow | Thông báo | Kho |
| --- | --- | --- | --- | --- | --- | --- |
| 32 | Nút vị trí của tôi | SCR-01 | Thường, đang định vị, chưa cấp quyền | Đưa bản đồ về đúng chỗ khách đang đứng |  | chưa |
| 33 | Thanh đầu màn | SCR-02 tới 08 | Quay lại, tiêu đề, lối vào Hồ sơ | Khách luôn biết đang ở đâu và quay lại được |  | chưa |
| 34 | Khối không tìm được xe | SCR-04 | Có loại xe khác kèm giá, không còn xe nào, đang thử lại | Báo không mất phí, cho đặt loại xe khác ngay | MSG-11 | một phần: `ride-edge-states` (Grab, Uber) |
| 35 | Nút chia sẻ hành trình | SCR-05 | Thường, nổi bật khi đang đi, đang tạo link, lỗi | Gửi link cho người thân theo dõi chuyến |  | `ride-safety` (Lyft, inDrive) |
| 36 | Thông báo đẩy | Ngoài app | Có xe, đã đến, phí chờ, bị huỷ, nhắc đánh giá | Báo trạng thái mới khi khách không mở app | MSG-12, 13, 16, 17, 18, 30, 34 | một phần: `ride-edge-states` (Grab nhắc phí chờ, Lyft Live Activity) |
| 37 | Trang xem hành trình | Web cho người thân | Đang đi, đã hết hạn | Xem vị trí xe, biển số, giờ tới mà không cần cài app | MSG-23 | một phần: `ride-share-trip` (web giao đồ ăn) |
| 38 | Liên hệ khẩn cấp | Hồ sơ, bảng an toàn | Trống, thêm, sửa, đủ 3 người | Nhận vị trí và hành trình khi khách cần giúp | MSG-21 | `ride-safety` (inDrive) |
| 39 | Form báo sự cố | Mở từ SCR-08 | 5 loại sự cố, mô tả, đang gửi, lỗi, quá 7 ngày hiện hotline | Khiếu nại giá, quên đồ, an toàn; nhận mã yêu cầu | MSG-32 | `ride-history` (Waymo form, Bolt danh sách loại, Turo mã sự cố) |
| 40 | Trạng thái trống | SCR-02, 08 | Chưa có địa điểm lưu, chưa có chuyến | Giải thích và gợi ý việc nên làm đầu tiên |  | `ride-history` (Freenow, Lyft), `ride-safety` (inDrive) |

**Thứ tự build:** 28 Dòng giá, 5 Banner và 21 Thanh trạng thái chuyến trước, vì dùng ở nhiều màn nhất. Sau đó 22 Thẻ tài xế và 24 Đồng hồ chờ để ráp SCR-05.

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

- **Đã research ngoại lệ** (`ride-edge-states`, 25 màn). Còn thiếu màn hết giờ mà không có tài xế và lúc đồng hồ chờ chuyển sang tính phí: thiết kế theo SRS.
- **Phần B, 4 màn ưu tiên cao (22/12):** có mẫu cho đồng hồ chờ, ví lỗi, đếm ngược SOS. Chưa có: hết giờ không có xe, đổi sang tiền mặt, màn đã gửi SOS.
- **Phần B, 6 màn còn lại (22/12):** có mẫu cho nhắn tin, form báo sự cố và màn đã gửi, lịch sử trống, Live Activity; trang xem hành trình chỉ có bản giao đồ ăn. Chưa có: nhánh ≤ 3 sao, trang link đã hết hạn (MSG-23).
- **Đã research 4 flow sau chuyến và sự cố** (huỷ, an toàn, lịch sử, thanh toán và đánh giá). Còn thiếu các màn ghi ở cột "Còn thiếu" phần 2: thiết kế theo SRS.
- **Đã research đủ 13 component chung.** 18 component riêng và 9 component hỗ trợ: xem cột Kho ở phần 4, chỗ ghi "chưa" thì thiết kế theo SRS.
- **Hỏi lại người ra đề, hoặc ghi giả định trong bài nộp:**
  - Mấy sao thì hiện tip? PRD ghi 5 sao, UC-11 ghi trên 3 sao, BR-38 không ghi mức sao.
  - "Tài xế đã đến" do máy tự nhận ở khoảng cách ≤ 100 m, hay tài xế bấm? Câu trả lời quyết định lúc đồng hồ phí chờ bắt đầu chạy.
  - Bảng an toàn hiện tới `CHO_THANH_TOAN` (BR-30) hay chỉ tới `DANG_DI` (UC-08)?
  - Nút [Nạp ví] ở MSG-24 dẫn đi đâu, khi nạp ví nằm ngoài phạm vi đề?
  - Chưa có danh sách lý do huỷ cho khách (MSG-27).
  - Mất mạng ở SCR-05 thì báo câu gì? SRS chỉ ghi giữ màn cuối.
  - Vào Hồ sơ từ đâu? Lịch sử chuyến và liên hệ khẩn cấp nằm trong Hồ sơ, nhưng SCR-01 không có lối vào.
- **Giả định đang dùng trong Output** (đổi khi người ra đề trả lời khác):
  - Tip: hiện khi chấm trên 3 sao và trả bằng ví.
  - Mất mạng: giữ màn cuối, hiện banner đang kết nối lại.
  - Nạp ví: mở app ví đã liên kết, không làm màn nạp tiền.
  - Lý do huỷ: chờ lâu, đổi kế hoạch, sai điểm đón, lý do khác.
  - Nút an toàn: hiện từ lúc có tài xế tới lúc trả tiền.
  - Vào Hồ sơ: từ góc trên của trang chủ bản đồ SCR-01.
