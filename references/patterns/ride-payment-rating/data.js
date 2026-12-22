REF_LOAD({
 "kind": "patterns",
 "slug": "ride-payment-rating",
 "title": "Ride payment rating",
 "items": [
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Grab",
   "name": "Đánh giá tài xế và tip sau chuyến",
   "url": "https://mobbin.com/flows/14b0bc4c-b2bd-4312-89a2-f964921adcd3",
   "images": [
    "img/grab-119a7a-1.jpg",
    "img/grab-119a7a-2.jpg",
    "img/grab-119a7a-3.jpg",
    "img/grab-119a7a-4.jpg",
    "img/grab-119a7a-5.jpg",
    "img/grab-119a7a-6.jpg",
    "img/grab-119a7a-7.jpg",
    "img/grab-119a7a-8.jpg"
   ],
   "alts": [
    "Grab — chi tiết chuyến: thẻ \"rating this ride\" 5 sao trống ở đầu, mã chuyến, tài xế, bản đồ tuyến, điểm đón/đến, thẻ Visa",
    "Grab — màn Ride completed: chọn 5 sao, hỏi \"What impressed you?\" với chip khen có icon, ô góp ý, tip Rp2.000/5.000/10.000/tự nhập, nút Submit",
    "Grab — đã chọn 3 chip khen (Great personality, Clean & Comfy, Expert navigator) có dấu tick xanh",
    "Grab — cuộn xuống: chọn thêm chip khen, gõ \"nice ride!\", khối tip và Total Rp26.300 + View details",
    "Grab — dưới khối Total có banner quảng cáo Traveloka chen giữa form, nút Submit",
    "Grab — chọn tip Rp5.000, nút đổi thành \"Submit (With Tip)\", quảng cáo video Traveloka",
    "Grab — quay lại chi tiết chuyến: thẻ Visa 5650, hồ sơ Personal, Total Rp31.300 đã cộng tip",
    "Grab — cuối chi tiết chuyến: Ride rating 5 sao Perfect, Tip Rp5.000, link Report An Issue, nút Rebook"
   ],
   "tags": [
    "ride-hailing",
    "rating",
    "tip",
    "compliments",
    "receipt"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Gojek",
   "name": "Đánh giá tài xế trong tóm tắt chuyến",
   "url": "https://mobbin.com/flows/a10e99b8-75ad-49b5-bfb6-52ae1ad4d296",
   "images": [
    "img/gojek-e9be52-1.jpg",
    "img/gojek-e9be52-2.jpg",
    "img/gojek-e9be52-3.jpg",
    "img/gojek-e9be52-4.jpg",
    "img/gojek-e9be52-5.jpg",
    "img/gojek-e9be52-6.jpg",
    "img/gojek-e9be52-7.jpg"
   ],
   "alts": [
    "Gojek — Order Summary GoCar \"Trip completed\": banner cảm ơn, 5 sao kèm chú thích \"1 is disappointing, 5 is awesome\", tài xế, nhắc quên đồ trong 6 giờ, nút Need help và Download bill",
    "Gojek — chọn 5 sao: hiện hỏi tip với 1 mức Rp1.000, chip \"What went great?\", ô lời nhắn, nút Done",
    "Gojek — chọn chip Pickup time, chip đổi sang nền xanh",
    "Gojek — chọn đủ 5 chip khen, bấm vào ô lời nhắn, bàn phím mở",
    "Gojek — gõ \"thank you\" vào ô lời nhắn cho tài xế",
    "Gojek — form đã điền: 5 sao, 5 chip khen, lời nhắn, nút Done",
    "Gojek — trang chủ: thẻ \"Stars for your booking, please\" nhắc đánh giá đơn GoFood, có nút X đóng"
   ],
   "tags": [
    "ride-hailing",
    "rating",
    "tip",
    "order-summary",
    "reminder"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Freenow",
   "name": "Đánh giá chuyến, tip và bình luận",
   "url": "https://mobbin.com/flows/6cd3246f-ea23-4027-95a2-ada2d5a8d100",
   "images": [
    "img/freenow-0828fe-1.jpg",
    "img/freenow-0828fe-2.jpg",
    "img/freenow-0828fe-3.jpg",
    "img/freenow-0828fe-4.jpg",
    "img/freenow-0828fe-5.jpg"
   ],
   "alts": [
    "Freenow — \"How was your trip?\": nút Skip, tài xế không thấy đánh giá, Total €10.80 + Price Breakdown, tip mặc định €0, 5 sao, Add a comment, nút Finish",
    "Freenow — chọn 4 sao: hiện \"Could be better\" với chip lý do (Driver behaviour, Driving, Car condition, Route taken, Price…), đã chọn 3 chip",
    "Freenow — sheet \"Write a comment\": ô trống có gợi ý ví dụ, đếm 0/200, nút Save comment",
    "Freenow — gõ \"Pleasant Ride\", đếm 13/200",
    "Freenow — quay lại màn đánh giá: bình luận \"Pleasant Ride\" hiện dưới hàng sao, nút Finish"
   ],
   "tags": [
    "ride-hailing",
    "rating",
    "tip",
    "skip",
    "price-breakdown"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Zomato",
   "name": "Thanh toán lỗi, thử lại",
   "url": "https://mobbin.com/screens/2225c0f4-21e4-4ebb-a71f-1cf8aa070700",
   "images": [
    "img/zomato-57d08b-1.jpg"
   ],
   "tags": [
    "payment failed",
    "retry",
    "refund"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Zomato — app giao đồ ăn: bảng \"Payment of ₹0.90 failed\", nói rõ nếu đã trừ tiền sẽ hoàn trong 24 giờ, nút Retry payment và Try another payment method"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "GoPay",
   "name": "Thanh toán lỗi, chưa trừ tiền",
   "url": "https://mobbin.com/screens/bfe3c74e-626b-45e9-809c-e67594c1a7d6",
   "images": [
    "img/gopay-c04b14-1.jpg"
   ],
   "tags": [
    "payment failed",
    "reassurance"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "GoPay — app ví: màn \"Payment failed\", câu trấn an \"ví chưa bị trừ tiền, thử lại sau\", nút Go back và Help"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Lyft",
   "name": "Giá chốt và thanh toán dự phòng",
   "url": "https://mobbin.com/screens/cd1c58d1-0fdf-409c-8d3e-93b49e60d83f",
   "images": [
    "img/lyft-97560c-1.jpg"
   ],
   "tags": [
    "payment",
    "fare",
    "waiting fee",
    "backup payment"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Lyft — trong chuyến: giá chốt $10.87, nói nếu thanh toán lỗi sẽ thử phương thức dự phòng, ghi luôn luật phí chờ sau 2 phút"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Careem",
   "name": "Chấm 4 sao, hỏi điều cần cải thiện",
   "url": "https://mobbin.com/screens/9e44d861-25cb-45ae-93e8-38a44a0d4fda",
   "images": [
    "img/careem-5ef8fa-1.jpg"
   ],
   "tags": [
    "rating",
    "low rating",
    "reasons"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Careem — chấm 4 sao thì hiện \"What can be improved?\" với 6 dòng lý do có mũi tên: lái nguy hiểm, điểm đón trả, xe, thái độ, chỉ đường, thanh toán"
   ]
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Trả đúng tiền, xong chuyến nhanh",
    "text": "Biết **giá cuối** đã trả, đánh giá tài xế trong vài giây, tip nếu muốn, rồi đi tiếp.",
    "shots": [
     "0:7",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Kết thúc chuyến",
    "text": "Màn \"Ride completed\" / \"Trip completed\" mở ra ngay.",
    "shots": [
     "0:2",
     "1:1",
     "2:1"
    ]
   },
   {
    "name": "Xem tổng tiền",
    "text": "Tổng tiền và link chi tiết giá.",
    "shots": [
     "0:4",
     "2:1"
    ]
   },
   {
    "name": "Chấm sao",
    "text": "5 sao, chọn xong mới mở phần sau.",
    "shots": [
     "0:2",
     "1:2",
     "2:2"
    ]
   },
   {
    "name": "Chọn lý do hoặc lời khen",
    "text": "Chip đổi theo số sao, thêm bình luận.",
    "shots": [
     "0:3",
     "1:4",
     "2:2",
     "2:4"
    ]
   },
   {
    "name": "Tip và gửi",
    "text": "Chọn mức tip rồi Submit/Done/Finish.",
    "shots": [
     "0:6",
     "1:6",
     "2:1"
    ]
   },
   {
    "name": "Hoá đơn sau cùng",
    "text": "Lưu lại sao, tip, tổng tiền.",
    "shots": [
     "0:8"
    ]
   }
  ],
  "schools": [
   {
    "name": "Màn đánh giá riêng, khen bằng icon, nhiều quảng cáo",
    "items": [
     0
    ],
    "cells": {
     "Tính năng": {
      "name": "Khen bằng icon, tip 3 mức + tự nhập",
      "text": "Chip khen có hình minh hoạ, tip Rp2.000/5.000/10.000 hoặc tự nhập.",
      "shots": [
       "0:2",
       "0:4"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Vui vẻ, chen quảng cáo",
      "text": "\"Yay! What impressed you?\"; banner và video quảng cáo nằm giữa form.",
      "shots": [
       "0:2",
       "0:5",
       "0:6"
      ]
     },
     "Logic xử lý": {
      "name": "Gửi xong ghi vào hoá đơn",
      "text": "Sao và tip hiện lại trong chi tiết chuyến, tổng đã cộng tip.",
      "shots": [
       "0:7",
       "0:8"
      ]
     }
    }
   },
   {
    "name": "Đánh giá gộp trong tóm tắt chuyến",
    "items": [
     1
    ],
    "cells": {
     "Tính năng": {
      "name": "Sao trên trang tóm tắt",
      "text": "Sao nằm giữa Order Summary, cạnh tài xế, chi tiết chuyến, hoá đơn.",
      "shots": [
       "1:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Mở dần, nhắc lại sau",
      "text": "Chấm sao mới hiện tip và chip; chưa chấm thì trang chủ nhắc lại.",
      "shots": [
       "1:2",
       "1:7"
      ]
     },
     "Logic xử lý": {
      "name": "Một mức tip cố định",
      "text": "Chỉ 1 nút Rp1.000, không tự nhập.",
      "shots": [
       "1:2"
      ]
     }
    }
   },
   {
    "name": "Một màn gọn: giá, tip, sao, có bỏ qua",
    "items": [
     2,
     6
    ],
    "cells": {
     "Tính năng": {
      "name": "Giá + tip + sao trên 1 màn",
      "text": "Total và Price Breakdown ngay trên đầu, tip 4 mức + tự nhập.",
      "shots": [
       "2:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Ẩn danh, có Skip",
      "text": "\"won't see your rating\", nút Skip góc trên.",
      "shots": [
       "2:1"
      ]
     },
     "Logic xử lý": {
      "name": "Chip lý do theo số sao",
      "text": "4 sao hiện \"Could be better\" với lý do chê.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Thanh toán lỗi: trấn an rồi cho lối ra",
    "items": [
     3,
     4,
     5
    ],
    "cells": {
     "Tính năng": {
      "name": "Thử lại hoặc đổi cách trả",
      "text": "Zomato có **Retry payment** và **Try another payment method** ngay trong bảng lỗi.",
      "shots": [
       "3:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Nói tiền đã trừ hay chưa",
      "text": "GoPay: \"ví **chưa bị trừ tiền**\"; Zomato: nếu đã trừ sẽ **hoàn trong 24 giờ**.",
      "shots": [
       "4:1",
       "3:1"
      ]
     },
     "Logic xử lý": {
      "name": "Tự thử phương thức dự phòng",
      "text": "Lyft nói trước: thanh toán lỗi thì **tự thử phương thức dự phòng**.",
      "shots": [
       "5:1"
      ]
     }
    }
   }
  ],
  "overview": [
   {
    "name": "Đánh giá là bước cuối, ngắn",
    "text": "Cả ba gom sao, lý do, tip vào **một màn**, chấm sao là đủ để gửi; không bắt qua nhiều bước.",
    "shots": [
     "0:2",
     "1:2",
     "2:1"
    ]
   },
   {
    "name": "Chip lý do đổi theo số sao",
    "text": "Freenow 4 sao hiện **lý do chê**, Grab và Gojek 5 sao hiện **lời khen**: một màn dùng cho cả hai chiều.",
    "shots": [
     "2:2",
     "0:2",
     "1:2"
    ],
    "refs": [
     2
    ],
    "tone": "do"
   },
   {
    "name": "Tổng tiền cạnh ô tip",
    "text": "Freenow để Total + Price Breakdown ngay đầu màn đánh giá; Grab để Total + View details dưới tip.",
    "shots": [
     "2:1",
     "0:4"
    ],
    "refs": [
     1
    ],
    "tone": "do"
   },
   {
    "name": "Hoá đơn ghi lại sao và tip",
    "text": "Grab cộng tip vào tổng và ghi \"Ride rating 5 · Perfect\", \"Tip Rp5.000\" trong chi tiết chuyến.",
    "shots": [
     "0:7",
     "0:8"
    ],
    "refs": [
     1
    ],
    "tone": "do"
   },
   {
    "name": "Quảng cáo giữa form đánh giá",
    "text": "Grab chen banner và video quảng cáo giữa tip và nút Submit, làm dài màn và phân tâm ở **khoảnh khắc cuối** của chuyến.",
    "shots": [
     "0:5",
     "0:6"
    ],
    "refs": [
     6
    ],
    "tone": "dont"
   },
   {
    "name": "Tip chỉ một mức",
    "text": "Gojek chỉ có 1 nút Rp1.000, không có mức khác hay tự nhập.",
    "shots": [
     "1:2"
    ],
    "tone": "dont"
   },
   {
    "name": "Thiếu màn lỗi thanh toán",
    "text": "Không app nào cho thấy màn **thanh toán lỗi** hay đổi sang tiền mặt.",
    "tone": "gap"
   }
  ],
  "steps": [
   {
    "name": "Vào màn kết thúc",
    "cells": {
     "0": {
      "name": "Màn Ride completed riêng",
      "text": "Có X đóng và icon hỗ trợ, tuyến đi ở tiêu đề.",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Order Summary",
      "text": "\"Trip completed\", banner cảm ơn, mã đơn.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Màn How was your trip?",
      "text": "Ảnh tài xế, nút Skip.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Xem tổng tiền",
    "cells": {
     "0": {
      "name": "Total + View details",
      "text": "Nằm dưới khối tip, phải cuộn mới thấy.",
      "shots": [
       "0:4"
      ]
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Total + Price Breakdown",
      "text": "Ngay đầu màn, chữ to.",
      "shots": [
       "2:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Chấm sao",
    "cells": {
     "0": {
      "name": "5 sao lớn",
      "text": "Kèm điểm của tài xế (5.0).",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Sao có chú thích",
      "text": "\"1 is disappointing, 5 is awesome\" nói rõ thang điểm.",
      "shots": [
       "1:1"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     },
     "2": {
      "name": "Sao ẩn danh",
      "text": "\"won't see your rating\", gửi ẩn danh.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Lý do / lời khen",
    "cells": {
     "0": {
      "name": "Chip khen có icon",
      "text": "\"What impressed you?\", cuộn ngang, tick xanh khi chọn.",
      "shots": [
       "0:2",
       "0:3",
       "0:4"
      ]
     },
     "1": {
      "name": "Chip \"What went great?\"",
      "text": "5 chip chữ, đổi màu khi chọn.",
      "shots": [
       "1:3",
       "1:4"
      ]
     },
     "2": {
      "name": "Chip lý do chê",
      "text": "4 sao: \"Could be better\", 7 lý do kể cả Price, App performance.",
      "shots": [
       "2:2"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Bình luận",
    "cells": {
     "0": {
      "name": "Ô nhập ngay trên form",
      "text": "\"Any compliments or suggestions?\".",
      "shots": [
       "0:4"
      ]
     },
     "1": {
      "name": "Ô lời nhắn cho tài xế",
      "text": "\"Say something nice...\".",
      "shots": [
       "1:5"
      ]
     },
     "2": {
      "name": "Sheet riêng có đếm ký tự",
      "text": "Giới hạn 200 ký tự, có câu ví dụ.",
      "shots": [
       "2:3",
       "2:4"
      ]
     }
    }
   },
   {
    "name": "Tip",
    "cells": {
     "0": {
      "name": "3 mức + tự nhập",
      "text": "Chọn mức thì nút đổi thành \"Submit (With Tip)\".",
      "shots": [
       "0:6"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "1 mức Rp1.000",
      "text": "Không có tự nhập.",
      "shots": [
       "1:2"
      ],
      "tone": "dont"
     },
     "2": {
      "name": "Mặc định €0",
      "text": "4 mức + tự nhập, €0 chọn sẵn.",
      "shots": [
       "2:1"
      ],
      "refs": [
       4
      ]
     }
    }
   },
   {
    "name": "Gửi / bỏ qua",
    "cells": {
     "0": {
      "name": "Submit, hoặc X đóng",
      "text": "Không có chữ \"Bỏ qua\" rõ ràng.",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Done, nhắc lại ở trang chủ",
      "text": "Bỏ qua thì thẻ nhắc đánh giá hiện ở trang chủ.",
      "shots": [
       "1:6",
       "1:7"
      ]
     },
     "2": {
      "name": "Finish hoặc Skip",
      "text": "Skip rõ ràng ở góc trên.",
      "shots": [
       "2:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Sau khi gửi",
    "cells": {
     "0": {
      "name": "Chi tiết chuyến cập nhật",
      "text": "Sao, tip, tổng mới, Report An Issue, Rebook.",
      "shots": [
       "0:8"
      ]
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Quay lại màn đánh giá",
      "text": "Bình luận hiện dưới hàng sao.",
      "shots": [
       "2:5"
      ]
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Minh bạch giá cuối",
    "cells": {
     "0": {
      "name": "Tổng có chi tiết, cộng tip",
      "text": "Total Rp26.300 khi đánh giá, Rp31.300 trong hoá đơn sau tip.",
      "shots": [
       "0:4",
       "0:7"
      ],
      "refs": [
       1
      ]
     },
     "1": {
      "name": "Không thấy giá trên ảnh",
      "text": "Chỉ có nút Download bill.",
      "shots": [
       "1:1"
      ],
      "tone": "gap"
     },
     "2": {
      "name": "Giá cuối ngay đầu màn",
      "text": "Total €10.80 + Price Breakdown trước cả sao.",
      "shots": [
       "2:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Xử lý thanh toán lỗi",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Đánh giá nhanh",
    "cells": {
     "0": {
      "name": "Một màn, nhưng dài",
      "text": "Quảng cáo làm form dài, phải cuộn tới Submit.",
      "shots": [
       "0:5",
       "0:6"
      ],
      "tone": "dont"
     },
     "1": {
      "name": "Mở dần sau khi chấm",
      "text": "Chưa chấm chỉ thấy sao; chấm rồi mới hiện tip và chip.",
      "shots": [
       "1:1",
       "1:2"
      ],
      "refs": [
       3
      ],
      "tone": "do"
     },
     "2": {
      "name": "Một màn gọn",
      "text": "Giá, tip, sao, Finish đều nằm trong 1 màn.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Lý do khi sao thấp",
    "cells": {
     "0": {
      "name": "Chỉ thấy chip khen 5 sao",
      "text": "Không có ảnh chấm sao thấp.",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Chỉ thấy chip khen 5 sao",
      "text": "Không có ảnh chấm sao thấp.",
      "shots": [
       "1:2"
      ]
     },
     "2": {
      "name": "Có chip lý do ở 4 sao",
      "text": "Không thấy bắt buộc chọn: nút Finish vẫn bật.",
      "shots": [
       "2:2"
      ],
      "refs": [
       2
      ]
     }
    }
   },
   {
    "name": "Tip",
    "cells": {
     "0": {
      "name": "Nhiều mức, ghi rõ 100% cho tài xế",
      "text": "\"Add a tip; 100% goes to the driver\".",
      "shots": [
       "0:2",
       "0:6"
      ],
      "refs": [
       4
      ]
     },
     "1": {
      "name": "Một mức, không ghi số tiền tới ai",
      "text": "Chỉ \"Do you want to tip the driver?\".",
      "shots": [
       "1:2"
      ]
     },
     "2": {
      "name": "Mặc định không tip",
      "text": "€0 chọn sẵn, tránh tip ngoài ý muốn.",
      "shots": [
       "2:1"
      ],
      "refs": [
       4
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Bỏ qua",
    "cells": {
     "0": {
      "name": "Chỉ có X",
      "text": "Không rõ X là bỏ đánh giá hay đóng.",
      "shots": [
       "0:2"
      ],
      "refs": [
       1
      ]
     },
     "1": {
      "name": "Back + nhắc lại",
      "text": "Thẻ nhắc ở trang chủ, có X tắt.",
      "shots": [
       "1:7"
      ]
     },
     "2": {
      "name": "Nút Skip rõ",
      "text": "Bỏ qua không phải đoán.",
      "shots": [
       "2:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     }
    }
   }
  ],
  "states": [
   {
    "name": "Trước khi chấm sao",
    "cells": {
     "0": {
      "name": "Thẻ mời đánh giá",
      "text": "\"Help us improve...\" trong chi tiết chuyến.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Chỉ hiện sao",
      "text": "Tip và chip ẩn đến khi chấm.",
      "shots": [
       "1:1"
      ],
      "refs": [
       3
      ]
     },
     "2": {
      "name": "Sao nhạt",
      "text": "Các khối đều hiện sẵn.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Đã chọn lý do",
    "cells": {
     "0": {
      "name": "Tick xanh trên icon",
      "text": "Chip chọn có viền và dấu tick.",
      "shots": [
       "0:3"
      ]
     },
     "1": {
      "name": "Chip đổi nền xanh",
      "text": "Chip chọn đổi màu nền.",
      "shots": [
       "1:3"
      ]
     },
     "2": {
      "name": "Chip tô hồng",
      "text": "Chip chọn tô nền hồng.",
      "shots": [
       "2:2"
      ]
     },
     "6": {
      "name": "Dòng lý do có mũi tên",
      "text": "Careem 4 sao: \"What can be improved?\" với 6 dòng lý do, mỗi dòng mở tiếp.",
      "shots": [
       "6:1"
      ]
     }
    }
   },
   {
    "name": "Thanh toán lỗi / đổi tiền mặt",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "3": {
      "name": "Bảng lỗi 2 nút",
      "text": "App giao đồ ăn: số tiền lỗi, câu hoàn tiền, Thử lại và Đổi cách trả.",
      "shots": [
       "3:1"
      ]
     },
     "4": {
      "name": "Màn lỗi trấn an",
      "text": "App ví: báo chưa trừ tiền, nút Quay lại và Trợ giúp.",
      "shots": [
       "4:1"
      ]
     },
     "5": {
      "name": "Báo trước có dự phòng",
      "text": "Ghi ngay trong chuyến, không thấy màn lỗi.",
      "shots": [
       "5:1"
      ]
     }
    }
   },
   {
    "name": "Gửi đánh giá lỗi",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Bỏ qua đánh giá",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "1": {
      "name": "Nhắc lại ở trang chủ",
      "text": "\"Stars for your booking, please\".",
      "shots": [
       "1:7"
      ]
     },
     "2": {
      "name": "Skip",
      "text": "Không thấy màn sau khi Skip.",
      "shots": [
       "2:1"
      ]
     }
    }
   },
   {
    "name": "Xác nhận sau khi gửi",
    "cells": {
     "0": {
      "name": "Ghi vào hoá đơn",
      "text": "Ride rating và Tip hiện trong chi tiết chuyến.",
      "shots": [
       "0:8"
      ],
      "refs": [
       1
      ]
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Chấm từ 3 sao trở xuống",
    "cells": {
     "2": {
      "name": "Không có trong ảnh",
      "text": "Chỉ thấy 4 sao.",
      "tone": "gap"
     },
     "6": {
      "name": "Không có trong ảnh",
      "text": "Chỉ thấy 4 sao; không thấy có bắt buộc chọn lý do không.",
      "tone": "gap"
     }
    }
   }
  ],
  "apply": [
   {
    "name": "Giá cuối ở đầu SCR-06",
    "text": "Đặt tổng tiền + link chi tiết giá ngay đầu màn, trước phần đánh giá.",
    "shots": [
     "2:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Chip đổi theo số sao",
    "text": "≤3 sao hiện chip lý do, 5 sao hiện chip khen; cùng một vị trí trên màn.",
    "shots": [
     "2:2",
     "0:2"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Mở dần sau khi chấm",
    "text": "Chỉ hiện sao trước, chấm xong mới hiện chip, bình luận, tip.",
    "shots": [
     "1:1",
     "1:2"
    ],
    "refs": [
     3
    ]
   },
   {
    "name": "Tip mặc định 0, chỉ khi ví",
    "text": "Tip chọn sẵn 0 + vài mức + tự nhập; trả tiền mặt thì ẩn khối tip.",
    "shots": [
     "2:1"
    ],
    "refs": [
     4
    ]
   },
   {
    "name": "Nút Bỏ qua bằng chữ",
    "text": "Ghi rõ \"Bỏ qua\", không chỉ dùng X.",
    "shots": [
     "2:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Nút gửi nói rõ có tip",
    "text": "Đổi nhãn nút khi đã chọn tip, như \"Gửi (kèm tip)\".",
    "shots": [
     "0:6"
    ]
   },
   {
    "name": "Không đặt quảng cáo trong form",
    "text": "Giữ khoảnh khắc cuối chuyến gọn, không chen banner.",
    "shots": [
     "0:5"
    ],
    "refs": [
     6
    ]
   },
   {
    "name": "Màn ví lỗi nói rõ tiền",
    "text": "MSG-26: nói ví đã trừ hay chưa (GoPay), số tiền phải trả, nút chính \"Trả tiền mặt\", nút phụ Thử lại (Zomato). Chưa app đặt xe nào có màn đổi sang tiền mặt.",
    "refs": [
     5
    ],
    "shots": [
     "4:1",
     "3:1"
    ]
   },
   {
    "name": "Lý do chê nói theo nhóm",
    "text": "Nhánh ≤ 3 sao (BR-39): danh sách lý do theo nhóm như Careem (lái xe, điểm đón trả, xe, thái độ, chỉ đường, thanh toán), nút Gửi mờ tới khi chọn ít nhất 1.",
    "shots": [
     "6:1",
     "2:2"
    ],
    "refs": [
     2
    ]
   }
  ],
  "sources": [
   {
    "title": "NN/g – 10 Usability Heuristics for User Interface Design",
    "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
   },
   {
    "title": "NN/g – Rating Scales",
    "url": "https://www.nngroup.com/articles/rating-scales/"
   },
   {
    "title": "NN/g – Progressive Disclosure",
    "url": "https://www.nngroup.com/articles/progressive-disclosure/"
   },
   {
    "title": "NN/g – The Power of Defaults",
    "url": "https://www.nngroup.com/articles/the-power-of-defaults/"
   },
   {
    "title": "NN/g – Error Message Guidelines",
    "url": "https://www.nngroup.com/articles/error-message-guidelines/"
   },
   {
    "title": "Laws of UX – Peak-End Rule",
    "url": "https://lawsofux.com/peak-end-rule/"
   }
  ],
  "written": "2026-12-22"
 }
});
