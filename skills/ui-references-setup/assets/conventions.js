CONVENTIONS = {
 "kinds": {"components": "Components", "patterns": "Patterns"},
 "types": ["component", "screen", "flow"],
 "platforms": ["web", "ios", "android"],
 "fields": ["source", "type", "platform", "owner", "name", "url", "images", "tags", "fetched"],
 "optional_fields": ["alts"],
 "slug_pattern": "^[a-z0-9]+(-[a-z0-9]+)*$",
 "download_sources": ["mobbin"],
 "source_labels": {"component.gallery": "component.gallery · cách design system gọi tên và thiết kế", "mobbin": "Mobbin · component trong app thật"},
 "per_page": 24,
 "name_merge_ignore": " _-:",
 "reports": {
  "components": {
   "title": "Mô tả",
   "note": "Phần tổng hợp từ tài liệu các design system. Không phải dữ liệu gốc: kiểm lại ở nguồn khi cần.",
   "tldr": "Tóm tắt",
   "parts": {
    "purpose": {"label": "Dùng để làm gì", "layout": "dodont", "do": "Nên", "dont": "Không nên"},
    "vs": {"label": "Khác gì component khác", "layout": "table", "col": "Component"},
    "states": {"label": "Các state", "layout": "table", "col": "State"},
    "naming": {"label": "Đặt tên", "layout": "naming", "col": "Mục"},
    "practice": {"label": "Best practice khi dùng", "layout": "table", "col": "Thực hành"}
   }
  },
  "patterns": {
   "title": "Đánh giá flow",
   "note": "Đánh giá chủ quan dựa trên ảnh chụp màn hình, không phải số liệu test với người dùng thật.",
   "parts": {
    "journey": {"label": "Goal và hành trình", "layout": "journey", "goal": "Goal người dùng"},
    "schools": {"label": "Trường phái", "layout": "groups", "col": "Trường phái"},
    "overview": {"label": "Đánh giá chung", "layout": "dodont", "do": "Học được", "dont": "Cần tránh"},
    "steps": {"label": "So sánh từng bước", "layout": "matrix", "col": "Bước"},
    "criteria": {"label": "Đánh giá theo tiêu chí", "layout": "matrix", "col": "Tiêu chí"},
    "states": {"label": "Trạng thái và lỗi", "layout": "matrix", "col": "Trạng thái"},
    "apply": {"label": "Gợi ý áp dụng", "layout": "table", "col": "Gợi ý"}
   }
  }
 },
 "report_tones": {"do": "✓", "dont": "✗", "gap": "?"},
 "report_gap_label": "Thiếu dữ liệu"
};
