REF_LOAD({
 "kind": "patterns",
 "slug": "ride-history",
 "title": "Ride history",
 "items": [
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "inDrive",
   "name": "Xem lịch sử chuyến và chi tiết",
   "url": "https://mobbin.com/flows/94a2b76e-51dc-4170-a951-10b9b552b38c",
   "images": [
    "img/indrive-115a09-1.jpg",
    "img/indrive-115a09-2.jpg",
    "img/indrive-115a09-3.jpg",
    "img/indrive-115a09-4.jpg",
    "img/indrive-115a09-5.jpg",
    "img/indrive-115a09-6.jpg"
   ],
   "alts": [
    "inDrive — menu bên: mục Request history nằm giữa City, Couriers, Help, Support",
    "inDrive — My rides: mỗi dòng có ngày giờ, điểm đón → điểm đến, giá, nhãn You cancelled / Delivery",
    "inDrive — chi tiết chuyến xong: bản đồ A–B, giờ đón và trả, thời gian, quãng đường, tài xế và xe, 4 nút Receipt / Support / Repeat ride / Return route",
    "inDrive — cuộn xuống: khối I paid với Fare và Total paid, nút đỏ Remove from history",
    "inDrive — chi tiết chuyến đã huỷ: nhãn You cancelled, 0 phút 0 km, biển số xe, nút gọi tài xế",
    "inDrive — chuyến huỷ cuộn xuống: Support, Repeat ride, Return route, Total paid 0, nút Remove from history"
   ],
   "tags": [
    "ride history",
    "trip detail",
    "repeat ride",
    "cancelled ride",
    "receipt"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Careem",
   "name": "Xem chi tiết chuyến và nhờ hỗ trợ",
   "url": "https://mobbin.com/flows/0f79c35f-c884-405e-9f36-bfcc9153be4b",
   "images": [
    "img/careem-040c51-1.jpg",
    "img/careem-040c51-2.jpg",
    "img/careem-040c51-3.jpg",
    "img/careem-040c51-4.jpg",
    "img/careem-040c51-5.jpg",
    "img/careem-040c51-6.jpg"
   ],
   "alts": [
    "Careem — Activities: tab All / Rides / Food / Shops / Pay, chuyến xe lẫn với đơn đồ ăn và chuyển tiền, nhóm theo ngày",
    "Careem — chi tiết Ride to Home: giờ trả khách, nút Get help with this ride, Payment summary, Paid with chia Careem Pay và thẻ Visa, banner Careem Plus",
    "Careem — chuyến đặt trước: tiêu đề điểm đến, giờ đón, nút đỏ Cancel ride, điểm đón và trả, ước tính 27 phút",
    "Careem — chi tiết chuyến Hala Taxi: banner hoàn tiền vào ví, Personal trip, 12 km trong 20 phút, giờ đón và trả, bản đồ",
    "Careem — cuộn xuống: Your Captain với điểm sao, tên xe, biển số; khối Need help with this ride có Report a problem và Visit rides help center",
    "Careem — chuyến chưa có tài xế: Captain To be assigned, Estimated total fare, vẫn có Report a problem"
   ],
   "tags": [
    "activity history",
    "trip detail",
    "report a problem",
    "payment summary",
    "help center"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Bolt",
   "name": "Nhờ hỗ trợ về một chuyến cũ",
   "url": "https://mobbin.com/flows/90795a81-4b12-4429-b74a-2a38e0f4e3ba",
   "images": [
    "img/bolt-fb3540-1.jpg",
    "img/bolt-fb3540-2.jpg",
    "img/bolt-fb3540-3.jpg",
    "img/bolt-fb3540-4.jpg",
    "img/bolt-fb3540-5.jpg",
    "img/bolt-fb3540-6.jpg"
   ],
   "alts": [
    "Bolt — How can we help?: Inbox các ca hỗ trợ, 2 chuyến gần đây (1 chuyến Cancelled), link Select an older ride, các nhóm câu hỏi",
    "Bolt — danh sách chuyến cũ để chọn: điểm đến, ngày giờ, giá hoặc Cancelled, nhóm theo tháng",
    "Bolt — Ride issues: danh sách sự cố có sẵn như Ride did not happen, đồ thất lạc, thấy không an toàn, bị trừ tiền 2 lần, giá cao hơn dự kiến",
    "Bolt — App and features: danh sách bài hướng dẫn như đặt trước, đổi điểm đến, huỷ chuyến, tip tài xế",
    "Bolt — bài How to reserve a ride: chữ dài về đặt trước, phí huỷ, tạm giữ tiền thẻ",
    "Bolt — cuối bài hướng dẫn: câu hỏi Does this information solve your issue? với nút YES / NO"
   ],
   "tags": [
    "help center",
    "ride issues",
    "past rides",
    "support inbox",
    "faq"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Waymo",
   "name": "Báo sự cố chuyến đi",
   "url": "https://mobbin.com/screens/de7db712-3534-4160-bde1-fd8033f24330",
   "images": [
    "img/waymo-6e4847-1.jpg"
   ],
   "tags": [
    "report issue",
    "form",
    "photo upload",
    "chips"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Waymo — form \"Tell us everything\": ô mô tả gắn giờ chuyến, chip loại sự cố chọn nhiều, thêm ảnh, link email hỗ trợ và chính sách riêng tư, nút Submit"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Lime",
   "name": "Báo xe hỏng (xe điện)",
   "url": "https://mobbin.com/screens/a79e71e9-c9ce-4c2d-95f5-d33ce4bd5378",
   "images": [
    "img/lime-d644eb-1.jpg"
   ],
   "tags": [
    "report issue",
    "chips",
    "photo upload"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Lime — app xe điện: nhắc gọi cấp cứu nếu bị thương, chip bộ phận đánh số khớp hình xe, ảnh đã chụp, nút Submit"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "7-Eleven",
   "name": "Form liên hệ hỗ trợ có ảnh",
   "url": "https://mobbin.com/screens/9b67fa61-6bf1-4e9a-800c-a891aed4ecdc",
   "images": [
    "img/7-eleven-b06b11-1.jpg"
   ],
   "tags": [
    "support form",
    "photo upload",
    "required"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "7-Eleven — app bán lẻ: ô mô tả, ghi rõ giới hạn 1 ảnh, dung lượng và định dạng, ảnh bắt buộc; nút Submit mờ khi chưa đủ"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Turo",
   "name": "Đã gửi báo cáo, có mã sự cố",
   "url": "https://mobbin.com/screens/477085fa-07c9-437f-bd6e-ee091a21f250",
   "images": [
    "img/turo-c43cad-1.jpg"
   ],
   "tags": [
    "submitted",
    "incident number",
    "next steps"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Turo — app thuê xe: màn \"Thank you\", bước tiếp theo trong 24 giờ, mã sự cố, email và số điện thoại đã lưu, nút Done"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Freenow",
   "name": "Lịch sử chuyến trống",
   "url": "https://mobbin.com/screens/10820da9-c948-480a-99a6-bb215b7da67b",
   "images": [
    "img/freenow-2fe1cc-1.jpg"
   ],
   "tags": [
    "empty state",
    "history",
    "new booking"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Freenow — mục In progress có chuyến hẹn và nút New booking; phần History trống: icon đồng hồ, \"No past trips yet\""
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Lyft",
   "name": "Lịch sử chuyến trống",
   "url": "https://mobbin.com/screens/d8dd08b0-9e12-405d-bf20-07790df55606",
   "images": [
    "img/lyft-6a03c5-1.jpg"
   ],
   "tags": [
    "empty state",
    "history",
    "tabs"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Lyft — tab All, Personal, Business, Family; \"No rides yet\", mời đi chuyến đầu, không có nút hành động"
   ]
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Tìm lại chuyến, xử lý nhanh",
    "text": "Tìm đúng chuyến cũ, **đối chiếu tiền** đã trả, rồi đặt lại hoặc **báo sự cố** mà không phải kể lại từ đầu.",
    "shots": [
     "0:2",
     "1:5",
     "2:3"
    ]
   },
   {
    "name": "Mở lịch sử",
    "text": "inDrive: menu bên. Careem: Activities chung mọi dịch vụ. Bolt: đi qua trang Help.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Chọn đúng chuyến",
    "text": "Dòng có ngày giờ, điểm đến, giá, nhãn huỷ.",
    "shots": [
     "0:2",
     "1:1",
     "2:2"
    ]
   },
   {
    "name": "Xem chi tiết",
    "text": "Lộ trình, tài xế, xe, các dòng tiền.",
    "shots": [
     "0:3",
     "0:4",
     "1:2",
     "1:4"
    ]
   },
   {
    "name": "Hành động sau chuyến",
    "text": "inDrive: Repeat ride, Return route. Careem: Report a problem. Bolt: chọn loại sự cố.",
    "shots": [
     "0:3",
     "1:5",
     "2:3"
    ]
   },
   {
    "name": "Gửi và nhận xác nhận",
    "text": "Không app nào có màn gửi xong hay mã ticket trong ảnh.",
    "tone": "gap"
   }
  ],
  "schools": [
   {
    "name": "Lịch sử là trung tâm, nhiều nút tắt",
    "items": [
     0
    ],
    "cells": {
     "Tính năng": {
      "name": "Đặt lại và chiều về",
      "text": "**Repeat ride**, **Return route**, Receipt, Support ngay trong chi tiết.",
      "shots": [
       "0:3"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Một mục riêng trong menu",
      "text": "Request history là mục riêng, không lẫn với trợ giúp.",
      "shots": [
       "0:1"
      ]
     },
     "Logic xử lý": {
      "name": "Chuyến huỷ vẫn đủ chi tiết",
      "text": "Chuyến huỷ giữ tài xế, biển số, nút gọi; bỏ nút Receipt.",
      "shots": [
       "0:5"
      ]
     }
    }
   },
   {
    "name": "Hoạt động gộp, trợ giúp gắn chuyến",
    "items": [
     1
    ],
    "cells": {
     "Tính năng": {
      "name": "Thanh toán tách nguồn",
      "text": "Paid with chia **Careem Pay và thẻ** kèm số tiền mỗi nguồn.",
      "shots": [
       "1:2"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Siêu app, mọi giao dịch một chỗ",
      "text": "Chuyến xe nằm chung với đồ ăn, chuyển tiền; có tab lọc Rides.",
      "shots": [
       "1:1"
      ]
     },
     "Logic xử lý": {
      "name": "Trợ giúp ngay trong chi tiết",
      "text": "**Get help with this ride** và Report a problem gắn sẵn với chuyến đang xem.",
      "shots": [
       "1:2",
       "1:5"
      ]
     }
    }
   },
   {
    "name": "Trợ giúp trước, chọn chuyến sau",
    "items": [
     2
    ],
    "cells": {
     "Tính năng": {
      "name": "Danh mục sự cố có sẵn",
      "text": "Ride issues liệt kê 7 loại sự cố thường gặp.",
      "shots": [
       "2:3"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Đi từ trang Help",
      "text": "Vào How can we help?, chọn chuyến gần đây hoặc Select an older ride.",
      "shots": [
       "2:1",
       "2:2"
      ]
     },
     "Logic xử lý": {
      "name": "Tự giải quyết trước",
      "text": "Đẩy bài hướng dẫn, hỏi **Does this information solve your issue?** trước khi gặp người.",
      "shots": [
       "2:6"
      ]
     }
    }
   },
   {
    "name": "Form báo sự cố một màn, chọn loại bằng chip",
    "items": [
     3,
     4,
     5,
     6
    ],
    "cells": {
     "Tính năng": {
      "name": "Mô tả, loại, ảnh trên một màn",
      "text": "Waymo: ô mô tả, **chip loại sự cố**, thêm ảnh, nút Submit. Lime (xe điện) đánh số chip khớp hình xe.",
      "shots": [
       "3:1",
       "4:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Nói trước giới hạn ảnh",
      "text": "7-Eleven (bán lẻ) ghi rõ **tối đa 1 ảnh**, dung lượng, định dạng ngay dưới ô tải ảnh.",
      "shots": [
       "5:1"
      ],
      "refs": [
       2
      ]
     },
     "Logic xử lý": {
      "name": "Gửi xong có mã và bước tiếp",
      "text": "Turo (thuê xe): màn Thank you có **mã sự cố**, phản hồi trong 24 giờ, nút Done.",
      "shots": [
       "6:1"
      ],
      "refs": [
       2
      ]
     }
    }
   },
   {
    "name": "Lịch sử trống, nói chỗ này sẽ có gì",
    "items": [
     7,
     8
    ],
    "cells": {
     "Tính năng": {
      "name": "Có lối đặt chuyến",
      "text": "Freenow đặt nút **New booking** ngay trên phần lịch sử trống.",
      "shots": [
       "7:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Một câu giải thích",
      "text": "Lyft: \"No rides yet\", mời đi chuyến đầu; Freenow: \"Your previous trips will be here\".",
      "shots": [
       "8:1",
       "7:1"
      ]
     },
     "Logic xử lý": {
      "name": "Giữ tab lọc khi trống",
      "text": "Lyft vẫn hiện các tab All, Personal, Business, Family dù chưa có chuyến.",
      "shots": [
       "8:1"
      ]
     }
    }
   }
  ],
  "overview": [
   {
    "name": "Chi tiết chuyến là nơi hành động",
    "text": "Cả ba gom lộ trình, tài xế, tiền và lối trợ giúp vào một trang chi tiết; khác nhau ở chỗ bắt đầu từ lịch sử hay từ trang Help.",
    "shots": [
     "0:3",
     "1:5",
     "2:1"
    ]
   },
   {
    "name": "Dòng lịch sử đủ để nhận ra",
    "text": "inDrive cho **ngày giờ, đón → đến, giá, nhãn huỷ** trên một dòng: nhận ra chuyến mà không phải nhớ.",
    "shots": [
     "0:2"
    ],
    "refs": [
     1
    ],
    "tone": "do"
   },
   {
    "name": "Đặt lại một chạm",
    "text": "inDrive có **Repeat ride** và **Return route** ngay trong chi tiết, kể cả chuyến đã huỷ.",
    "shots": [
     "0:3",
     "0:5"
    ],
    "tone": "do"
   },
   {
    "name": "Sự cố gắn sẵn chuyến",
    "text": "Careem đặt **Report a problem** cuối trang chi tiết: không phải chọn lại chuyến.",
    "shots": [
     "1:5"
    ],
    "refs": [
     3
    ],
    "tone": "do"
   },
   {
    "name": "Lịch sử lẫn giao dịch khác",
    "text": "Careem trộn chuyến xe với đồ ăn, chuyển tiền: tìm chuyến chậm hơn nếu không bấm tab Rides.",
    "shots": [
     "1:1"
    ],
    "refs": [
     4
    ],
    "tone": "dont"
   },
   {
    "name": "Nút xoá đỏ quá nổi",
    "text": "inDrive để **Remove from history** to và đỏ cuối trang, nổi hơn cả Support.",
    "shots": [
     "0:4",
     "0:6"
    ],
    "tone": "dont"
   },
   {
    "name": "Bài dài thay cho hỗ trợ",
    "text": "Bolt dẫn vào bài chữ dài rồi mới hỏi Yes/No; người đang bực khó đọc hết.",
    "shots": [
     "2:5",
     "2:6"
    ],
    "tone": "dont"
   }
  ],
  "steps": [
   {
    "name": "Vào lịch sử",
    "cells": {
     "0": {
      "name": "Mục Request history",
      "text": "Menu bên, mục thứ hai.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Activities nhiều tab",
      "text": "Tab All mặc định, có tab Rides.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Từ trang Help",
      "text": "Chỉ thấy 2 chuyến gần đây, còn lại qua Select an older ride.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Danh sách chuyến",
    "cells": {
     "0": {
      "name": "Dòng đủ thông tin",
      "text": "**Ngày giờ, đón → đến, giá**, chip You cancelled, Delivery.",
      "shots": [
       "0:2"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Tên chuyến và giá",
      "text": "Ride to Home, Hala Taxi, giá; nhóm theo ngày; không có điểm đón.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Điểm đến và giá",
      "text": "Nhóm theo tháng, chuyến huỷ hiện Cancelled thay giá.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Chi tiết chuyến",
    "cells": {
     "0": {
      "name": "Bản đồ, tài xế, nút",
      "text": "Bản đồ A–B, giờ đón trả, phút và km, tài xế, xe.",
      "shots": [
       "0:3"
      ]
     },
     "1": {
      "name": "Thanh toán trước, lộ trình sau",
      "text": "Payment summary và Paid with ở trên; lộ trình, Captain có sao, biển số ở dưới.",
      "shots": [
       "1:2",
       "1:4",
       "1:5"
      ]
     }
    }
   },
   {
    "name": "Đặt lại",
    "cells": {
     "0": {
      "name": "Repeat ride, Return route",
      "text": "Hai nút tròn cạnh Receipt và Support.",
      "shots": [
       "0:3"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Không thấy nút đặt lại",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không thấy nút đặt lại",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Báo sự cố",
    "cells": {
     "0": {
      "name": "Nút Support",
      "text": "Có nút Support nhưng flow dừng ở đó.",
      "shots": [
       "0:3"
      ]
     },
     "1": {
      "name": "Report a problem",
      "text": "Khối Need help with this ride: báo sự cố hoặc vào help center.",
      "shots": [
       "1:5"
      ]
     },
     "2": {
      "name": "Chọn loại sự cố",
      "text": "Ride issues: 7 lựa chọn, có **Price higher than expected** và **Other**.",
      "shots": [
       "2:3"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Gửi và xác nhận",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy form và màn gửi xong.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy form và màn gửi xong.",
      "tone": "gap"
     },
     "2": {
      "name": "Hỏi đã giải quyết chưa",
      "text": "Sau bài hướng dẫn hỏi YES / NO; không thấy form hay mã ticket.",
      "shots": [
       "2:6"
      ]
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Tìm lại chuyến nhanh",
    "cells": {
     "0": {
      "name": "Nhận ra ngay trên dòng",
      "text": "Có cả **điểm đón và điểm đến**, giờ cụ thể.",
      "shots": [
       "0:2"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Phải lọc tab Rides",
      "text": "Mặc định lẫn giao dịch khác.",
      "shots": [
       "1:1"
      ],
      "refs": [
       4
      ]
     },
     "2": {
      "name": "Thêm một bước",
      "text": "Chuyến cũ nằm sau link Select an older ride.",
      "shots": [
       "2:1",
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Chi tiết giá đối chiếu được",
    "cells": {
     "0": {
      "name": "Chỉ Fare và Total",
      "text": "Không tách phí, khuyến mãi; không ghi phương thức ngoài icon tiền mặt.",
      "shots": [
       "0:4"
      ]
     },
     "1": {
      "name": "Tách nguồn trả tiền",
      "text": "Ride fare mở rộng được, Paid with **chia ví và thẻ**.",
      "shots": [
       "1:2"
      ],
      "tone": "do"
     },
     "2": {
      "name": "Chỉ có giá tổng",
      "text": "Danh sách chỉ hiện tổng; không có màn chi tiết trong ảnh.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Đường đến báo sự cố",
    "cells": {
     "0": {
      "name": "Một chạm từ chi tiết",
      "text": "Nút Support cạnh Repeat ride.",
      "shots": [
       "0:3"
      ]
     },
     "1": {
      "name": "Gắn với chuyến đang xem",
      "text": "Get help with this ride ở đầu và Report a problem ở cuối.",
      "shots": [
       "1:2",
       "1:5"
      ],
      "refs": [
       3
      ]
     },
     "2": {
      "name": "Từ Help, có danh mục",
      "text": "Chọn chuyến rồi chọn loại sự cố; dễ lạc sang bài FAQ.",
      "shots": [
       "2:3",
       "2:4"
      ],
      "refs": [
       4
      ]
     }
    }
   },
   {
    "name": "Đặt lại",
    "cells": {
     "0": {
      "name": "Có cả chiều về",
      "text": "Repeat ride và **Return route**.",
      "shots": [
       "0:3",
       "0:5"
      ],
      "refs": [
       5
      ],
      "tone": "do"
     },
     "1": {
      "name": "Không thấy",
      "text": "Không có trong ảnh.",
      "tone": "gap"
     },
     "2": {
      "name": "Không thấy",
      "text": "Không có trong ảnh.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Trạng thái chuyến huỷ",
    "cells": {
     "0": {
      "name": "Chip You cancelled",
      "text": "Nói rõ **ai huỷ**, trên cả danh sách và chi tiết.",
      "shots": [
       "0:2",
       "0:5"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     },
     "1": {
      "name": "Không thấy chuyến huỷ",
      "text": "Chỉ thấy chuyến đặt trước có Cancel ride.",
      "shots": [
       "1:3"
      ]
     },
     "2": {
      "name": "Chữ Cancelled thay giá",
      "text": "Không rõ ai huỷ.",
      "shots": [
       "2:1",
       "2:2"
      ],
      "refs": [
       2
      ]
     }
    }
   }
  ],
  "states": [
   {
    "name": "Chuyến hoàn thành",
    "cells": {
     "0": {
      "name": "Đủ tiền và lộ trình",
      "text": "Total paid, giờ trả khách.",
      "shots": [
       "0:4"
      ]
     },
     "1": {
      "name": "Giờ trả và hoàn tiền",
      "text": "Drop-off on…, banner tiền về ví.",
      "shots": [
       "1:2",
       "1:4"
      ]
     },
     "2": {
      "name": "Giá trên dòng",
      "text": "Chỉ thấy ở danh sách.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Chuyến đã huỷ",
    "cells": {
     "0": {
      "name": "0 phút, 0 km, 0 đồng",
      "text": "Bỏ Receipt, giữ Support và Repeat ride.",
      "shots": [
       "0:5",
       "0:6"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Nhãn Cancelled",
      "text": "Trên dòng, không thấy chi tiết.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Không tìm được tài xế",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Cần research thêm.",
      "tone": "gap"
     },
     "1": {
      "name": "Chờ gán tài xế",
      "text": "Captain **To be assigned**, giá là ước tính.",
      "shots": [
       "1:6"
      ],
      "refs": [
       2
      ]
     },
     "2": {
      "name": "Có loại Ride did not happen",
      "text": "Chỉ là lựa chọn sự cố, không phải trạng thái chuyến.",
      "shots": [
       "2:3"
      ]
     }
    }
   },
   {
    "name": "Lịch sử rỗng",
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
     },
     "7": {
      "name": "Icon + câu + nút đặt",
      "text": "\"No past trips yet\", nút New booking ở trên.",
      "shots": [
       "7:1"
      ],
      "tone": "do"
     },
     "8": {
      "name": "Chỉ có chữ",
      "text": "\"No rides yet\", không có nút hành động.",
      "shots": [
       "8:1"
      ]
     }
    }
   },
   {
    "name": "Hết hạn báo sự cố",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy giới hạn thời gian.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy giới hạn thời gian.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy giới hạn thời gian.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Gửi sự cố xong",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy mã ticket.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy mã ticket.",
      "tone": "gap"
     },
     "2": {
      "name": "Có Inbox ca hỗ trợ",
      "text": "Support cases > Inbox xem các chat đang mở; không thấy mã ticket.",
      "shots": [
       "2:1"
      ]
     },
     "6": {
      "name": "Mã sự cố + bước tiếp",
      "text": "App thuê xe: mã sự cố, hẹn phản hồi 24 giờ, thông tin liên hệ đã lưu.",
      "shots": [
       "6:1"
      ],
      "refs": [
       2
      ]
     }
    }
   },
   {
    "name": "Đang điền form sự cố",
    "cells": {
     "3": {
      "name": "Chip chọn nhiều + ảnh",
      "text": "Ô mô tả gắn giờ chuyến, chip loại, ảnh đã thêm.",
      "shots": [
       "3:1"
      ]
     },
     "4": {
      "name": "Ảnh đã chụp",
      "text": "Ô ảnh hiện ảnh vừa chụp và nút chụp thêm.",
      "shots": [
       "4:1"
      ]
     },
     "5": {
      "name": "Nút gửi mờ khi thiếu",
      "text": "Ảnh ghi \"(Required)\", nút Submit mờ.",
      "shots": [
       "5:1"
      ]
     }
    }
   }
  ],
  "apply": [
   {
    "name": "Dòng lịch sử theo inDrive",
    "text": "SCR-08 mỗi dòng: **ngày giờ, đón → đến, loại xe, giá, chip trạng thái** (Hoàn thành / Đã huỷ / Không tìm được).",
    "shots": [
     "0:2"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Ghi rõ ai huỷ",
    "text": "Chip \"Bạn đã huỷ\" / \"Tài xế huỷ\" / \"Không tìm được xe\", giá 0 đ, ẩn Biên lai.",
    "shots": [
     "0:5"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Đặt lại ngay trong chi tiết",
    "text": "Nút **Đặt lại** cho mọi chuyến, kể cả chuyến huỷ; cân nhắc thêm \"Chiều về\".",
    "shots": [
     "0:3"
    ],
    "refs": [
     5
    ]
   },
   {
    "name": "Tách từng dòng tiền",
    "text": "Cước, phụ phí, khuyến mãi, tổng, và **phương thức thanh toán** từng nguồn như Careem.",
    "shots": [
     "1:2"
    ]
   },
   {
    "name": "Báo sự cố gắn chuyến",
    "text": "Nút Báo sự cố trong chi tiết dẫn thẳng tới danh mục loại sự cố như Bolt, không bắt chọn lại chuyến; quá 7 ngày đổi thành hotline.",
    "shots": [
     "1:5",
     "2:3"
    ],
    "refs": [
     3,
     4
    ]
   },
   {
    "name": "Xác nhận có mã ticket",
    "text": "MSG-32 phải hiện **mã yêu cầu**, thời gian phản hồi và chỗ xem lại, như màn Thank you của Turo (app thuê xe) và Inbox của Bolt.",
    "shots": [
     "6:1",
     "2:1"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Hạ nút xoá lịch sử",
    "text": "Không để nút xoá đỏ nổi hơn Hỗ trợ; nếu có thì cần hỏi xác nhận.",
    "shots": [
     "0:4"
    ]
   },
   {
    "name": "Form sự cố một màn theo Waymo",
    "text": "Chip 5 loại của BR-42 (Sai giá, Quên đồ, An toàn, Thái độ, Khác), ô mô tả có đếm 500 ký tự, ô ảnh ghi rõ **tối đa 3 ảnh**; nút Gửi mờ tới khi chọn loại.",
    "shots": [
     "3:1",
     "5:1"
    ],
    "refs": [
     3
    ]
   },
   {
    "name": "Lịch sử trống có nút Đặt xe",
    "text": "SCR-08 trống: một câu \"Chuyến của bạn sẽ hiện ở đây\" và nút Đặt xe, như Freenow.",
    "shots": [
     "7:1",
     "8:1"
    ],
    "tone": "do"
   }
  ],
  "sources": [
   {
    "title": "NN/g – Memory Recognition and Recall in User Interfaces",
    "url": "https://www.nngroup.com/articles/recognition-and-recall/"
   },
   {
    "title": "NN/g – Visibility of System Status",
    "url": "https://www.nngroup.com/articles/visibility-system-status/"
   },
   {
    "title": "NN/g – Progressive Disclosure",
    "url": "https://www.nngroup.com/articles/progressive-disclosure/"
   },
   {
    "title": "Laws of UX – Hick’s Law",
    "url": "https://lawsofux.com/hicks-law/"
   },
   {
    "title": "Laws of UX – Jakob’s Law",
    "url": "https://lawsofux.com/jakobs-law/"
   }
  ],
  "written": "2026-12-22"
 }
});
