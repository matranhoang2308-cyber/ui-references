REF_LOAD({
 "kind": "patterns",
 "slug": "login",
 "title": "Login",
 "items": [
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "ElevenLabs",
   "name": "Đăng nhập bằng email",
   "url": "https://mobbin.com/screens/f8b661ab-91f4-4730-9ef4-214120b9a84f",
   "images": [
    "img/elevenlabs.jpg"
   ],
   "tags": [
    "email",
    "password"
   ],
   "fetched": "2026-12-16",
   "alts": [
    "ElevenLabs — form \"Login with email\": email, mật khẩu, nút Login dưới đáy"
   ]
  },
  {
   "source": "mobbin",
   "type": "screen",
   "platform": "ios",
   "owner": "Blinkist",
   "name": "Đăng nhập",
   "url": "https://mobbin.com/screens/d5d7fe5a-d4ff-4dd5-928c-725522c6f6ec",
   "images": [
    "img/blinkist.jpg"
   ],
   "tags": [
    "email",
    "password",
    "SSO",
    "social login"
   ],
   "fetched": "2026-12-16",
   "alts": [
    "Blinkist — form \"Log in\" email/mật khẩu, SSO và nút Apple, Google, Facebook"
   ]
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Insight Timer",
   "name": "Đăng nhập",
   "url": "https://mobbin.com/flows/a9e723c3-9a4b-4578-b1ea-c9b91c1102e6",
   "images": [
    "img/insight-1.jpg",
    "img/insight-2.jpg",
    "img/insight-3.jpg"
   ],
   "tags": [
    "bottom sheet",
    "social login"
   ],
   "fetched": "2026-12-16",
   "alts": [
    "Insight Timer — bottom sheet chào mừng: \"Create an account\" hoặc \"I already have an account\"",
    "Insight Timer — sheet \"Sign in\" email/mật khẩu, đăng nhập Apple, Google, Facebook",
    "Insight Timer — trang chủ sau đăng nhập, lưới Timer, Mixer, Sleep"
   ]
  },
  {
   "source": "mobbin",
   "type": "flow",
   "platform": "ios",
   "owner": "Fiverr",
   "name": "Đăng nhập",
   "url": "https://mobbin.com/flows/01aec28d-5a4e-4bbb-8608-e7732b71fba9",
   "images": [
    "img/fiverr-1.jpg",
    "img/fiverr-2.jpg",
    "img/fiverr-3.jpg"
   ],
   "tags": [
    "guest",
    "social login"
   ],
   "fetched": "2026-12-16",
   "alts": [
    "Fiverr — tab tài khoản khách, mục \"Join Fiverr\" và \"Sign in\"",
    "Fiverr — modal \"Sign In\" email/mật khẩu, nút Apple, Facebook, Google",
    "Fiverr — dashboard \"Welcome Back\" sau đăng nhập, cấp độ và chỉ số"
   ]
  }
 ],
 "report": {
  "journey": [
   {
    "name": "Vào lại tài khoản thật nhanh",
    "text": "Đăng nhập **ít thao tác nhất**, rồi quay về đúng nội dung của mình.",
    "shots": [
     "1:1",
     "2:2"
    ]
   },
   {
    "name": "Tìm chỗ đăng nhập",
    "text": "Màn riêng hoặc lời mời trên nội dung.",
    "shots": [
     "2:1",
     "3:1"
    ]
   },
   {
    "name": "Chọn cách đăng nhập",
    "text": "Email hoặc Apple, Google, Facebook, SSO.",
    "shots": [
     "1:1",
     "2:2",
     "3:2"
    ]
   },
   {
    "name": "Nhập email và mật khẩu",
    "text": "Có hoặc không có nút Show.",
    "shots": [
     "0:1",
     "1:1"
    ]
   },
   {
    "name": "Vào nội dung",
    "text": "Trang chủ hoặc dashboard cá nhân.",
    "shots": [
     "2:3",
     "3:3"
    ]
   }
  ],
  "schools": [
   {
    "name": "Màn đăng nhập riêng",
    "items": [
     0,
     1
    ],
    "cells": {
     "Tính năng": {
      "name": "Form email + mật khẩu",
      "text": "Blinkist thêm SSO và 3 social.",
      "shots": [
       "0:1",
       "1:1"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Đăng nhập là một màn",
      "text": "Màn đầy đủ, có nút back.",
      "shots": [
       "0:1",
       "1:1"
      ]
     },
     "Logic xử lý": {
      "name": "Kiểm dữ liệu trước khi bấm",
      "text": "Blinkist **khoá nút** đến khi nhập đủ.",
      "shots": [
       "1:1"
      ]
     }
    }
   },
   {
    "name": "Dùng trước, đăng nhập sau",
    "items": [
     2,
     3
    ],
    "cells": {
     "Tính năng": {
      "name": "Email + 3 social trong sheet",
      "text": "Apple, Google, Facebook ngay cạnh form.",
      "shots": [
       "2:2",
       "3:2"
      ]
     },
     "Cách tiếp cận người dùng": {
      "name": "Cho xem nội dung trước",
      "text": "Đăng nhập mở bằng **bottom sheet** trên nội dung.",
      "shots": [
       "2:1",
       "3:1"
      ]
     },
     "Logic xử lý": {
      "name": "Quay về đúng chỗ",
      "text": "Xong là về trang chủ hoặc dashboard cá nhân hoá.",
      "shots": [
       "2:3",
       "3:3"
      ]
     }
    }
   }
  ],
  "overview": [
   {
    "text": "Bốn app chia hai kiểu: màn đăng nhập riêng (ElevenLabs, Blinkist) và bottom sheet mở trên nội dung (Insight Timer, Fiverr).",
    "shots": [
     "0:1",
     "1:1",
     "2:2",
     "3:2"
    ],
    "name": "Màn riêng hoặc bottom sheet"
   },
   {
    "text": "Insight Timer và Fiverr cho dùng app trước, chỉ hỏi đăng nhập khi cần: người dùng thấy giá trị trước.",
    "shots": [
     "2:1",
     "3:1"
    ],
    "tone": "do",
    "name": "Dùng trước, đăng nhập sau"
   },
   {
    "text": "Blinkist và Insight Timer có nút \"Show\" mật khẩu, giảm lỗi gõ sai.",
    "shots": [
     "1:1",
     "2:2"
    ],
    "refs": [
     1
    ],
    "tone": "do",
    "name": "Nút Show mật khẩu"
   },
   {
    "text": "Sau đăng nhập về thẳng nội dung kèm lời chào tên người dùng (Fiverr).",
    "shots": [
     "3:3",
     "2:3"
    ],
    "tone": "do",
    "name": "Chào bằng tên"
   },
   {
    "text": "Fiverr bỏ **nhãn và placeholder** ô mật khẩu: người dùng không biết ô đó là gì.",
    "shots": [
     "3:2"
    ],
    "refs": [
     1
    ],
    "tone": "dont",
    "name": "Ô mật khẩu không nhãn"
   },
   {
    "text": "ElevenLabs không có xem mật khẩu, cũng không có đăng nhập Apple/Google.",
    "shots": [
     "0:1"
    ],
    "tone": "dont",
    "name": "Thiếu Show và social"
   }
  ],
  "steps": [
   {
    "name": "Điểm vào",
    "cells": {
     "0": {
      "text": "Màn \"Login with email\" riêng, có nút back.",
      "shots": [
       "0:1"
      ],
      "name": "Màn riêng"
     },
     "1": {
      "text": "Màn \"Log in\" riêng, có nút back.",
      "shots": [
       "1:1"
      ],
      "name": "Màn riêng"
     },
     "2": {
      "text": "Bottom sheet trên trang chủ: \"Create an account\" / \"I already have an account\".",
      "shots": [
       "2:1"
      ],
      "name": "Bottom sheet trên nội dung",
      "tone": "do"
     },
     "3": {
      "text": "Tab hồ sơ khách: \"Join Fiverr\" / \"Sign in\" giữa danh sách cài đặt.",
      "shots": [
       "3:1"
      ],
      "name": "Từ tab hồ sơ khách"
     }
    }
   },
   {
    "name": "Nhập email + mật khẩu",
    "cells": {
     "0": {
      "text": "Nhãn trên ô, nút Login ở đáy màn (gần ngón cái).",
      "shots": [
       "0:1"
      ],
      "name": "Nhãn trên ô, nút ở đáy"
     },
     "1": {
      "text": "Nhãn trên ô, \"Show\" mật khẩu, nút khoá xám đến khi đủ dữ liệu.",
      "shots": [
       "1:1"
      ],
      "name": "Show + nút khoá",
      "tone": "do"
     },
     "2": {
      "text": "Ô không nhãn (chỉ placeholder), có \"Show\", nút Log in màu thương hiệu.",
      "shots": [
       "2:2"
      ],
      "name": "Chỉ placeholder"
     },
     "3": {
      "text": "Ô có nút xoá; ô mật khẩu không nhãn, không placeholder.",
      "shots": [
       "3:2"
      ],
      "name": "Ô mật khẩu trống trơn",
      "tone": "dont"
     }
    }
   },
   {
    "name": "Cách đăng nhập khác",
    "cells": {
     "0": {
      "text": "Không có.",
      "shots": [
       "0:1"
      ],
      "name": "Không có",
      "tone": "dont"
     },
     "1": {
      "text": "SSO + Apple / Google / Facebook ở đáy màn.",
      "shots": [
       "1:1"
      ],
      "name": "SSO + 3 social",
      "tone": "do"
     },
     "2": {
      "text": "Apple / Google / Facebook ngay dưới form.",
      "shots": [
       "2:2"
      ],
      "refs": [
       2
      ],
      "name": "3 social dưới form"
     },
     "3": {
      "text": "Apple to + Facebook / Google nhỏ, ngăn bằng \"Or\".",
      "shots": [
       "3:2"
      ],
      "refs": [
       2
      ],
      "name": "Apple nổi bật nhất"
     }
    }
   },
   {
    "name": "Quên mật khẩu",
    "cells": {
     "0": {
      "text": "Link dưới nút Login.",
      "shots": [
       "0:1"
      ],
      "name": "Dưới nút Login"
     },
     "1": {
      "text": "Link ngay dưới nút chính.",
      "shots": [
       "1:1"
      ],
      "name": "Dưới nút chính"
     },
     "2": {
      "text": "Link ngay dưới nút chính.",
      "shots": [
       "2:2"
      ],
      "name": "Dưới nút chính"
     },
     "3": {
      "text": "Link ở góc dưới, cạnh \"Join\".",
      "shots": [
       "3:2"
      ],
      "name": "Góc dưới, cạnh Join"
     }
    }
   },
   {
    "name": "Sau đăng nhập",
    "cells": {
     "2": {
      "text": "Về trang chủ, nội dung cá nhân hoá (chuỗi ngày, ý định).",
      "shots": [
       "2:3"
      ],
      "name": "Về trang chủ cá nhân hoá"
     },
     "3": {
      "text": "\"Hi Alex Smith, Welcome Back\" + dashboard.",
      "shots": [
       "3:3"
      ],
      "name": "Chào bằng tên",
      "tone": "do"
     },
     "0": {
      "name": "Không có trong ảnh",
      "text": "Chỉ có 1 màn, không có màn sau.",
      "tone": "gap"
     },
     "1": {
      "name": "Không có trong ảnh",
      "text": "Chỉ có 1 màn, không có màn sau.",
      "tone": "gap"
     }
    }
   }
  ],
  "criteria": [
   {
    "name": "Nhãn ô nhập",
    "cells": {
     "0": {
      "name": "Nhãn cố định",
      "text": "Nhãn nằm trên ô.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Nhãn cố định",
      "text": "Nhãn nằm trên ô.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Chỉ placeholder",
      "text": "Gõ xong là mất gợi ý.",
      "shots": [
       "2:2"
      ],
      "refs": [
       1
      ]
     },
     "3": {
      "name": "Ô mật khẩu trống trơn",
      "text": "Không nhãn, không placeholder.",
      "shots": [
       "3:2"
      ],
      "refs": [
       1
      ],
      "tone": "dont"
     }
    }
   },
   {
    "name": "Phòng lỗi mật khẩu",
    "cells": {
     "0": {
      "name": "Không có Show",
      "text": "Gõ sai không biết sai ở đâu.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Có Show",
      "text": "Xem lại mật khẩu trước khi gửi.",
      "shots": [
       "1:1"
      ],
      "refs": [
       1
      ],
      "tone": "do"
     },
     "2": {
      "name": "Có Show",
      "text": "Nút Show nằm trong ô.",
      "shots": [
       "2:2"
      ]
     },
     "3": {
      "name": "Không có Show",
      "text": "Ô chỉ có nút xoá.",
      "shots": [
       "3:2"
      ]
     }
    }
   },
   {
    "name": "Đăng nhập nhanh",
    "cells": {
     "0": {
      "name": "Chỉ email",
      "text": "Không có Apple, Google.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "SSO + 3 social",
      "text": "Đủ cho cả cá nhân và doanh nghiệp.",
      "shots": [
       "1:1"
      ],
      "refs": [
       2
      ],
      "tone": "do"
     },
     "2": {
      "name": "3 social",
      "text": "Apple, Google, Facebook dưới form.",
      "shots": [
       "2:2"
      ],
      "refs": [
       2
      ]
     },
     "3": {
      "name": "3 social",
      "text": "Apple nổi bật nhất.",
      "shots": [
       "3:2"
      ],
      "refs": [
       2
      ]
     }
    }
   },
   {
    "name": "Ngữ cảnh khi mở",
    "cells": {
     "0": {
      "name": "Màn riêng",
      "text": "Có nút back.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Màn riêng",
      "text": "Có nút back.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Sheet trên nội dung",
      "text": "Vẫn thấy app phía sau.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Sheet trên tab hồ sơ",
      "text": "Mở từ tab hồ sơ khách.",
      "shots": [
       "3:2"
      ]
     }
    }
   },
   {
    "name": "Vị trí nút chính",
    "cells": {
     "0": {
      "name": "Ở đáy màn",
      "text": "Dễ chạm một tay.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Dưới form",
      "text": "Ngay dưới ô mật khẩu.",
      "shots": [
       "1:1"
      ]
     },
     "2": {
      "name": "Dưới form",
      "text": "Ngay dưới ô mật khẩu.",
      "shots": [
       "2:2"
      ]
     },
     "3": {
      "name": "Dưới form",
      "text": "Ngay dưới ô mật khẩu.",
      "shots": [
       "3:2"
      ]
     }
    }
   }
  ],
  "states": [
   {
    "name": "Nút khi ô trống",
    "cells": {
     "0": {
      "name": "Vẫn bật",
      "text": "Nút Login đen khi ô mật khẩu trống.",
      "shots": [
       "0:1"
      ]
     },
     "1": {
      "name": "Khoá xám",
      "text": "Không nói còn thiếu gì.",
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
    "name": "Đã nhập",
    "cells": {
     "2": {
      "name": "Mật khẩu che chấm",
      "text": "Email điền sẵn.",
      "shots": [
       "2:2"
      ]
     },
     "3": {
      "name": "Email có nút xoá",
      "text": "Email điền sẵn.",
      "shots": [
       "3:2"
      ]
     }
    }
   },
   {
    "name": "Khách chưa đăng nhập",
    "cells": {
     "2": {
      "name": "Xem trang chủ",
      "text": "Sheet mời tạo tài khoản hoặc đăng nhập.",
      "shots": [
       "2:1"
      ]
     },
     "3": {
      "name": "Hồ sơ Guest",
      "text": "Vẫn dùng được cài đặt.",
      "shots": [
       "3:1"
      ],
      "tone": "do"
     }
    }
   },
   {
    "name": "Sai mật khẩu",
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
      "name": "Không có trong ảnh",
      "text": "Không có trong ảnh: cần research thêm.",
      "tone": "gap"
     }
    }
   }
  ],
  "apply": [
   {
    "name": "Nhãn cố định trên ô",
    "text": "Luôn có nhãn, không chỉ dựa vào placeholder.",
    "shots": [
     "0:1",
     "1:1"
    ],
    "refs": [
     1
    ]
   },
   {
    "name": "Nút Show mật khẩu",
    "text": "Thêm nút xem mật khẩu trong ô.",
    "shots": [
     "1:1",
     "2:2"
    ]
   },
   {
    "name": "Cho dùng trước, đăng nhập sau",
    "text": "Hỏi đăng nhập bằng bottom sheet khi người dùng cần, không chặn từ đầu.",
    "shots": [
     "2:1",
     "3:1"
    ]
   },
   {
    "name": "Đăng nhập Apple khi có social",
    "text": "App iOS có đăng nhập bên thứ ba thì thêm Sign in with Apple.",
    "shots": [
     "1:1",
     "3:2"
    ],
    "refs": [
     2
    ]
   },
   {
    "name": "Không bỏ trống ô",
    "text": "Ô không nhãn, không placeholder như Fiverr là điều cần tránh.",
    "shots": [
     "3:2"
    ],
    "refs": [
     1
    ],
    "tone": "dont"
   }
  ],
  "sources": [
   {
    "title": "NN/g – 10 Usability Heuristics for User Interface Design",
    "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
   },
   {
    "title": "Apple HIG – Sign in with Apple",
    "url": "https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple"
   }
  ],
  "written": "2026-12-17"
 }
});
