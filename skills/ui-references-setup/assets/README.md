# UI references

Kho tham khảo UI gom từ nhiều nguồn. **Một link duy nhất:** mở `index.html` (bấm đúp là chạy, không cần server).

## Cấu trúc

```
references/
  conventions.js             QUY ƯỚC CHUNG (nguồn duy nhất). refs.py và index.html đều đọc file này.
  index.html                 khung trang: menu trái, badge theo tên, ô tìm, phân trang. Không chứa dữ liệu, không chứa quy ước.
  manifest.js                danh sách chủ đề + số mục. Tự sinh, không sửa tay.
  source-index.json          danh mục bài NN/g + luật Laws of UX (chỉ tên + url, ngày tải). Tra bằng find-source. Tải lại khoảng 1 tháng 1 lần.
  components/<slug>/data.js  phần tử UI (button, text-input…)
  patterns/<slug>/data.js    màn hình và luồng theo việc người dùng làm (login…)
  patterns/<slug>/img/       ảnh tải về của chủ đề đó (Mobbin)
tools/
  cache/                     trang component.gallery đã tải (find, crawl), dùng lại 30 ngày. Không commit.
  refs.py                    1 lệnh cho mọi bước: crawl, add, report, check, find-source, sync, index, self-test
```

Mỗi chủ đề là 1 thư mục tự chứa đủ dữ liệu và ảnh của nó. `index.html` chỉ nạp `data.js` của chủ đề đang mở.

## Thanh bên

Nút đóng ở góc phải tiêu đề thanh bên trái; đóng rồi thì có nút mở ở góc trên bên trái. Trình duyệt nhớ trạng thái đóng/mở (`localStorage`).

## Badge

Mỗi chủ đề hiện 1 hàng badge theo **tên** của mục (`name`), kèm số lượng, xếp theo số lượng giảm dần. Các cách viết khác nhau của cùng một tên được gộp: bỏ các ký tự trong `name_merge_ignore` (hiện là khoảng trắng, `_`, `-`, `:`) và không phân biệt hoa thường, nên `IconButton`, `Icon button`, `Icon Button` là 1 badge. Badge hiển thị cách viết phổ biến nhất. Số trên badge đi theo ô tìm. Chủ đề có cả component của design system lẫn màn hình app thật (`components/` có thêm Mobbin) thì badge chỉ đếm các item `type: "component"`; "Tất cả" vẫn hiện mọi mục.

## Thẻ

Chủ đề có nhiều nguồn thì lưới tách thành từng phần theo `source`, mỗi phần có tiêu đề lấy từ `source_labels` trong `conventions.js`. Nguồn ít mục hơn đứng trước để không bị đẩy xuống trang cuối.

Mỗi mục là 1 thẻ. Ảnh web nằm ngang. Ảnh điện thoại (ios, android) hiện tối đa 3 màn, flow dài hơn thì cuộn ngang trong thẻ.

- Mục 1 ảnh (component, màn hình lẻ): bấm thẻ mở **lớp xem ảnh lớn**. Nút ‹ › (hoặc phím ← →) chuyển qua các mục 1 ảnh khác **trong danh sách đang lọc**: theo badge đang chọn và ô tìm, qua mọi trang. Cmd/Ctrl-click vẫn mở trang gốc ở tab mới.
- Mục nhiều ảnh (flow): bấm thẻ mở **trang chi tiết**, hiện đủ mọi màn theo đúng thứ tự, đánh số `1/13`, `2/13`… Bấm 1 màn để mở lớp xem ảnh lớn, ‹ › chuyển màn trước/sau theo thứ tự flow. Trang chi tiết có link "Mở trang gốc" và nút quay về chủ đề.
- Thứ tự màn chính là thứ tự trong `images`, nên khi research flow phải giữ đúng thứ tự của nguồn.

Lớp xem ảnh phủ kín màn hình nền tối: ảnh ở giữa, nút ‹ › sát hai mép trái phải, ✕ ở góc trên phải, thanh dưới đáy ghi tên, số thứ tự và link "Xem bản gốc →". Đóng bằng ✕, phím Esc hoặc bấm ra ngoài ảnh.

## Report (Mô tả, Đánh giá flow)

Mọi chủ đề thuộc nhóm có trong `reports` của `conventions.js` (hiện là `components/` và `patterns/`) **bắt buộc** có report theo khuôn của nhóm đó, không có ngoại lệ: thiếu report thì `check` báo FAIL. Khối report nằm ngay dưới tiêu đề, full chiều rộng, bấm để mở hoặc thu gọn.

| Nhóm | Tiêu đề khối | Các phần | Ai viết |
|---|---|---|---|
| `components` | Mô tả | Tóm tắt (tldr) · Dùng để làm gì · Khác gì component khác · Các state · Đặt tên · Best practice khi dùng | skill `ui-research`, từ tài liệu các design system |
| `patterns` | Đánh giá flow | Goal và hành trình · Trường phái · Đánh giá chung (Học được / Cần tránh) · So sánh từng bước · Đánh giá theo tiêu chí · Trạng thái và lỗi · Gợi ý áp dụng | skill `ui-flow-review`, từ việc xem từng màn |

Mỗi phần hiện theo `layout` của nó:

| layout | Hiển thị |
|---|---|
| `dodont` | Ý không có `tone` do/dont (kể cả `gap`) lên đầu, full chiều rộng; rồi **bảng 2 cột**: ý `tone: "do"` và ý `tone: "dont"`, hàng thứ n ghép ý nên thứ n với ý không nên thứ n cho thẳng hàng. Tên hai cột lấy từ `do`, `dont` của phần |
| `table` | Bảng: ý (cột đầu, tên cột lấy từ `col`) · Nguồn |
| `naming` | Biểu đồ cột: số design system dùng mỗi tên, **trang tự đếm** từ các item `type: "component"` (gộp viết hoa, viết liền như badge). Bên dưới là bảng như `table`: các "phe" (tên nào được design system lớn nào dùng) và lời khuyên chọn tên (`tone: "do"`) |
| `matrix` | Bảng so sánh: mỗi hàng 1 bước, tiêu chí hoặc trạng thái (`name` của hàng), mỗi cột 1 mục của chủ đề (app), mỗi ô là 1 ý. Mục không có thì hiện "–" |
| `journey` | Ý đầu là goal của người dùng (ô xám, nhãn lấy từ `goal` của phần), các ý sau là giai đoạn hành trình, xếp ngang có đánh số |
| `groups` | Bảng trường phái: mỗi hàng 1 cụm app giống nhau về cách làm (`name`, `items` = số thứ tự các app), cột App rồi mỗi cột 1 mặt so sánh (`cells`, ví dụ Tính năng, Cách tiếp cận người dùng, Logic xử lý). **Mỗi app thuộc đúng 1 cụm**: thêm app mà chưa xếp cụm thì `check` báo FAIL |

**Phân cấp hiển thị.** Đầu khối: tóm tắt `tldr` (nếu nhóm có `tldr` trong `reports`), rồi ô đếm số ý theo từng `tone`, nhãn kèm icon của tone (Nên ✓, Không nên ✗, Thiếu dữ liệu ?). Mỗi phần có số thứ tự. Mỗi ý gồm:
- `name`: tiêu đề ngắn 3 đến 6 chữ, in đậm, icon theo `tone` đặt **sau chữ** (✓ xanh, ✗ đỏ, ? xám; trung tính không có icon). **Bắt buộc** ở mọi ý, kể cả ô của matrix.
- `text`: chi tiết, chữ nhỏ màu xám. Viết `**từ khoá**` để in đậm (chỉ cú pháp này).
- Ảnh bằng chứng nằm dòng riêng bên dưới.

**Màu chỉ ở icon**, nền luôn trắng. Mọi bảng trong report cùng một kiểu: viền bo góc, hàng tiêu đề nền xám nhạt, có đường chia giữa các cột. Chỉ gắn `tone` cho ý thật sự nổi bật (khoảng 1 đến 3 ý mỗi phần), còn lại để trung tính. `tone: "gap"` = dữ liệu không cho thấy (ví dụ không có màn lỗi), cần research thêm.

**Bằng chứng.** Mỗi ý phải có ít nhất một trong hai (trừ ý `tone: "gap"`):
- `refs`: số `[n]` trỏ tới danh sách nguồn ở cuối (tài liệu, guideline).
- `shots`: màn hình trong chủ đề, dạng `"<số thứ tự mục>:<số màn>"`, ví dụ `"1:4"` là màn 4 của mục thứ 2. Trang hiện thành ảnh nhỏ cạnh ý, bấm vào mở lớp xem ảnh đúng màn đó, rồi ‹ › xem tiếp trong flow.

Bảng "Đặt tên" của component tự thêm dòng tên thật đếm từ các mẫu. Cuối khối ghi chú của nhóm (`note`): report là phần tổng hợp hoặc đánh giá chủ quan, không phải dữ liệu gốc.

## Link

`index.html#<kind>/<slug>/<trang>`, ví dụ `index.html#components/button/2`. Trang chi tiết flow: `index.html#<kind>/<slug>/view/<số thứ tự mục>`, ví dụ `index.html#patterns/ride-booking/view/0`. Dùng để bookmark hoặc gửi đúng chỗ.

## Quy ước

Mọi quy ước máy kiểm được nằm trong **`conventions.js`**. Đổi ở đó là `refs.py` (kiểm tra khi ghi) và `index.html` (hiển thị) cùng đổi theo. Ý nghĩa từng khoá:

| Khoá | Nghĩa |
|---|---|
| `kinds` | Các nhóm chủ đề và tên hiện trên menu (`components`, `patterns`) |
| `types` | Giá trị hợp lệ của `type` |
| `platforms` | Giá trị hợp lệ của `platform` |
| `fields` | Đúng các trường mỗi item phải có, không thừa không thiếu |
| `optional_fields` | Trường được phép có thêm. Hiện là `alts`: bắt buộc với item thuộc `download_sources` (Mobbin) |
| `slug_pattern` | Dạng slug hợp lệ |
| `download_sources` | Nguồn nào tải ảnh về `img/` (link hết hạn) |
| `source_labels` | Tiêu đề phần của từng nguồn trên lưới |
| `per_page` | Số mục mỗi trang |
| `name_merge_ignore` | Ký tự bỏ qua khi gộp tên thành badge |
| `reports` | Khuôn report của từng nhóm chủ đề. Nhóm có ở đây thì bắt buộc có report. Mỗi nhóm: `title` (tiêu đề khối), `note` (ghi chú cuối), `tldr` (nhãn khối tóm tắt; có khoá này thì report bắt buộc có `tldr`), `parts` (mỗi phần: `label`, `layout`: `dodont`, `table`, `naming`, `matrix`, `journey` hoặc `groups`, `col` là tên cột đầu, `do`/`dont` là tên hai cột của `dodont`) |
| `report_tones` | Giá trị hợp lệ của `tone` và icon: `do` ✓ (nên, xanh), `dont` ✗ (không nên, đỏ), `gap` ? (thiếu dữ liệu, xám) |
| `report_gap_label` | Nhãn ô đếm ý `gap` ở đầu report |

Quy ước bằng lời (máy không kiểm được):

- **Slug:** tiếng Anh, chữ thường, nối bằng `-`, theo tên chuẩn của component.gallery (`text-input`, không phải `text-field`). Tên gọi khác ghi vào `tags`.
- **components/ hay patterns/:** phần tử UI dùng lại được → `components`. Màn hình hoặc luồng gắn với một việc (đăng nhập, thanh toán…) → `patterns`.
- **Ghép theo `url`:** thêm dữ liệu vào chủ đề đã có thì mục trùng link được cập nhật, mục mới được thêm, không mục nào bị xoá.
- **Không sửa tay `manifest.js` hay `data.js`.** Mọi lần ghi đi qua `refs.py`, để luôn được kiểm tra khuôn trước khi ghi.
- **Ảnh:** component.gallery dùng link ảnh gốc (cần mạng). Mobbin lưu vào `img/` của chủ đề vì link Mobbin hết hạn sau 30 ngày.
- **Nguồn:** chỉ để tham khảo, luôn giữ `url` về trang gốc. component.gallery cấm dùng để train AI (`ai-train=no`).

## Khuôn dữ liệu (`data.js`)

```js
REF_LOAD({
  "kind": "components",
  "slug": "button",
  "title": "Button",
  "items": [{
    "source": "component.gallery",   // hoặc "mobbin"
    "type": "component",             // component | screen | flow
    "platform": "web",               // web | ios | android
    "owner": "Ant Design",           // design system hoặc app
    "name": "FloatButton",
    "url": "https://…",              // khoá để ghép, luôn trỏ về trang gốc
    "images": ["https://…"],         // flow có nhiều ảnh; đường dẫn tương đối tính từ thư mục chủ đề
    "alts": ["Grab — chọn điểm đón trên bản đồ"],  // 1 mô tả cho mỗi ảnh, viết theo ảnh thật, không ghi "bước 1".
                                     // Bắt buộc với nguồn trong download_sources; thiếu thì check FAIL. Không có thì trang dùng "owner – name"
    "tags": ["React", "Open source"],
    "fetched": "2026-12-16"
  }],
  "report": {                          // bắt buộc với nhóm có trong `reports`, ghi bằng `refs.py report`
    "tldr": "**Text field** là ô nhập 1 dòng. Hay sai nhất: **dùng placeholder thay label**.",  // 1–2 câu, bắt buộc, không rỗng
    "purpose": [{"name": "Nhập 1 dòng", "text": "…", "refs": [1, 2]},   // các phần = parts của nhóm; mỗi phần là 1 danh sách ý
                {"name": "…", "text": "… **từ khoá** …", "refs": [2], "tone": "do"},  // tone tuỳ chọn: do | dont | gap
                {"name": "…", "text": "…", "refs": [3], "tone": "dont"}],
    "vs":      [{"name": "Textarea", "text": "…", "refs": [3]}],  // name (tiêu đề ngắn) bắt buộc ở mọi ý
    "states":  [{"name": "Disabled", "text": "…", "refs": [1], "tone": "dont"}],
    "naming":  [{"name": "Text field", "text": "Material · Polaris · Atlassian", "refs": [2, 3]},  // mỗi phe 1 ý
                {"name": "Nên chọn Text field", "text": "…", "refs": [2], "tone": "do"}],          // lời khuyên
    "practice": [{"name": "Độ rộng theo dữ liệu", "text": "…", "refs": [3]}],
    "sources": [{"title": "Material 3 – Text fields", "url": "https://…", "note": "tóm tắt bằng máy"}],  // refs đếm từ 1; note tuỳ chọn; nguồn nào không ý nào dùng thì check FAIL
    "written": "2026-12-17"
  }
});
```

Report của `patterns/` dùng thêm `shots`, `matrix`, `journey`, `groups`:

```js
"report": {
  "journey":  [{"name": "Có xe đến đúng chỗ", "text": "…", "shots": ["0:1"]},   // ý đầu = goal
               {"name": "Chọn điểm đến", "text": "…", "shots": ["0:2", "1:2"]}], // các ý sau = giai đoạn
  "schools":  [{"name": "Đặt nhanh, nhiều upsell", "items": [0, 2],          // groups: mỗi app đúng 1 cụm
                "cells": {"Tính năng": {"name": "…", "text": "…", "shots": ["0:6"]},
                          "Logic xử lý": {"name": "…", "text": "…", "shots": ["2:4"]}}}],
  "overview": [{"name": "…", "text": "…", "shots": ["0:3"], "tone": "do"}],   // shots: "<mục>:<màn>"
  "steps":    [{"name": "Chọn loại xe", "cells": {                        // matrix: cells theo số thứ tự mục
                "0": {"name": "Chọn nhiều loại", "text": "…", "shots": ["0:6"], "tone": "do"},
                "1": {"name": "…", "text": "…", "shots": ["1:7"]}}}],
  "criteria": [{"name": "Hiển thị trạng thái", "cells": {"0": {"name": "…", "text": "…", "shots": ["0:8"], "refs": [1]}}}],
  "states":   [{"name": "Đang tìm tài xế", "cells": {"1": {"name": "…", "text": "…", "shots": ["1:10"]}}}],
  "apply":    [{"name": "Gợi ý điểm đón", "text": "…", "shots": ["0:4"], "tone": "do"}],
  "sources":  [{"title": "NN/g – 10 Usability Heuristics", "url": "https://…"}],  // có thể rỗng nếu mọi ý dùng shots
  "written":  "2026-12-17"
}
```

Mỗi ý phải có ít nhất 1 nguồn trong `refs`. `crawl` và `add` giữ nguyên report, `report` giữ nguyên items.

## Quy trình research

Làm đúng thứ tự này mỗi lần, dù nguồn nào.

1. **Chốt chủ đề.** Đặt `kind/slug` theo Quy ước ở trên. Chủ đề đã có thì dùng lại đúng slug đó (xem menu trái hoặc `manifest.js`).
2. **Chọn nguồn theo loại:**
   - Phần tử UI (`components/`): **2 nguồn song song, chung 1 trang**: component.gallery (cách design system gọi tên và thiết kế) và Mobbin `search_screens` (component trong app thật, `type: "screen"`). Không nói platform thì tìm cả `ios` và `web`, 2 lệnh song song, `limit` 4 đến 5 mỗi platform. Xem ảnh, bỏ kết quả lạc đề.
   - Màn hình hoặc luồng (`patterns/`): Mobbin, `search_screens` cho màn, `search_flows` cho luồng, ghi rõ `platform`.
3. **Lấy dữ liệu:**
   - component.gallery: **luôn `python3 tools/refs.py find <tên>` trước**, không đoán slug (site gộp nhiều tên vào 1 trang: Chip trong Badge, Snackbar trong Toast). Khớp theo tên chính thì `crawl <slug>`. Khớp theo tên gọi khác hoặc tên trong ví dụ (trang gộp) thì `crawl <tên> --from <trang>`: chỉ lấy ví dụ có tên khớp, không dùng hướng dẫn của trang gộp làm chuẩn, report ghi rõ lấy từ trang gộp nào. Không thấy thì thử `find <tên> --all`.
   - Mobbin hoặc nguồn khác: ghi kết quả thành 1 file JSON (danh sách item theo khuôn ở trên, `images` là link `image_url` bản gốc, `alts` viết sau khi xem từng ảnh: "<App> — <màn này làm gì>"), rồi `python3 tools/refs.py add <kind>/<slug> <file.json>`. Lệnh tự tải ảnh Mobbin về `img/`.
4. **Viết report** (bắt buộc với mọi nhóm có trong `reports`; `crawl` in `(needs report)` cho chủ đề còn thiếu). `patterns/`: dùng skill `ui-flow-review`, viết lại mỗi khi chủ đề có thêm mục. `components/`:
   - Đọc tài liệu gốc của 5 đến 8 design system lớn có trong chủ đề (mở `url` của các item), cộng mô tả và mục Resources trên trang component.gallery.
   - Viết tiếng Việt, ngắn, theo `parts` của nhóm. Mỗi ý ghi nguồn. Không bịa: ý nào không có nguồn thì bỏ.
   - "Dùng để làm gì": 1 đến 2 ý mô tả không có `tone`, rồi các ý **nên** (`tone: "do"`) và **không nên** (`tone: "dont"`), mỗi ý một việc.
   - Mọi ý có `name` ngắn (tên component, tên state, mục đặt tên, hoặc tiêu đề 3 đến 6 chữ). Chỉ gắn `tone` khi nguồn khuyên rõ nên hoặc tránh, khoảng 1 đến 3 ý mỗi phần.
   - "Tóm tắt" (`tldr`): 1 đến 2 câu, component là gì và **điểm hay sai nhất**.
   - "Đặt tên": biểu đồ phân bố tên trang tự đếm, không cần viết. Viết các **phe**: mỗi ý 1 tên (`name`), `text` liệt kê design system lớn dùng tên đó (Material, Carbon, Polaris, Atlassian, Fluent, GOV.UK…), có nguồn. Cuối cùng 1 ý **lời khuyên** chọn tên nào (`tone: "do"`), có thể kèm tên prop/variant hay gặp.
   - Nguồn (`sources`): mỗi nguồn phải được ít nhất 1 ý trích, ghi `note` khi là bản tóm tắt bằng máy.
   - Nguồn nguyên tắc chung (NN/g, Laws of UX): **tra `python3 tools/refs.py find-source <từ khoá>`**, chỉ dùng url có trong danh mục. Không đoán url từ trí nhớ. Không có trong danh mục thì không gắn.
   - "Best practice khi dùng": cách dùng đúng trong thiết kế thật (nội dung, bố cục, kích thước, accessibility, hành vi), mỗi dòng một thực hành, lấy từ tài liệu gốc. Không lặp lại ý nên/không nên ở "Dùng để làm gì".
   - Ghi thành 1 file JSON theo khuôn ở trên, rồi `python3 tools/refs.py report <kind>/<slug> <file.json>`. Lệnh **kiểm mọi url trong `sources`** trước khi ghi: chỉ link trả 200 được giữ; link trả mã khác (404, 500…) thì không ghi, sửa rồi chạy lại. Link không mở được (mạng chặn, quá giờ) chỉ cảnh báo kèm tên host, không bị xoá.
5. **Kiểm tra:** `python3 tools/refs.py check`. Lệnh kiểm cả link nguồn như trên; không có mạng thì thêm `--offline`. Danh mục nguồn cũ hơn 30 ngày thì `check` nhắc tải lại. Phải ra `ok` cho mọi chủ đề. Mở `index.html` xem chủ đề vừa thêm.
6. **Chốt:** đổi quy ước hay khuôn thì sửa README này trong cùng lần. Commit nếu cần lưu mốc.

Sandbox của Claude chỉ ra mạng tới các host trong **Allowed egress hosts** (cấu hình third-party của Claude app). Cần có: `component.gallery`, `mobbin.com`, `bytescale.mobbin.com` (nơi chứa ảnh Mobbin). Để `index` và bước kiểm link chạy được trong sandbox còn cần `www.nngroup.com`, `lawsofux.com` và host docs của các design system được trích; nếu chưa có thì chạy 2 lệnh đó trong Terminal của bạn.

Mọi lần ghi đều qua `save_topic()`: kiểm tra khuôn → ghép theo `url` (không xoá mục cũ) → ghi `data.js` → cập nhật `manifest.js`. Dữ liệu sai khuôn bị chặn trước khi ghi.

## Chỗ để tối ưu

Mỗi thứ chỉ nằm ở 1 chỗ, muốn đổi thì sửa đúng chỗ đó. `conventions.js`, `index.html`, README này và `tools/refs.py` là bản chép từ skill `ui-references-setup`: sửa file tương ứng trong skill (`assets/`, `scripts/`) rồi `sync`, không sửa thẳng ở đây.

| Muốn đổi | Sửa ở |
|---|---|
| Các bước research | Mục "Quy trình research" trong README này |
| Khuôn dữ liệu, giá trị hợp lệ, số mục/trang, cách gộp badge | `references/conventions.js`, kèm mục "Khuôn dữ liệu" ở README nếu đổi trường |
| Nguồn nào tải ảnh về máy | `download_sources` trong `conventions.js` |
| Thêm nguồn mới | Thêm 1 hàm chuyển dữ liệu nguồn đó sang khuôn chung (như `to_items()`), rồi ghi qua `save_topic()` |
| Các phần của report, nhóm nào bắt buộc | `reports` trong `conventions.js`, kèm mục "Viết report" trong Quy trình research và skill `ui-flow-review` |
| Giao diện (bố cục, màu, thẻ) | `references/index.html` |

## Lệnh

Chạy từ thư mục gốc dự án:

```bash
python3 tools/refs.py find chip [--all]                  # trang component.gallery nào chứa "chip": theo tên chính, tên gọi khác, tên trong ví dụ
python3 tools/refs.py crawl card tabs [--force]          # component.gallery -> components/<slug>/ (trang cache 30 ngày ở tools/cache/)
python3 tools/refs.py crawl chip --from badge            # trang gộp: chỉ lấy ví dụ tên chip từ trang Badge
python3 tools/refs.py add patterns/onboarding items.json # nguồn khác (Mobbin…) -> <kind>/<slug>/
python3 tools/refs.py report components/text-input r.json # ghi/thay report của 1 chủ đề, không đụng items
python3 tools/refs.py report components/text-input r.json --offline # như trên, bỏ qua kiểm link (không có mạng)
python3 tools/refs.py check [--offline]                  # kiểm tra mọi chủ đề + link nguồn (chỉ 200), cập nhật manifest
python3 tools/refs.py find-source skeleton screens       # tra url NN/g / Laws of UX trong danh mục offline (mọi từ phải khớp)
python3 <skill>/scripts/refs.py index                    # chỉ chạy từ skill, khoảng 1 tháng 1 lần: tải lại danh mục NN/g + Laws of UX, rồi sync
python3 tools/refs.py self-test                          # chạy sau khi sửa refs.py
python3 <skill>/scripts/refs.py sync                     # chỉ chạy từ skill ui-references-setup: chép quy ước, template, script mới nhất vào dự án, không đụng dữ liệu
```
