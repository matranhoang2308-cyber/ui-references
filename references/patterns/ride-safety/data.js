REF_LOAD({
 "kind": "patterns",
 "slug": "ride-safety",
 "title": "Ride safety",
 "items": [
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Lyft",
   "name": "Bảng an toàn và gọi khẩn cấp",
   "url": "https://mobbin.com/flows/e8cea3c5-fb8d-47de-8261-8fae21399837",
   "images": [
    "img/lyft-894f6e-1.jpg",
    "img/lyft-894f6e-2.jpg",
    "img/lyft-894f6e-3.jpg",
    "img/lyft-894f6e-4.jpg"
   ],
   "alts": [
    "Lyft — thẻ tài xế đang tới, hai nút ngang nhau Contact và Safety tools có icon khiên",
    "Lyft — bảng In-ride safety tools: dòng Get emergency help nổi bật, Share your location, link Access more safety tools",
    "Lyft — màn Get emergency help của ADT: chọn Call / Text from ADT / Alert 911 silently, thanh Slide to get help còn mờ",
    "Lyft — đã chọn Text from ADT, hiện giải thích nếu không trả lời ADT sẽ gửi 911, thanh trượt chuyển đỏ"
   ],
   "tags": [
    "safety tools",
    "emergency",
    "slide to confirm",
    "silent alert"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "inDrive",
   "name": "Bảng an toàn và liên hệ khẩn cấp",
   "url": "https://mobbin.com/flows/386e0ecc-3640-4d21-af66-7cb016fc9693",
   "images": [
    "img/indrive-166144-1.jpg",
    "img/indrive-166144-2.jpg",
    "img/indrive-166144-3.jpg"
   ],
   "alts": [
    "inDrive — bảng Safety features: 3 ô Share my ride, Support, Emergency contacts (chấm đỏ), nút đỏ to Call 911, thẻ How you're protected",
    "inDrive — màn trống Emergency contacts: hình minh hoạ, mời thêm tối đa 5 người, nút Add contact",
    "inDrive — danh sách liên hệ khẩn cấp đã có 1 người, dòng Add emergency contact ở trên"
   ],
   "tags": [
    "safety panel",
    "emergency contacts",
    "empty state",
    "call 911"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Careem",
   "name": "Trung tâm an toàn trong chuyến",
   "url": "https://mobbin.com/flows/c3cdb885-22b5-4462-94ad-203cd6afa435",
   "images": [
    "img/careem-26dec3-1.jpg",
    "img/careem-26dec3-2.jpg"
   ],
   "alts": [
    "Careem — đang đi: nút Safety có khiên xanh ở giữa trên bản đồ, giờ tới nơi, banner quảng cáo",
    "Careem — bảng Safety centre: 3 ô Safety guidelines, Share ride details, Report safety issue, nút đỏ Call the police"
   ],
   "tags": [
    "safety centre",
    "share ride",
    "report issue",
    "call police"
   ],
   "fetched": "2026-12-21"
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Runbuds",
   "name": "Đếm ngược trước khi gửi khẩn cấp",
   "url": "https://mobbin.com/screens/2067ec81-1618-4da2-9179-1513ce55aec6",
   "images": [
    "img/runbuds-a6a44b-1.jpg"
   ],
   "tags": [
    "countdown",
    "sos",
    "cancel"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "Runbuds — app chạy bộ: màn đỏ toàn màn đếm ngược số to, chỉ có một nút Cancel"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "inDrive",
   "name": "Màn SOS gọi 911",
   "url": "https://mobbin.com/screens/3f075a2f-0493-4d53-a905-00549b8b2fa8",
   "images": [
    "img/indrive-8eab38-1.jpg"
   ],
   "tags": [
    "sos",
    "location",
    "license plate"
   ],
   "fetched": "2026-12-22",
   "alts": [
    "inDrive — màn SOS: bản đồ vị trí, xe và biển số, địa chỉ hiện tại để đọc cho cảnh sát, nút đỏ Call 911"
   ]
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Thấy an toàn, gọi được người giúp",
    "text": "Khi thấy bất an trên xe, mở được công cụ an toàn **trong vài giây**, gọi cứu trợ hoặc báo người thân mà **không gọi nhầm**.",
    "shots": [
     "0:2",
     "1:1",
     "2:2"
    ]
   },
   {
    "name": "Tìm nút an toàn",
    "text": "Nút có icon khiên trên màn theo dõi chuyến: Lyft trong thẻ tài xế, Careem nổi trên bản đồ.",
    "shots": [
     "0:1",
     "2:1"
    ]
   },
   {
    "name": "Mở bảng an toàn",
    "text": "Bottom sheet gom các việc: gọi khẩn cấp, chia sẻ chuyến, liên hệ hỗ trợ.",
    "shots": [
     "0:2",
     "1:1",
     "2:2"
    ]
   },
   {
    "name": "Gọi khẩn cấp",
    "text": "Lyft qua màn ADT có bước xác nhận; inDrive và Careem là nút đỏ to ngay trong bảng.",
    "shots": [
     "0:3",
     "0:4",
     "1:1",
     "2:2"
    ]
   },
   {
    "name": "Báo người thân",
    "text": "Chia sẻ vị trí/chuyến (Lyft, Careem) hoặc lưu sẵn liên hệ khẩn cấp (inDrive).",
    "shots": [
     "0:2",
     "1:2",
     "1:3",
     "2:2"
    ]
   }
  ],
  "schools": [
   {
    "name": "Gọi qua trung gian, xác nhận kỹ",
    "items": [
     0
    ],
    "cells": {
     "Tính năng": {
      "name": "Đối tác ADT gọi thay",
      "text": "Chọn **gọi, nhắn tin hoặc báo 911 im lặng**; ADT chuyển vị trí cho 911.",
      "shots": [
       "0:3"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Ít lựa chọn, có giải thích",
      "text": "Bảng chỉ 2 việc chính, mỗi lựa chọn có dòng mô tả hệ quả.",
      "shots": [
       "0:2",
       "0:4"
      ]
     },
     "Logic xử lý": {
      "name": "Chọn rồi trượt",
      "text": "Thanh **Slide to get help** mờ cho tới khi chọn cách, rồi phải trượt mới gửi.",
      "shots": [
       "0:3",
       "0:4"
      ],
      "refs": [
       1
      ]
     }
    }
   },
   {
    "name": "Nút gọi to, chuẩn bị trước",
    "items": [
     1,
     4
    ],
    "cells": {
     "Tính năng": {
      "name": "Liên hệ khẩn cấp ngay trong bảng",
      "text": "Ô Emergency contacts có **chấm đỏ** nhắc khi chưa thêm ai, tối đa 5 người.",
      "shots": [
       "1:1",
       "1:2"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Hành động trước, giáo dục sau",
      "text": "Nút đỏ Call 911 ở trên, thẻ How you're protected ở dưới.",
      "shots": [
       "1:1"
      ]
     },
     "Logic xử lý": {
      "name": "Liên hệ khi không gọi được bạn",
      "text": "App báo người thân **nếu không liên lạc được** với khách.",
      "shots": [
       "1:3"
      ]
     }
    }
   },
   {
    "name": "Trung tâm an toàn gọn",
    "items": [
     2
    ],
    "cells": {
     "Tính năng": {
      "name": "Báo sự cố an toàn",
      "text": "Có ô **Report safety issue** riêng, cạnh chia sẻ chuyến và hướng dẫn.",
      "shots": [
       "2:2"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Nút nổi trên bản đồ",
      "text": "Nút Safety luôn ở đầu màn chuyến, không bị cuộn mất.",
      "shots": [
       "2:1"
      ],
      "refs": [
       2
      ]
     },
     "Logic xử lý": {
      "name": "Gọi cảnh sát một chạm",
      "text": "Nút đỏ Call the police nằm thẳng trong bảng, ảnh không thấy bước xác nhận.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Đếm ngược toàn màn, một nút huỷ",
    "items": [
     3
    ],
    "cells": {
     "Tính năng": {
      "name": "Đếm ngược trước khi gửi",
      "text": "App chạy bộ Runbuds: số đếm to giữa màn đỏ.",
      "shots": [
       "3:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Chỉ một việc",
      "text": "Màn chỉ có số đếm và **một nút Cancel**, không có gì khác.",
      "shots": [
       "3:1"
      ]
     },
     "Logic xử lý": {
      "name": "Không làm gì thì tự gửi",
      "text": "Hết đếm là gửi; muốn dừng phải bấm Cancel.",
      "shots": [
       "3:1"
      ],
      "refs": [
       1
      ]
     }
    }
   }
  ],
  "overview": [
   {
    "name": "Bảng an toàn là bottom sheet",
    "text": "Cả 3 app mở **bottom sheet** từ màn chuyến, giữ bản đồ phía sau để khách không mất ngữ cảnh.",
    "shots": [
     "0:2",
     "1:1",
     "2:2"
    ],
    "refs": [
     5
    ]
   },
   {
    "name": "Gọi khẩn cấp tách màu riêng",
    "text": "Hành động khẩn cấp luôn **màu đỏ** và tách khỏi các việc thường.",
    "shots": [
     "0:2",
     "1:1",
     "2:2"
    ],
    "tone": "do"
   },
   {
    "name": "Chọn rồi trượt chống nhầm",
    "text": "Lyft bắt chọn cách nhận trợ giúp rồi **trượt** để gửi: chạm nhầm không gọi được.",
    "shots": [
     "0:3",
     "0:4"
    ],
    "refs": [
     1
    ],
    "tone": "do"
   },
   {
    "name": "Nhắc thêm liên hệ bằng chấm đỏ",
    "text": "inDrive báo thiếu liên hệ khẩn cấp ngay trong bảng, bấm vào là thêm được.",
    "shots": [
     "1:1",
     "1:2"
    ],
    "tone": "do"
   },
   {
    "name": "Nút gọi một chạm dễ bấm nhầm",
    "text": "inDrive và Careem để nút gọi đỏ to ngay trong bảng, ảnh **không thấy xác nhận hay đếm ngược** để huỷ.",
    "shots": [
     "1:1",
     "2:2"
    ],
    "refs": [
     1
    ],
    "tone": "dont"
   },
   {
    "name": "Quảng cáo cạnh nút an toàn",
    "text": "Màn chuyến của Careem có banner quảng cáo lớn, Lyft có quảng cáo Hulu: **tranh chú ý** với nút an toàn.",
    "shots": [
     "0:1",
     "2:1"
    ],
    "tone": "dont"
   }
  ],
  "steps": [
   {
    "name": "Tìm nút an toàn",
    "cells": {
     "0": {
      "name": "Nút trong thẻ tài xế",
      "text": "Safety tools ngang hàng Contact, phải kéo thẻ lên mới thấy.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Flow bắt đầu từ bảng đã mở, không thấy nút gọi bảng.",
      "tone": "gap"
     },
     "2": {
      "name": "Nút nổi đầu màn",
      "text": "Chip **Safety** có khiên ở giữa trên cùng, luôn thấy.",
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
    "name": "Mở bảng an toàn",
    "cells": {
     "0": {
      "name": "2 việc chính",
      "text": "Get emergency help và Share your location, việc khác ẩn sau link.",
      "shots": [
       "0:2"
      ],
      "refs": [
       3
      ],
      "tone": "do"
     },
     "1": {
      "name": "3 ô + nút đỏ + thẻ học",
      "text": "Share my ride, Support, Emergency contacts, Call 911, rồi 5 thẻ giới thiệu.",
      "shots": [
       "1:1"
      ],
      "refs": [
       3
      ]
     },
     "2": {
      "name": "3 ô + nút đỏ",
      "text": "Safety guidelines, Share ride details, Report safety issue, Call the police.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Gọi khẩn cấp",
    "cells": {
     "0": {
      "name": "Chọn cách rồi trượt",
      "text": "Gọi, nhắn tin hoặc báo **911 im lặng**; mỗi cách có giải thích.",
      "shots": [
       "0:3",
       "0:4"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Nút Call 911 trong bảng",
      "text": "Nút đỏ to nhất bảng, bước sau không có trong ảnh.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Nút Call the police",
      "text": "Nút đỏ to ở đáy bảng, bước sau không có trong ảnh.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Chia sẻ chuyến",
    "cells": {
     "0": {
      "name": "Chia sẻ cho người tin cậy",
      "text": "Dòng Share your location: người thân thấy **vị trí và chi tiết chuyến**.",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Ô Share my ride",
      "text": "Có ô riêng, màn chia sẻ không có trong flow.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Ô Share ride details",
      "text": "Có ô riêng, màn chia sẻ không có trong flow.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Liên hệ khẩn cấp",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy màn quản lý liên hệ.",
      "tone": "gap"
     },
     "1": {
      "name": "Thêm ngay từ bảng",
      "text": "Màn trống giải thích rõ, nút Add contact; sau đó hiện danh sách.",
      "shots": [
       "1:2",
       "1:3"
      ],
      "refs": [
       4
      ],
      "tone": "do"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy màn liên hệ khẩn cấp.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Báo đội an toàn",
    "cells": {
     "0": {
      "name": "Gọi/nhắn từ ADT",
      "text": "ADT chủ động liên hệ khách, không phải đội Lyft.",
      "shots": [
       "0:3"
      ]
     },
     "1": {
      "name": "Ô Support",
      "text": "Có ô Support, không rõ là đội an toàn hay CSKH chung.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Report safety issue",
      "text": "Ô **báo sự cố an toàn** riêng, tên rõ nhất trong 3 app.",
      "shots": [
       "2:2"
      ],
      "tone": "do"
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Tìm nút an toàn nhanh",
    "cells": {
     "0": {
      "name": "Nằm trong thẻ",
      "text": "Cần kéo thẻ lên, nhưng nút có chữ và icon khiên rõ.",
      "shots": [
       "0:1"
      ],
      "refs": [
       2
      ]
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy điểm vào.",
      "tone": "gap"
     },
     "2": {
      "name": "Luôn ở đầu màn",
      "text": "Chip Safety nổi trên bản đồ, **không phụ thuộc cuộn**.",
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
    "name": "Chống bấm nhầm khi gọi",
    "cells": {
     "0": {
      "name": "Chọn + trượt",
      "text": "Hai bước có chủ đích, nút trượt mờ khi chưa chọn.",
      "shots": [
       "0:3",
       "0:4"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "1": {
      "name": "Một chạm",
      "text": "Nút Call 911 to, nằm sát ô khác; ảnh không thấy xác nhận.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1,
       2
      ],
      "tone": "dont"
     },
     "2": {
      "name": "Một chạm",
      "text": "Nút Call the police to ở đáy bảng; ảnh không thấy xác nhận.",
      "shots": [
       "2:2"
      ],
      "refs": [
       1
      ]
     }
    }
   },
   {
    "name": "Chia sẻ chuyến",
    "cells": {
     "0": {
      "name": "Ghi rõ người nhận thấy gì",
      "text": "Mô tả: người tin cậy thấy vị trí và chi tiết chuyến.",
      "shots": [
       "0:2"
      ]
     },
     "1": {
      "name": "Chỉ có nhãn",
      "text": "Ô Share my ride không giải thích chia sẻ gì.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Chỉ có nhãn",
      "text": "Ô Share ride details không giải thích, không nói link hết hạn khi nào.",
      "shots": [
       "2:2"
      ]
     }
    }
   },
   {
    "name": "Liên hệ khẩn cấp",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "1": {
      "name": "Nhắc + thêm tại chỗ",
      "text": "Chấm đỏ nhắc, màn trống nói rõ **khi nào** app liên hệ họ.",
      "shots": [
       "1:1",
       "1:2",
       "1:3"
      ],
      "refs": [
       4
      ],
      "tone": "do"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     }
    }
   },
   {
    "name": "Không gây hoảng",
    "cells": {
     "0": {
      "name": "Giọng bình tĩnh, có lối thoát",
      "text": "Link \"Not an emergency? Visit Help Center\" cho người chỉ cần hỗ trợ thường.",
      "shots": [
       "0:3"
      ],
      "tone": "do"
     },
     "1": {
      "name": "Đỏ nổi, có thẻ trấn an",
      "text": "Nút đỏ to, bên dưới là thẻ How you're protected.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Gọn, dễ đọc",
      "text": "3 ô xám nhẹ, chỉ nút gọi là đỏ.",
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
    "name": "Chưa có liên hệ khẩn cấp",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy.",
      "tone": "gap"
     },
     "1": {
      "name": "Màn trống có hướng dẫn",
      "text": "Hình minh hoạ, giới hạn 5 người, nút Add contact.",
      "shots": [
       "1:2"
      ],
      "refs": [
       4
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
    "name": "Chưa chọn cách nhận trợ giúp",
    "cells": {
     "0": {
      "name": "Nút trượt mờ",
      "text": "Chưa chọn thì không trượt được.",
      "shots": [
       "0:3"
      ],
      "refs": [
       1
      ]
     }
    }
   },
   {
    "name": "Đếm ngược / huỷ cuộc gọi",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy bước sau khi trượt.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Không thấy bước sau khi bấm Call 911.",
      "tone": "gap"
     },
     "2": {
      "name": "Không có trong ảnh",
      "text": "Không thấy bước sau khi bấm Call the police.",
      "tone": "gap"
     },
     "3": {
      "name": "Màn đỏ, số to, nút Cancel",
      "text": "App chạy bộ, không phải đặt xe.",
      "shots": [
       "3:1"
      ],
      "refs": [
       1
      ]
     }
    }
   },
   {
    "name": "Đã gửi / đã chia sẻ",
    "cells": {
     "0": {
      "name": "Không có trong ảnh",
      "text": "Không thấy màn xác nhận đã gửi.",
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
    "name": "Thông tin để đọc cho cảnh sát",
    "cells": {
     "1": {
      "name": "Vị trí, xe, biển số",
      "text": "Màn SOS hiện bản đồ, **hãng xe + biển số**, địa chỉ hiện tại, nút đỏ Call 911.",
      "shots": [
       "4:1"
      ]
     }
    }
   }
  ],
  "apply": [
   {
    "name": "Nút khiên nổi cố định",
    "text": "FAB khiên đặt cố định trên bản đồ màn theo dõi, giống chip Safety của Careem.",
    "shots": [
     "2:1"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Bảng an toàn ít mục",
    "text": "Bảng chỉ 4 việc của UC-08: gọi 113, gửi vị trí, báo đội an toàn, chia sẻ chuyến; nút gọi đỏ tách riêng.",
    "shots": [
     "2:2",
     "0:2"
    ],
    "refs": [
     3,
     5
    ]
   },
   {
    "name": "Giữ 2 giây + đếm ngược 3 giây",
    "text": "Học ý chống nhầm của Lyft nhưng nhanh hơn: giữ 2 s rồi đếm 3 s có nút Huỷ to (MSG-20).",
    "shots": [
     "0:3",
     "3:1"
    ],
    "refs": [
     1
    ],
    "tone": "do"
   },
   {
    "name": "Thêm liên hệ ngay tại chỗ",
    "text": "Chưa có ai thì mở màn trống có nút thêm, như inDrive, rồi gửi luôn vị trí (MSG-21).",
    "shots": [
     "1:2",
     "1:3"
    ],
    "refs": [
     4
    ]
   },
   {
    "name": "Ghi rõ link chia sẻ gồm gì",
    "text": "Nói rõ người nhận thấy gì và **link hết hạn khi kết thúc chuyến** (MSG-23).",
    "shots": [
     "0:2"
    ]
   },
   {
    "name": "Có lối cho việc không khẩn cấp",
    "text": "Thêm dòng \"Không khẩn cấp? Báo đội an toàn\" để giảm gọi 113 nhầm (MSG-22).",
    "shots": [
     "0:3",
     "2:2"
    ]
   },
   {
    "name": "Không đặt quảng cáo cạnh nút an toàn",
    "text": "Màn theo dõi chuyến không chèn banner gần FAB khiên.",
    "shots": [
     "2:1"
    ],
    "tone": "dont"
   },
   {
    "name": "Màn gọi 113 hiện biển số, địa chỉ",
    "text": "Trong lúc đếm ngược và khi gọi, hiện vị trí, hãng xe, biển số như inDrive để khách đọc cho 113.",
    "shots": [
     "4:1"
    ]
   }
  ],
  "sources": [
   {
    "title": "NN/g – Preventing User Errors",
    "url": "https://www.nngroup.com/articles/error-prevention/"
   },
   {
    "title": "NN/g – Fitts's Law and Its Applications in UX",
    "url": "https://www.nngroup.com/articles/fitts-law/"
   },
   {
    "title": "Laws of UX – Hick's Law",
    "url": "https://lawsofux.com/hicks-law/"
   },
   {
    "title": "NN/g – Designing Empty States in Complex Applications",
    "url": "https://www.nngroup.com/articles/empty-state-interface-design/"
   },
   {
    "title": "NN/g – Bottom Sheets",
    "url": "https://www.nngroup.com/articles/bottom-sheet/"
   }
  ],
  "written": "2026-12-22"
 }
});
