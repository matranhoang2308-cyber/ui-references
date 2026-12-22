REF_LOAD({
 "kind": "patterns",
 "slug": "ride-share-trip",
 "title": "Đặt xe: trang xem hành trình",
 "items": [
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "web",
   "owner": "Uber Eats",
   "name": "Trang web theo dõi đơn",
   "url": "https://mobbin.com/screens/085c4e58-280f-4a6b-8039-0f81976873c6",
   "images": [
    "img/uber-eats-377387-1.jpg"
   ],
   "tags": [
    "live tracking",
    "eta",
    "web"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Uber Eats — web giao đồ ăn: \"Heading your way\", giờ tới dự kiến và muộn nhất, thanh tiến trình, mã PIN, tên tài xế và xe, bản đồ có \"7 min away\", QR mời theo dõi trên điện thoại"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "web",
   "owner": "DoorDash",
   "name": "Trang theo dõi có link chia sẻ",
   "url": "https://mobbin.com/screens/8db8da5b-1a54-4779-9d93-bb8c8432d505",
   "images": [
    "img/doordash-470509-1.jpg"
   ],
   "tags": [
    "live tracking",
    "share link",
    "web"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "DoorDash — web giao đồ ăn: các bước có icon, giờ cập nhật, người giao, khối \"gửi link cho người nhận để theo dõi, không cần tài khoản\", nút Copy link và Text me the link"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "web",
   "owner": "sweetgreen",
   "name": "Trang web đơn đang giao",
   "url": "https://mobbin.com/screens/be8680ba-9bc3-4adf-a1a7-ffcbc8d4fbd6",
   "images": [
    "img/sweetgreen-5136e1-1.jpg"
   ],
   "tags": [
    "live tracking",
    "progress",
    "web"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "sweetgreen — web giao đồ ăn: \"Order out for delivery\", khung giờ tới, thanh 4 bước có nhãn, tên người giao, nút Contact courier, địa chỉ giao"
   ]
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Biết người thân đang ở đâu",
    "text": "Người nhận link mở trên trình duyệt, **không cài app**, nhìn một lần là biết xe ở đâu, ai chở, bao giờ tới. Lưu ý: cả 3 ảnh là **trang web theo dõi đơn giao đồ ăn**, Mobbin không có trang chia sẻ chuyến xe nào.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Đọc trạng thái và giờ tới",
    "text": "Tiêu đề to nói đang ở bước nào (\"Heading your way\", \"Picking up your order\", \"Order out for delivery\") kèm giờ tới.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Xem tiến trình",
    "text": "Thanh chia đoạn (Uber Eats) hoặc stepper 4 bước (DoorDash có icon, sweetgreen có nhãn chữ).",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Nhìn vị trí trên bản đồ",
    "text": "Uber Eats và DoorDash vẽ xe + đường đi; sweetgreen chỉ có ghim, bản đồ thu nhỏ cả vùng.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Biết ai chở, liên hệ",
    "text": "Tên tài xế rút gọn và nút gọi/nhắn; chỉ Uber Eats có hãng xe.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   }
  ],
  "schools": [
   {
    "name": "Bản đồ phủ màn, thẻ nổi gọn",
    "items": [
     0
    ],
    "cells": {
     "Tính năng": {
      "name": "Xe, đường đi, phút còn lại",
      "text": "Icon xe trên đường vẽ đậm, nhãn **\"7 min away\"** ngay điểm đến; thẻ có giờ dự kiến và **giờ muộn nhất**.",
      "shots": [
       "0:1"
      ],
      "refs": [
       1
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Một câu nói ai, xe gì",
      "text": "\"**Ian is in a Kia Sportage**\": tên tài xế và hãng xe gộp một dòng dễ đọc.",
      "shots": [
       "0:1"
      ]
     },
     "Logic xử lý": {
      "name": "Web là bước đệm sang app",
      "text": "Khối \"Follow on your phone\" có **QR tải app** để nhận cập nhật trực tiếp.",
      "shots": [
       "0:1"
      ]
     }
    }
   },
   {
    "name": "Bảng bên phải, chia link cho người nhận",
    "items": [
     1
    ],
    "cells": {
     "Tính năng": {
      "name": "Gửi link theo dõi",
      "text": "Khối nói rõ người nhận **không cần tài khoản**; nút Copy link và Text me the link.",
      "shots": [
       "1:1"
      ],
      "tone": "do"
     },
     "Cách tiếp cận người dùng": {
      "name": "Stepper icon + câu giải thích",
      "text": "4 icon (DoorDash, cửa hàng, xe, nhà) rồi một câu nói rõ đang làm gì.",
      "shots": [
       "1:1"
      ],
      "refs": [
       2
      ]
     },
     "Logic xử lý": {
      "name": "Giờ tới có nhãn cập nhật",
      "text": "Nhãn **\"Updated time\"** cạnh khung giờ 8:16–8:31 AM báo giờ đã đổi.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ]
     }
    }
   },
   {
    "name": "Chữ dẫn dắt, bản đồ phụ",
    "items": [
     2
    ],
    "cells": {
     "Tính năng": {
      "name": "Stepper có nhãn chữ",
      "text": "Received, Preparing, Ready for courier, Delivering: đọc là hiểu không cần icon.",
      "shots": [
       "2:1"
      ],
      "refs": [
       2
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Tiêu đề rất to",
      "text": "\"Order out for delivery\" chiếm đầu bảng, khung giờ ngay dưới.",
      "shots": [
       "2:1"
      ]
     },
     "Logic xử lý": {
      "name": "Bản đồ không thấy người giao",
      "text": "Bản đồ thu nhỏ cả vùng, chỉ có 2 ghim, **không thấy đường đi hay vị trí người giao**.",
      "shots": [
       "2:1"
      ],
      "tone": "dont"
     }
    }
   }
  ],
  "overview": [
   {
    "name": "Chỉ có tham khảo gần đúng",
    "text": "Cả 3 là **trang web theo dõi giao đồ ăn** của chính người đặt, không phải trang người thân mở từ link chuyến xe. Học bố cục và cách báo trạng thái, không học phần riêng của giao đồ ăn (PIN, món, điểm thưởng).",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Bản đồ + bảng thông tin",
    "text": "Cả 3 chia màn thành **bản đồ lớn** và **một bảng** trạng thái, quen thuộc với người đã dùng app gọi xe.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ],
    "refs": [
     4
    ]
   },
   {
    "name": "Trạng thái + giờ tới ở đầu",
    "text": "Câu trạng thái to và giờ tới luôn ở đầu bảng, kèm tiến trình.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ],
    "refs": [
     1,
     2
    ],
    "tone": "do"
   },
   {
    "name": "Link theo dõi không cần tài khoản",
    "text": "DoorDash ghi rõ người nhận link **không cần tài khoản**: đúng ý trang chia sẻ của DE05.",
    "shots": [
     "1:1"
    ],
    "tone": "do"
   },
   {
    "name": "Lộ tên đầy đủ và số điện thoại",
    "text": "DoorDash hiện **họ tên + số điện thoại** người nhận; sweetgreen hiện **địa chỉ đầy đủ + mã đơn**. Trang chia sẻ không được làm vậy (BR-28).",
    "shots": [
     "1:1",
     "2:1"
    ],
    "refs": [
     3
    ],
    "tone": "dont"
   },
   {
    "name": "Không có biển số, màu xe",
    "text": "Uber Eats có hãng xe nhưng **không có biển số, màu xe**; 2 app còn lại không có gì về xe.",
    "shots": [
     "0:1",
     "1:1",
     "2:1"
    ]
   }
  ],
  "steps": [
   {
    "name": "Trạng thái và giờ tới",
    "cells": {
     "0": {
      "name": "Giờ dự kiến + muộn nhất",
      "text": "Estimated arrival 7:45 PM, **Latest arrival by 8:15 PM** có icon giải thích.",
      "shots": [
       "0:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Khung giờ có nhãn cập nhật",
      "text": "Updated time 8:16–8:31 AM.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ]
     },
     "2": {
      "name": "Khung giờ",
      "text": "Estimated delivery 4:50pm–5:00pm.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Tiến trình",
    "cells": {
     "0": {
      "name": "Thanh chia đoạn",
      "text": "5 đoạn, không có nhãn: biết **đã đi bao xa** nhưng không biết bước tên gì.",
      "shots": [
       "0:1"
      ],
      "refs": [
       2
      ]
     },
     "1": {
      "name": "4 icon + câu mô tả",
      "text": "Icon không chữ, câu bên dưới bù nghĩa.",
      "shots": [
       "1:1"
      ],
      "refs": [
       2
      ]
     },
     "2": {
      "name": "4 bước có nhãn",
      "text": "Nhãn chữ dưới từng chấm, rõ nhất trong 3 app.",
      "shots": [
       "2:1"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Vị trí trên bản đồ",
    "cells": {
     "0": {
      "name": "Xe + đường + phút",
      "text": "Icon xe hình ô tô, đường đi đậm, nhãn **7 min away** ở điểm đến.",
      "shots": [
       "0:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Ghim xe + đường + nhà",
      "text": "Ghim đỏ có icon xe, đường tới cửa hàng, ghim nhà.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Chỉ 2 ghim",
      "text": "Không thấy người giao, không có đường đi.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Thông tin tài xế và xe",
    "cells": {
     "0": {
      "name": "Tên + hãng xe",
      "text": "\"Ian is in a Kia Sportage\", có ô ảnh tài xế; **không có biển số, màu**.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Tên rút gọn",
      "text": "Your Dasher JOSHUA L, không có thông tin xe.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Tên rút gọn",
      "text": "\"Pablo R. is on the way\", không có thông tin xe.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Liên hệ",
    "cells": {
     "0": {
      "name": "Gọi + nhắn",
      "text": "Call Ian (số bị che trong ảnh), nút Send a message.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Icon gọi + chat",
      "text": "2 icon tròn cạnh tên Dasher.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Nút Contact courier",
      "text": "Nút xanh to, một việc.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Chia sẻ cho người khác",
    "cells": {
     "0": {
      "name": "QR mời tải app",
      "text": "Không chia sẻ cho người khác, chỉ mời chính mình theo dõi trên điện thoại.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Copy link / Text link",
      "text": "Câu giải thích người nhận xem được gì, **không cần tài khoản**.",
      "shots": [
       "1:1"
      ],
      "tone": "do"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy chức năng chia sẻ.",
      "tone": "gap"
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Thấy ngay xe ở đâu",
    "cells": {
     "0": {
      "name": "Rõ nhất",
      "text": "Xe, đường đi và **phút còn lại** cùng trên bản đồ.",
      "shots": [
       "0:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Rõ",
      "text": "Ghim xe nổi màu đỏ, đường đi đậm.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ]
     },
     "2": {
      "name": "Không thấy",
      "text": "Bản đồ quá rộng, không có vị trí người giao.",
      "shots": [
       "2:1"
      ],
      "refs": [
       1
      ],
      "tone": "dont"
     }
    }
   },
   {
    "name": "Nhận ra đúng xe",
    "cells": {
     "0": {
      "name": "Có hãng xe",
      "text": "Kia Sportage; thiếu biển số và màu.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Không có",
      "text": "Chỉ có tên người giao.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Không có",
      "text": "Chỉ có tên người giao.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Hiểu tiến trình",
    "cells": {
     "0": {
      "name": "Thanh không nhãn",
      "text": "Thấy mức hoàn thành, không biết tên bước.",
      "shots": [
       "0:1"
      ],
      "refs": [
       2
      ]
     },
     "1": {
      "name": "Icon + câu",
      "text": "Câu mô tả bù cho icon.",
      "shots": [
       "1:1"
      ],
      "refs": [
       2
      ]
     },
     "2": {
      "name": "Nhãn từng bước",
      "text": "Đọc là hiểu.",
      "shots": [
       "2:1"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Bảo vệ thông tin cá nhân",
    "cells": {
     "0": {
      "name": "Tên rút gọn",
      "text": "Chỉ tên \"Ian\", số gọi bị che trong ảnh.",
      "shots": [
       "0:1"
      ],
      "refs": [
       3
      ]
     },
     "1": {
      "name": "Lộ họ tên + SĐT",
      "text": "Khối Gift Details hiện **Sam Lee (650) 213-7379**.",
      "shots": [
       "1:1"
      ],
      "refs": [
       3
      ],
      "tone": "dont"
     },
     "2": {
      "name": "Lộ địa chỉ + mã đơn",
      "text": "Địa chỉ đầy đủ, số căn hộ, mã đơn ngay trên trang.",
      "shots": [
       "2:1"
      ],
      "refs": [
       3
      ]
     }
    }
   },
   {
    "name": "Gọn cho người chỉ xem",
    "cells": {
     "0": {
      "name": "Có khối phụ",
      "text": "Thẻ hướng dẫn giao hàng, PIN, QR: không cần cho người thân.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Nhiều khối phụ",
      "text": "Thiệp quà, danh sách món, giá.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Nhiều khối phụ",
      "text": "Banner điểm thưởng, menu tài khoản, món đã đặt.",
      "shots": [
       "2:1"
      ]
     }
    }
   }
  ],
  "states": [
   {
    "name": "Đang cập nhật vị trí",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Ảnh tĩnh, không thấy cách báo vị trí vừa cập nhật.",
      "tone": "gap"
     },
     "1": {
      "name": "Nhãn Updated time",
      "text": "Chỉ báo giờ tới đã cập nhật, không có giờ cập nhật vị trí.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ]
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Đang tải / mất kết nối",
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
     }
    }
   },
   {
    "name": "Đã tới nơi / kết thúc",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy màn đã giao.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy màn đã giao.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy màn đã giao.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Link hết hạn (MSG-23)",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy trang link hết hạn.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy trang link hết hạn.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy trang link hết hạn.",
      "tone": "gap"
     }
    }
   }
  ],
  "apply": [
   {
    "name": "Bản đồ lớn + một thẻ",
    "text": "Desktop: thẻ nổi trái như Uber Eats; mobile: bản đồ trên, thẻ dưới. Không header tài khoản, không menu.",
    "shots": [
     "0:1",
     "1:1"
    ],
    "refs": [
     4
    ]
   },
   {
    "name": "Đầu thẻ: trạng thái + ETA",
    "text": "Câu to \"Tài xế đang chở [tên hiển thị]\" và **ETA**, thêm nhãn phút còn lại ở điểm đến trên bản đồ.",
    "shots": [
     "0:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Một dòng nhận ra xe",
    "text": "Mẫu câu Uber Eats, thêm đủ dữ liệu DE05: \"Anh Minh · Toyota Vios trắng · **51A-123.45**\"; biển số in đậm to nhất.",
    "shots": [
     "0:1"
    ],
    "tone": "do"
   },
   {
    "name": "Ghi giờ cập nhật vị trí",
    "text": "Dòng nhỏ \"Cập nhật 5 giây trước\" chạy theo chu kỳ 10 giây, để người xem biết vị trí còn mới.",
    "shots": [
     "1:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Chỉ tên hiển thị, không SĐT",
    "text": "Không hiện số điện thoại, họ tên đầy đủ, địa chỉ nhà hay mã chuyến như DoorDash, sweetgreen (BR-28).",
    "shots": [
     "1:1",
     "2:1"
    ],
    "refs": [
     3
    ],
    "tone": "dont"
   },
   {
    "name": "Trang hết hạn riêng",
    "text": "Link hết hạn thì bỏ bản đồ, chỉ hiện **MSG-23**: \"Chuyến đi đã kết thúc. Đường link này không còn hiệu lực\"; không có ảnh tham khảo, phải tự thiết kế.",
    "refs": [
     5
    ]
   }
  ],
  "sources": [
   {
    "title": "NN/g – Visibility of System Status",
    "url": "https://www.nngroup.com/articles/visibility-system-status/"
   },
   {
    "title": "NN/g – Status Trackers and Progress Updates",
    "url": "https://www.nngroup.com/articles/status-tracker-progress-update/"
   },
   {
    "title": "NN/g – Privacy and Security",
    "url": "https://www.nngroup.com/articles/privacy-and-security/"
   },
   {
    "title": "Laws of UX – Jakob's Law",
    "url": "https://lawsofux.com/jakobs-law/"
   },
   {
    "title": "NN/g – Error-Message Guidelines",
    "url": "https://www.nngroup.com/articles/error-message-guidelines/"
   }
  ],
  "written": "2026-12-22"
 }
});
