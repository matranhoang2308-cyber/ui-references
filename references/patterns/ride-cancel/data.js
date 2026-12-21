REF_LOAD({
 "kind": "patterns",
 "slug": "ride-cancel",
 "title": "Đặt xe: huỷ chuyến",
 "items": [
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Bolt",
   "name": "Huỷ chuyến",
   "url": "https://mobbin.com/flows/700ee6b5-2a2c-4e0f-8ac7-324cd16e967d",
   "images": [
    "img/bolt-270d68-1.jpg",
    "img/bolt-270d68-2.jpg"
   ],
   "alts": [
    "Bolt — sheet chuyến đang chờ: lộ trình, thanh toán 4€, mục More có dòng \"Cancel ride\"",
    "Bolt — sheet \"Are you sure?\" báo phí huỷ 3.60€, nút đỏ \"Cancel ride\" và nút \"Wait for driver\""
   ],
   "tags": [
    "cancel ride",
    "cancellation fee",
    "confirmation",
    "bottom sheet"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Lyft",
   "name": "Huỷ chuyến đặt trước",
   "url": "https://mobbin.com/flows/5634f1ef-f109-49db-a4aa-38b7e3189533",
   "images": [
    "img/lyft-ef3660-1.jpg",
    "img/lyft-ef3660-2.jpg",
    "img/lyft-ef3660-3.jpg",
    "img/lyft-ef3660-4.jpg"
   ],
   "alts": [
    "Lyft — chi tiết chuyến hẹn giờ, mục Manage ride ghi huỷ miễn phí trước 1 giờ, link Cancel policy, nút \"Cancel ride\"",
    "Lyft — hộp thoại \"Cancel scheduled ride?\" báo không mất phí vì chưa có tài xế, nút \"Cancel ride\" và \"Don't cancel\"",
    "Lyft — toast \"Ride canceled\" ở trên, sheet \"Help us improve, tell us why\" với 6 lý do và nút Dismiss",
    "Lyft — về trang Trips sau khi huỷ, banner \"Plan ahead\" và nút \"Schedule a ride\""
   ],
   "tags": [
    "cancel ride",
    "scheduled ride",
    "cancel policy",
    "toast",
    "cancel reason"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "inDrive",
   "name": "Huỷ chuyến",
   "url": "https://mobbin.com/flows/3635144d-81cd-4deb-95b4-0b6278383e55",
   "images": [
    "img/indrive-821bcb-1.jpg",
    "img/indrive-821bcb-2.jpg",
    "img/indrive-821bcb-3.jpg",
    "img/indrive-821bcb-4.jpg"
   ],
   "alts": [
    "inDrive — \"Driver is waiting for you\": thẻ tài xế, thanh toán tiền mặt, nút \"Cancel ride\" cuối sheet",
    "inDrive — sheet giữ khách: tài xế tới sau ~7 phút, \"Sure you want to cancel?\", nút Contact driver, Cancel ride và nút chính \"Wait for driver\"",
    "inDrive — sheet \"Why do you want to cancel?\" với 9 lý do, nút chính \"Continue ride\"",
    "inDrive — sheet \"Problems with the ride?\" có ô Comment, nút Send và Close"
   ],
   "tags": [
    "cancel ride",
    "retention",
    "cancel reason",
    "feedback"
   ],
   "fetched": "2026-12-21"
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Huỷ nhanh, biết rõ mất bao nhiêu",
    "text": "Người dùng muốn **huỷ chuyến không còn cần**, biết trước có mất **phí** hay không, và chắc chắn chuyến đã huỷ.",
    "shots": [
     "0:2",
     "1:2",
     "2:2"
    ]
   },
   {
    "name": "Tìm nút huỷ",
    "text": "Nút huỷ nằm trong sheet chuyến: Bolt giấu ở mục More, Lyft ở Manage ride, inDrive là nút to cuối sheet.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Xác nhận và cân nhắc",
    "text": "Một màn hỏi lại: nói phí (Bolt, Lyft) hoặc nói tài xế sắp tới (inDrive).",
    "shots": [
     "0:2",
     "1:2",
     "2:2"
    ]
   },
   {
    "name": "Nêu lý do",
    "text": "Lyft hỏi sau khi đã huỷ; inDrive hỏi trước, thêm ô góp ý. Bolt không hỏi trong flow.",
    "shots": [
     "1:3",
     "2:3",
     "2:4"
    ]
   },
   {
    "name": "Biết đã huỷ xong",
    "text": "Chỉ Lyft cho thấy toast \"Ride canceled\" rồi về trang Trips.",
    "shots": [
     "1:3",
     "1:4"
    ]
   }
  ],
  "schools": [
   {
    "name": "Một bước xác nhận, nói thẳng phí",
    "items": [
     0
    ],
    "cells": {
     "Tính năng": {
      "name": "Hiện số tiền phí",
      "text": "Dòng **Cancellation fee 3.60€** ngay trong sheet xác nhận.",
      "shots": [
       "0:2"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Ngắn, giải thích lý do phí",
      "text": "Nói phí để **bù thời gian tài xế**, có nút \"Wait for driver\".",
      "shots": [
       "0:2"
      ]
     },
     "Logic xử lý": {
      "name": "Chạm, xác nhận, xong",
      "text": "Chỉ 2 màn, không hỏi lý do.",
      "shots": [
       "0:1",
       "0:2"
      ]
     }
    }
   },
   {
    "name": "Huỷ trước, hỏi lý do sau",
    "items": [
     1
    ],
    "cells": {
     "Tính năng": {
      "name": "Chính sách huỷ ngay trên trang",
      "text": "\"Cancel or edit for free up to 1 hour before pickup\" + link Cancel policy.",
      "shots": [
       "1:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Không cản, hỏi nhẹ",
      "text": "Huỷ xong mới hỏi lý do, có **Dismiss** để bỏ qua.",
      "shots": [
       "1:3"
      ]
     },
     "Logic xử lý": {
      "name": "Phí theo trạng thái",
      "text": "Hộp thoại nói **vì chưa có tài xế** nên không mất phí.",
      "shots": [
       "1:2"
      ]
     }
    }
   },
   {
    "name": "Giữ khách nhiều lớp",
    "items": [
     2
    ],
    "cells": {
     "Tính năng": {
      "name": "Gợi ý liên hệ tài xế",
      "text": "Sheet xác nhận có nút **Contact driver** thay cho huỷ.",
      "shots": [
       "2:2"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Nút chính là ở lại",
      "text": "Nút xanh to luôn là \"Wait for driver\" / \"Continue ride\", nút huỷ nhỏ hơn.",
      "shots": [
       "2:2",
       "2:3"
      ]
     },
     "Logic xử lý": {
      "name": "Lý do trước khi huỷ",
      "text": "Phải chọn lý do, rồi thêm ô góp ý.",
      "shots": [
       "2:3",
       "2:4"
      ]
     }
    }
   }
  ],
  "overview": [
   {
    "name": "Ba cách cân giữa huỷ và giữ",
    "text": "Cả ba đều hỏi lại trước khi huỷ, khác nhau ở chỗ **nói phí**, **hỏi lý do lúc nào** và **giữ khách mạnh tới đâu**.",
    "shots": [
     "0:2",
     "1:2",
     "2:2"
    ]
   },
   {
    "name": "Nói rõ phí hoặc miễn phí",
    "text": "Bolt ghi số tiền phí; Lyft nói **vì sao miễn phí**. Người dùng quyết định khi đã biết hậu quả.",
    "shots": [
     "0:2",
     "1:2"
    ],
    "refs": [
     1
    ],
    "tone": "do"
   },
   {
    "name": "Xác nhận bằng toast",
    "text": "Lyft báo \"Ride canceled\" ngay khi về trang chính, không để người dùng đoán.",
    "shots": [
     "1:3",
     "1:4"
    ],
    "refs": [
     2
    ],
    "tone": "do"
   },
   {
    "name": "Hỏi lý do không chặn",
    "text": "Lyft hỏi sau khi huỷ, có Dismiss: lấy dữ liệu mà không làm chậm việc huỷ.",
    "shots": [
     "1:3"
    ],
    "tone": "do"
   },
   {
    "name": "Giữ khách quá nhiều lớp",
    "text": "inDrive bắt qua 3 sheet, nút chính luôn là ở lại: dễ thành **cản trở** người muốn huỷ.",
    "shots": [
     "2:2",
     "2:3",
     "2:4"
    ],
    "refs": [
     4
    ],
    "tone": "dont"
   },
   {
    "name": "Không nói phí khi đã có tài xế",
    "text": "inDrive xác nhận huỷ lúc tài xế đang tới mà **không nhắc phí** có hay không.",
    "shots": [
     "2:2"
    ],
    "tone": "dont"
   }
  ],
  "steps": [
   {
    "name": "Mở huỷ",
    "cells": {
     "0": {
      "name": "Giấu trong mục More",
      "text": "Dòng \"Cancel ride\" cuối sheet, cùng Share và Contact.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Manage ride kèm chính sách",
      "text": "Nút huỷ đỏ ngay dưới dòng **huỷ miễn phí trước 1 giờ**.",
      "shots": [
       "1:1"
      ],
      "tone": "do"
     },
     "2": {
      "name": "Nút to cuối sheet",
      "text": "\"Cancel ride\" full-width dưới thẻ tài xế.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Hỏi lại",
    "cells": {
     "0": {
      "name": "Sheet có phí",
      "text": "\"Are you sure?\" + **Cancellation fee 3.60€**.",
      "shots": [
       "0:2"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Hộp thoại miễn phí",
      "text": "\"Cancel scheduled ride?\" nói không mất phí vì chưa có tài xế.",
      "shots": [
       "1:2"
      ],
      "refs": [
       1
      ]
     },
     "2": {
      "name": "Sheet giữ khách",
      "text": "\"Will arrive in ~7 min. Sure you want to cancel?\" + Contact driver.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Lý do",
    "cells": {
     "1": {
      "name": "Sau khi huỷ, bỏ qua được",
      "text": "6 lý do, nút Dismiss.",
      "shots": [
       "1:3"
      ],
      "tone": "do"
     },
     "2": {
      "name": "Trước khi huỷ, 9 lý do",
      "text": "Danh sách dài, nút chính \"Continue ride\", sau đó còn ô Comment.",
      "shots": [
       "2:3",
       "2:4"
      ]
     }
    }
   },
   {
    "name": "Sau khi huỷ",
    "cells": {
     "1": {
      "name": "Toast rồi về Trips",
      "text": "\"Ride canceled\" rồi trang Trips mời đặt lại.",
      "shots": [
       "1:3",
       "1:4"
      ],
      "tone": "do"
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Minh bạch phí huỷ",
    "cells": {
     "0": {
      "name": "Có số tiền",
      "text": "Ghi **3.60€** và lý do thu phí.",
      "shots": [
       "0:2"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Nói miễn phí và vì sao",
      "text": "Chính sách ở trang chuyến, hộp thoại nhắc lại.",
      "shots": [
       "1:1",
       "1:2"
      ]
     },
     "2": {
      "name": "Không nhắc phí",
      "text": "Không thấy phí ở màn nào trong flow.",
      "shots": [
       "2:2",
       "2:3"
      ],
      "tone": "dont"
     }
    }
   },
   {
    "name": "Giữ khách mà không ép",
    "cells": {
     "0": {
      "name": "Một nút ở lại",
      "text": "\"Wait for driver\" cạnh nút huỷ, chỉ 1 lần.",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Chỉ \"Don't cancel\"",
      "text": "Không cố giữ thêm.",
      "shots": [
       "1:2"
      ]
     },
     "2": {
      "name": "Giữ qua nhiều màn",
      "text": "Giờ tài xế tới, Contact driver, rồi \"Continue ride\" ở màn lý do.",
      "shots": [
       "2:2",
       "2:3"
      ],
      "refs": [
       4
      ]
     }
    }
   },
   {
    "name": "Hỏi lý do",
    "cells": {
     "0": {
      "name": "Không thấy",
      "text": "Flow không có màn lý do.",
      "tone": "gap"
     },
     "1": {
      "name": "Hỏi sau, tuỳ chọn",
      "text": "Sheet lý do sau toast, có Dismiss.",
      "shots": [
       "1:3"
      ]
     },
     "2": {
      "name": "Hỏi trước, nhiều lựa chọn",
      "text": "9 lý do có cả \"Driver asks for extra fare\", thêm ô góp ý.",
      "shots": [
       "2:3",
       "2:4"
      ]
     }
    }
   },
   {
    "name": "Trạng thái sau khi huỷ",
    "cells": {
     "0": {
      "name": "Không thấy",
      "text": "Flow dừng ở màn xác nhận.",
      "tone": "gap"
     },
     "1": {
      "name": "Toast + về trang chính",
      "text": "\"Ride canceled\" rồi trang Trips.",
      "shots": [
       "1:3",
       "1:4"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     },
     "2": {
      "name": "Không thấy",
      "text": "Flow dừng ở ô góp ý.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Chống huỷ nhầm",
    "cells": {
     "0": {
      "name": "Nút huỷ là nút chính",
      "text": "Nút đỏ to \"Cancel ride\" nằm trên, \"Wait for driver\" nhạt hơn.",
      "shots": [
       "0:2"
      ],
      "refs": [
       3
      ]
     },
     "1": {
      "name": "Tách rõ hai nút",
      "text": "\"Cancel ride\" đỏ, \"Don't cancel\" ở khối riêng.",
      "shots": [
       "1:2"
      ],
      "refs": [
       1,
       3
      ]
     },
     "2": {
      "name": "Khó huỷ nhầm",
      "text": "Nút huỷ là icon nhỏ, nút chính là ở lại.",
      "shots": [
       "2:2"
      ],
      "refs": [
       3
      ]
     }
    }
   }
  ],
  "states": [
   {
    "name": "Huỷ có phí",
    "cells": {
     "0": {
      "name": "Có",
      "text": "Sheet ghi phí 3.60€.",
      "shots": [
       "0:2"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Chỉ thấy trường hợp miễn phí.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy phí.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Huỷ miễn phí",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Chỉ thấy trường hợp có phí.",
      "tone": "gap"
     },
     "1": {
      "name": "Có, kèm lý do",
      "text": "\"Because a driver hasn't been found yet\".",
      "shots": [
       "1:2"
      ]
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không nói phí hay miễn phí.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Đã huỷ",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không có màn sau khi huỷ.",
      "tone": "gap"
     },
     "1": {
      "name": "Toast",
      "text": "\"Ride canceled\" có dấu tick.",
      "shots": [
       "1:3"
      ],
      "refs": [
       2
      ]
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không có màn sau khi huỷ.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Huỷ lỗi, mạng yếu",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Cần research thêm.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Cần research thêm.",
      "tone": "gap"
     }
    }
   }
  ],
  "apply": [
   {
    "name": "MSG-27 ghi số tiền phí",
    "text": "Hộp thoại huỷ ghi **số tiền cụ thể** khi quá 2 phút, hoặc **\"Miễn phí vì…\"** khi còn trong hạn.",
    "shots": [
     "0:2",
     "1:2"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Đếm ngược thời gian miễn phí",
    "text": "Trên màn tài xế đang tới, ghi \"Huỷ miễn phí còn 1:20\" như Lyft ghi chính sách ngay cạnh nút huỷ.",
    "shots": [
     "1:1"
    ]
   },
   {
    "name": "[Giữ chuyến] là nút chính",
    "text": "Nút chính là Giữ chuyến, Xác nhận huỷ đỏ, phụ; chỉ giữ khách **một lần**.",
    "shots": [
     "2:2",
     "0:2"
    ],
    "refs": [
     3,
     4
    ]
   },
   {
    "name": "Lý do gọn, có Bỏ qua",
    "text": "4 đến 6 lý do trong cùng hộp thoại MSG-27 hoặc sau khi huỷ, luôn có Bỏ qua.",
    "shots": [
     "1:3",
     "2:3"
    ]
   },
   {
    "name": "MSG-28 toast rồi về trang chủ",
    "text": "Toast \"Đã huỷ chuyến\" kèm phí đã trừ (nếu có), rồi về trang chủ sẵn ô đặt lại.",
    "shots": [
     "1:3",
     "1:4"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Thiết kế màn huỷ lỗi",
    "text": "Chưa app nào cho thấy: cần trạng thái huỷ thất bại và tài xế đã tới cùng lúc.",
    "tone": "gap"
   }
  ],
  "sources": [
   {
    "title": "NN/g – Confirmation Dialogs Can Prevent User Errors",
    "url": "https://www.nngroup.com/articles/confirmation-dialog/"
   },
   {
    "title": "NN/g – Visibility of System Status",
    "url": "https://www.nngroup.com/articles/visibility-system-status/"
   },
   {
    "title": "NN/g – Preventing User Errors",
    "url": "https://www.nngroup.com/articles/error-prevention/"
   },
   {
    "title": "NN/g – Deceptive Patterns",
    "url": "https://www.nngroup.com/articles/deceptive-patterns/"
   }
  ],
  "written": "2026-12-21"
 }
});
