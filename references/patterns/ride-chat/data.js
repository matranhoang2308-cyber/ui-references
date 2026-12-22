REF_LOAD({
 "kind": "patterns",
 "slug": "ride-chat",
 "title": "Đặt xe: nhắn tin với tài xế",
 "items": [
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Bolt",
   "name": "Nhắn tài xế, tin gợi ý",
   "url": "https://mobbin.com/screens/371ce83e-ec3b-4268-92f2-2fb17a3afcf2",
   "images": [
    "img/bolt-d3f397-1.jpg"
   ],
   "tags": [
    "chat",
    "quick replies",
    "translation"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Bolt — khung chat có tên, xe, biển số ở đầu, nút gọi; báo tự dịch; vạch NEW trên tin mới; 4 tin gợi ý (vẫy tay, I'm here, I'm on my way, Where are you?); nút gửi ảnh"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "inDrive",
   "name": "Nhắn tài xế, tin mẫu dạng chip",
   "url": "https://mobbin.com/screens/d33849c4-5367-46cd-90ca-1c2e2d6f2be7",
   "images": [
    "img/indrive-a23ceb-1.jpg"
   ],
   "tags": [
    "chat",
    "quick replies",
    "translation"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "inDrive — banner tự dịch, có thể sai, đóng được; tin tự động của tài xế gắn nhãn [Automessage]; 5 chip tin mẫu viền xanh"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Uber",
   "name": "Nhắn tài xế, cảnh báo an toàn",
   "url": "https://mobbin.com/screens/2fdc379c-64fa-4d31-9163-6497ed68d8eb",
   "images": [
    "img/uber-d085d7-1.jpg"
   ],
   "tags": [
    "chat",
    "quick replies",
    "privacy warning"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Uber — đầu khung chat cảnh báo không chia sẻ thông tin cá nhân; tài xế báo đang tới kèm xe; chip tin mẫu cuộn ngang trên bàn phím"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Gojek",
   "name": "Nhắn tài xế, bảng Quick chat",
   "url": "https://mobbin.com/screens/5513b798-6f47-403a-9bdd-57f07110f142",
   "images": [
    "img/gojek-4432bc-1.jpg"
   ],
   "tags": [
    "chat",
    "quick replies",
    "ads"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Gojek — banner quảng cáo ở đầu khung chat (cần tránh); tin hai thứ tiếng; bảng Quick chat gồm gửi ảnh, 5 tin mẫu, lưu tin riêng (0/2)"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Grab",
   "name": "Nhắn tài xế, gợi ý thông minh",
   "url": "https://mobbin.com/screens/072f603c-f257-4b9d-bda8-a97b35e713f3",
   "images": [
    "img/grab-809f69-1.jpg"
   ],
   "tags": [
    "chat",
    "smart suggestions",
    "translation"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Grab — tin tài xế có link See translation; bảng Smart suggestions 3 câu theo ngữ cảnh đón xe, thu gọn được"
   ]
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Hẹn được chỗ gặp tài xế",
    "text": "Lúc chờ xe, khách muốn **báo nhanh mình ở đâu** và biết tài xế tới chưa, không phải gõ nhiều, không lộ thông tin riêng.",
    "shots": [
     "0:1",
     "2:1",
     "4:1"
    ]
   },
   {
    "name": "Mở khung chat",
    "text": "Đầu khung có tên tài xế, nút gọi; Bolt và Grab thêm **tên xe**, Bolt thêm **biển số**.",
    "shots": [
     "0:1",
     "1:1",
     "2:1",
     "3:1",
     "4:1"
    ]
   },
   {
    "name": "Đọc tin tài xế",
    "text": "Tin mới tách bằng vạch (Bolt, inDrive); tin tự dịch hoặc có nút dịch (Gojek, Grab).",
    "shots": [
     "0:1",
     "1:1",
     "3:1",
     "4:1"
    ]
   },
   {
    "name": "Trả lời bằng tin mẫu",
    "text": "Mọi app có tin mẫu 3 đến 5 câu: chip (Bolt, inDrive, Uber) hoặc bảng danh sách (Gojek, Grab).",
    "shots": [
     "0:1",
     "1:1",
     "2:1",
     "3:1",
     "4:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Gõ tin hoặc gửi ảnh",
    "text": "Ô nhập ở đáy; Bolt, Gojek, Grab có **nút camera** để gửi ảnh chỗ đứng.",
    "shots": [
     "0:1",
     "3:1",
     "4:1"
    ]
   }
  ],
  "schools": [
   {
    "name": "Chip tin mẫu sát ô nhập",
    "items": [
     0,
     1,
     2
    ],
    "cells": {
     "Tính năng": {
      "name": "Chip ngắn, bấm là gửi",
      "text": "4 đến 5 câu ngắn như **I'm here, Where are you?**; Bolt có cả chip emoji vẫy tay.",
      "shots": [
       "0:1",
       "1:1",
       "2:1"
      ],
      "refs": [
       1
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Giống app nhắn tin quen",
      "text": "Bong bóng tin, ô nhập và nút gửi ở đáy như app chat thường.",
      "shots": [
       "0:1",
       "1:1",
       "2:1"
      ],
      "refs": [
       5
      ]
     },
     "Logic xử lý": {
      "name": "Chip luôn hiện",
      "text": "Chip nằm ngay trên ô nhập, Uber cho **cuộn ngang** khi bàn phím mở.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Bảng tin mẫu thu gọn được",
    "items": [
     3,
     4
    ],
    "cells": {
     "Tính năng": {
      "name": "Danh sách câu dài hơn",
      "text": "Gojek gộp **gửi ảnh + 5 câu + lưu tin riêng (0/2)**; Grab có 3 câu Smart suggestions theo tình huống đón.",
      "shots": [
       "3:1",
       "4:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Câu theo ngữ cảnh đón",
      "text": "Grab gợi ý **I don't see your vehicle** đúng lúc chờ xe.",
      "shots": [
       "4:1"
      ],
      "refs": [
       1
      ]
     },
     "Logic xử lý": {
      "name": "Có mũi tên thu gọn",
      "text": "Bảng có nút gập để nhường chỗ cho lịch sử tin.",
      "shots": [
       "3:1",
       "4:1"
      ]
     }
    }
   }
  ],
  "overview": [
   {
    "name": "Tin mẫu là lõi của chat đặt xe",
    "text": "Cả 5 app đặt tin mẫu ngay trước mắt: khách **chọn thay vì gõ** lúc đang đứng chờ.",
    "shots": [
     "0:1",
     "1:1",
     "2:1",
     "3:1",
     "4:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Đầu khung cho biết xe nào",
    "text": "Bolt ghi **tên xe + biển số** ngay đầu khung, khỏi quay lại màn chuyến.",
    "shots": [
     "0:1"
    ],
    "tone": "do"
   },
   {
    "name": "Nhắc không chia sẻ thông tin riêng",
    "text": "Uber đặt **Warning message** ở đầu chat: không gửi thông tin cá nhân.",
    "shots": [
     "2:1"
    ],
    "refs": [
     2
    ],
    "tone": "do"
   },
   {
    "name": "Quảng cáo chen vào chat",
    "text": "Gojek để banner khuyến mãi dài ở đầu khung chat, **đẩy tin tài xế xuống**.",
    "shots": [
     "3:1"
    ],
    "tone": "dont"
   },
   {
    "name": "Không thấy trạng thái gửi",
    "text": "Không app nào trong ảnh hiện đã gửi/đã đọc hay lỗi gửi.",
    "tone": "gap"
   }
  ],
  "steps": [
   {
    "name": "Đầu khung chat",
    "cells": {
     "0": {
      "name": "Tên, xe, biển số, gọi",
      "text": "Sheet phủ lên bản đồ, nút X đóng, **biển số CLY 471**.",
      "shots": [
       "0:1"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Tên, nút gọi có khiên",
      "text": "Icon điện thoại có **khiên xanh**, nhãn Driver.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Tên, nút gọi",
      "text": "Chỉ tên và nút gọi tròn, xe nằm trong tin tài xế.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Tên, nút gọi xanh",
      "text": "Bị banner quảng cáo che sát bên dưới.",
      "shots": [
       "3:1"
      ]
     },
     "4": {
      "name": "Tên, xe, nút gọi",
      "text": "Dòng phụ ghi **AION Y Plus (EV)**.",
      "shots": [
       "4:1"
      ]
     }
    }
   },
   {
    "name": "Thông báo đầu chat",
    "cells": {
     "0": {
      "name": "Báo tự dịch",
      "text": "Ô vàng: chat bằng ngôn ngữ nào cũng được dịch.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Báo tự dịch, đóng được",
      "text": "Nói rõ **kết quả có thể sai**, có nút X.",
      "shots": [
       "1:1"
      ],
      "refs": [
       3
      ]
     },
     "2": {
      "name": "Cảnh báo bảo mật",
      "text": "Không chia sẻ thông tin cá nhân hay tài khoản.",
      "shots": [
       "2:1"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     },
     "3": {
      "name": "Banner quảng cáo",
      "text": "Mã giảm giá GoRide Transit, có Dismiss.",
      "shots": [
       "3:1"
      ],
      "tone": "dont"
     }
    }
   },
   {
    "name": "Đọc tin tài xế",
    "cells": {
     "0": {
      "name": "Vạch NEW",
      "text": "Vạch chấm xanh tách tin mới, có giờ.",
      "shots": [
       "0:1"
      ],
      "refs": [
       3
      ]
     },
     "1": {
      "name": "Vạch New messages, nhãn tin tự động",
      "text": "Tin ghi **[Automessage]** để khách biết tài xế không tự gõ.",
      "shots": [
       "1:1"
      ],
      "refs": [
       3
      ],
      "tone": "do"
     },
     "2": {
      "name": "Tin báo xe kèm màu, hãng",
      "text": "Arriving now + Dark Gray Chevy Malibu.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Tin hai thứ tiếng",
      "text": "Bản gốc và bản dịch trong cùng bong bóng.",
      "shots": [
       "3:1"
      ]
     },
     "4": {
      "name": "Link See translation",
      "text": "Dịch khi bấm, có ngày và giờ.",
      "shots": [
       "4:1"
      ]
     }
    }
   },
   {
    "name": "Trả lời nhanh",
    "cells": {
     "0": {
      "name": "4 chip có nhãn",
      "text": "Nhãn **Suggested replies**, có chip emoji.",
      "shots": [
       "0:1"
      ],
      "refs": [
       1
      ]
     },
     "1": {
      "name": "5 chip viền",
      "text": "OK, I'm here, Where are you?, Hello, Waiting for you.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ]
     },
     "2": {
      "name": "Chip cuộn ngang",
      "text": "Giữ chip khi bàn phím mở, chip thứ 3 bị cắt chữ.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Bảng Quick chat",
      "text": "5 câu + **Save messages (0/2)** để lưu câu riêng.",
      "shots": [
       "3:1"
      ],
      "refs": [
       4
      ]
     },
     "4": {
      "name": "Smart suggestions",
      "text": "3 câu theo tình huống đón xe.",
      "shots": [
       "4:1"
      ],
      "refs": [
       4
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Gõ và gửi",
    "cells": {
     "0": {
      "name": "Camera + ô nhập + gửi",
      "text": "Nút gửi mờ khi ô trống.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Ô nhập + gửi",
      "text": "Không có nút ảnh.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Ô nhập + gửi",
      "text": "Nút gửi mờ khi chưa gõ.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Thêm, camera, mic",
      "text": "Có cả nút ghi âm.",
      "shots": [
       "3:1"
      ]
     },
     "4": {
      "name": "Thêm + camera",
      "text": "Không thấy nút gửi khi ô trống.",
      "shots": [
       "4:1"
      ]
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Trả lời không cần gõ",
    "cells": {
     "0": {
      "name": "4 chip",
      "text": "Đủ câu cơ bản, có câu hỏi ngược.",
      "shots": [
       "0:1"
      ],
      "refs": [
       1
      ]
     },
     "1": {
      "name": "5 chip",
      "text": "Nhiều câu nhất trong nhóm chip.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ]
     },
     "2": {
      "name": "Chip ngang",
      "text": "Phải cuộn mới thấy hết.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "5 câu + câu tự lưu",
      "text": "Khách lưu được **câu của mình**.",
      "shots": [
       "3:1"
      ],
      "tone": "do"
     },
     "4": {
      "name": "3 câu theo ngữ cảnh",
      "text": "Ít mà trúng tình huống.",
      "shots": [
       "4:1"
      ],
      "refs": [
       4
      ]
     }
    }
   },
   {
    "name": "Nhận ra đúng xe, đúng người",
    "cells": {
     "0": {
      "name": "Xe + biển số ở đầu",
      "text": "Rõ nhất, luôn thấy.",
      "shots": [
       "0:1"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Chỉ nhãn Driver",
      "text": "Không thấy thông tin xe.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Xe trong tin",
      "text": "Trôi đi khi có thêm tin.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Không thấy xe",
      "text": "Đầu khung chỉ tên và ảnh.",
      "shots": [
       "3:1"
      ]
     },
     "4": {
      "name": "Tên xe ở đầu",
      "text": "Có hãng xe, không thấy biển số.",
      "shots": [
       "4:1"
      ]
     }
    }
   },
   {
    "name": "Bảo vệ riêng tư",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy nhắc gì về số máy hay thông tin riêng.",
      "tone": "gap"
     },
     "1": {
      "name": "Nút gọi có khiên",
      "text": "Icon khiên gợi ý cuộc gọi được bảo vệ, ảnh không giải thích thêm.",
      "shots": [
       "1:1"
      ],
      "refs": [
       2
      ]
     },
     "2": {
      "name": "Cảnh báo ngay đầu",
      "text": "Câu nhắc rõ, đặt trước mọi tin.",
      "shots": [
       "2:1"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     },
     "3": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "4": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Tập trung vào việc đón",
    "cells": {
     "0": {
      "name": "Gọn",
      "text": "Chỉ chat, thấy bản đồ phía sau sheet.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Gọn",
      "text": "Banner dịch đóng được.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Gọn",
      "text": "Chỉ có cảnh báo và tin.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Quảng cáo chiếm đầu",
      "text": "Banner khuyến mãi lấn không gian tin.",
      "shots": [
       "3:1"
      ],
      "tone": "dont"
     },
     "4": {
      "name": "Gọn",
      "text": "Nền trống, gợi ý ở đáy.",
      "shots": [
       "4:1"
      ]
     }
    }
   }
  ],
  "states": [
   {
    "name": "Có tin mới",
    "cells": {
     "0": {
      "name": "Vạch NEW",
      "text": "Tách rõ tin chưa đọc.",
      "shots": [
       "0:1"
      ],
      "refs": [
       3
      ]
     },
     "1": {
      "name": "Vạch New messages",
      "text": "Tách rõ tin chưa đọc.",
      "shots": [
       "1:1"
      ],
      "refs": [
       3
      ]
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy vạch tin mới.",
      "tone": "gap"
     },
     "3": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "4": {
      "name": "Không có trong ảnh",
      "text": "Chỉ có nhãn ngày.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Đang gửi / gửi lỗi",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "3": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "4": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Giới hạn ký tự",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy bộ đếm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy bộ đếm.",
      "tone": "gap"
     },
     "3": {
      "name": "Giới hạn số câu lưu",
      "text": "Chỉ thấy giới hạn **0/2** câu tự lưu.",
      "shots": [
       "3:1"
      ],
      "refs": [
       3
      ]
     }
    }
   },
   {
    "name": "Chat đóng sau chuyến",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "3": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "4": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     }
    }
   }
  ],
  "apply": [
   {
    "name": "Mở chat dạng sheet trên SCR-05",
    "text": "Như Bolt: sheet phủ màn theo dõi chuyến, vẫn thấy bản đồ, đầu sheet có **tên, xe, biển số**, nút Gọi.",
    "shots": [
     "0:1"
    ]
   },
   {
    "name": "Chip tin mẫu tiếng Việt",
    "text": "Chip ngay trên ô nhập: **\"Tôi đang ra\", \"Tôi đứng ở cổng\"**, \"Bạn ở đâu?\"; bấm là gửi (BR-27).",
    "shots": [
     "0:1",
     "1:1"
    ],
    "refs": [
     1,
     5
    ],
    "tone": "do"
   },
   {
    "name": "Nhắc riêng tư, nói rõ số ẩn",
    "text": "Dòng đầu chat như Uber: \"Số của bạn được ẩn, không chia sẻ số thật\"; nút Gọi gắn khiên như inDrive vì gọi qua **số trung gian** (UC-07).",
    "shots": [
     "2:1",
     "1:1"
    ],
    "refs": [
     2
    ],
    "tone": "do"
   },
   {
    "name": "Bộ đếm 200 ký tự",
    "text": "Hiện bộ đếm khi gần giới hạn, chặn gửi khi quá 200 (BR-27); ảnh không có mẫu.",
    "refs": [
     3
    ]
   },
   {
    "name": "Trạng thái gửi và thử lại",
    "text": "Tin lỗi gắn icon đỏ + nút **Thử lại**, không mất nội dung đã gõ; ảnh không có mẫu.",
    "refs": [
     3
    ]
   },
   {
    "name": "Khoá chat sau 30 phút",
    "text": "Hết hạn thì ẩn nút Gọi/Nhắn, hiện dòng \"Cuộc trò chuyện đã đóng\" thay vì ô nhập trống.",
    "refs": [
     3
    ]
   },
   {
    "name": "Không quảng cáo trong chat",
    "text": "Không đặt banner khuyến mãi như Gojek trong khung chat.",
    "shots": [
     "3:1"
    ],
    "tone": "dont"
   }
  ],
  "sources": [
   {
    "title": "NN/g – Memory Recognition and Recall in User Interfaces",
    "url": "https://www.nngroup.com/articles/recognition-and-recall/"
   },
   {
    "title": "NN/g – Privacy and Security",
    "url": "https://www.nngroup.com/articles/privacy-and-security/"
   },
   {
    "title": "NN/g – Visibility of System Status",
    "url": "https://www.nngroup.com/articles/visibility-system-status/"
   },
   {
    "title": "Laws of UX – Hick's Law",
    "url": "https://lawsofux.com/hicks-law/"
   },
   {
    "title": "Laws of UX – Jakob's Law",
    "url": "https://lawsofux.com/jakobs-law/"
   }
  ],
  "written": "2026-12-22"
 }
});
