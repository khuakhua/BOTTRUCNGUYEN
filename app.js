const SOP_DATA = {
  "company": {
    "name": "CÔNG TY TNHH THƯƠNG MẠI DU LỊCH QUỐC TẾ TRÚC NGUYÊN",
    "shortName": "Trúc Nguyên Travel",
    "taxId": "0312660611",
    "address": "227 Phan Đình Phùng, Phường Trấn Biên, TP. Biên Hòa, Đồng Nai",
    "hotlines": [
      "0911 972 727",
      "+84 97 5831268",
      "0911 092 728"
    ],
    "slogan": "Chính phục thế giới theo thiết kế của bạn",
    "version": "Master SOP v3.1 (Web & GitHub Production Edition)"
  },
  "rules": {
    "fiveNos": [
      "Không dùng ngôn từ tạo áp lực giả (chốt ngay kẻo hết, chỉ còn 1 suất cuối, mai tăng giá).",
      "Không nhắn tin giục giã dồn dập khi khách chưa phản hồi (tối đa 1 tin hỏi thăm nhẹ sau 36–48h).",
      "Không đổ lỗi cho hãng bay, đối tác lưu trú hay thời tiết khi xảy ra sự cố.",
      "Không báo giá mập mờ rồi mới liệt kê phụ thu sau khi khách đồng ý.",
      "Không nói tắt, dùng tiếng lóng hoặc gửi tin nhắn cộc lốc thiếu chủ ngữ – vị ngữ."
    ],
    "fiveAlways": [
      "Luôn xác nhận lại thông tin khách vừa nêu trước khi trả lời để thể hiện sự lắng nghe.",
      "Luôn minh bạch cả quyền lợi lẫn điều kiện ràng buộc (hoàn, hủy, time-limit, tỷ giá, phụ thu).",
      "Luôn gợi ý đính kèm định dạng dễ lưu trữ (PDF, hình ảnh rõ nét, link Google Maps).",
      "Luôn kết thúc tin nhắn bằng một câu mở mang tính hỗ trợ, trao quyền chủ động cho khách.",
      "Luôn giữ giọng văn điềm đạm, ấm áp và chuẩn mực ngay cả khi khách hàng đang bức xúc."
    ],
    "circuitBreakers": [
      "Khách bức xúc gay gắt, khiếu nại, đòi bồi thường hoặc dọa đánh giá xấu -> Kích hoạt /kc-khunghoang & chuyển Quản lý.",
      "Giao dịch B2B / Đoàn thể MICE / Lô hàng logistics giá trị lớn -> Dùng /b2b-baogia & chuyển Chủ duyệt giá gốc.",
      "Yêu cầu ngoại lệ sai quy định (hoàn vé không hoàn hủy, đổi sát giờ bay) -> Tạm giữ luồng chờ duyệt.",
      "Thông báo từ chối Visa hoặc sự cố khẩn cấp tại sân bay -> Cần 1 chạm xác nhận (1-Click Approve) trước khi gửi.",
      "Lệnh chi tiền ra khỏi tài khoản công ty -> Xác thực sinh trắc học cuối cùng bởi Chủ doanh nghiệp."
    ]
  },
  "templates": [
    {
      "id": 1,
      "group": "Tiếp nhận & Báo giá",
      "tag": "#INTAKE",
      "code": "/in-nhucau",
      "title": "Khai thác thông tin đầu vào",
      "escalate": false,
      "keywords": [
        "hỏi tour",
        "tư vấn",
        "đi chơi",
        "giá sao",
        "bao nhiêu tiền",
        "vé máy bay",
        "sgn",
        "khh",
        "du lịch",
        "báo giá"
      ],
      "content": "Dạ chào anh/chị [Tên khách], Công ty Du lịch Quốc tế Trúc Nguyên rất vui được hỗ trợ thông tin cho hành trình sắp tới của mình. Để em tra cứu phương án lịch trình và mức giá chính xác nhất phù hợp với gia đình, anh/chị cho em xin thêm 4 thông tin cơ bản nhé ạ:\n1. Điểm khởi hành – Điểm đến dự kiến.\n2. Thời gian đi – về dự kiến (hoặc khoảng thời gian gia đình thuận tiện sắp xếp).\n3. Số lượng thành viên (bao gồm số người lớn, trẻ em và độ tuổi của các bé nếu có).\n4. Tiêu chuẩn mong muốn (ví dụ: ưu tiên giờ bay đẹp, khách sạn trung tâm, hay lịch trình nghỉ dưỡng nhẹ nhàng).\n\nAnh/chị chia sẻ giúp em các thông tin trên để em gửi bảng phương án chi tiết cho mình tham khảo nhé ạ."
    },
    {
      "id": 2,
      "group": "Tiếp nhận & Báo giá",
      "tag": "#INTAKE",
      "code": "/bg-thamkhao",
      "title": "Báo giá tham khảo lần đầu",
      "escalate": false,
      "keywords": [
        "gửi báo giá",
        "bảng giá",
        "chi phí trọn gói",
        "lịch trình chi tiết"
      ],
      "content": "Dạ chào anh/chị [Tên khách], cảm ơn anh/chị đã quan tâm đến dịch vụ [Tên tour/Chặng bay/Khách sạn] tại Trúc Nguyên. Em xin gửi thông tin chi tiết để anh/chị tiện tham khảo và cân nhắc:\n• Thời gian dự kiến: [Ngày đi – Ngày về] ([Số ngày] ngày [Số đêm] đêm).\n• Chi phí trọn gói: [Số tiền] VNĐ/khách (áp dụng cho nhóm [Số lượng] khách).\n• Dịch vụ đã bao gồm: [Vé máy bay, lưu trú chuẩn X sao, ăn uống, bảo hiểm...].\n• Chi phí chưa bao gồm / Có thể phát sinh: [Thuế VAT nếu lấy hóa đơn, chi tiêu cá nhân, phụ thu phòng đơn...].\n\nMức giá trên được cập nhật theo tình trạng chỗ tại thời điểm hiện tại (có hiệu lực đến [Giờ] ngày [Ngày/Tháng]). Anh/chị cứ xem qua lịch trình chi tiết trong file đính kèm cùng gia đình; nếu có điểm nào cần điều chỉnh cho phù hợp hơn với người lớn tuổi hoặc trẻ nhỏ, anh/chị cứ nhắn em thiết kế lại cho vừa vặn nhất nhé ạ."
    },
    {
      "id": 3,
      "group": "Tiếp nhận & Báo giá",
      "tag": "#INTAKE",
      "code": "/bg-hoitham",
      "title": "Hỏi thăm nhẹ nhàng sau 36–48h",
      "escalate": false,
      "keywords": [
        "hỏi thăm",
        "follow up",
        "chưa phản hồi",
        "đã xem"
      ],
      "content": "Dạ chào anh/chị [Tên khách], em nhắn tin hỏi thăm nhẹ xem anh/chị và gia đình đã xem qua lịch trình [Tên dịch vụ] hôm trước em gửi chưa ạ? Nếu có thông tin nào về giờ bay, tiêu chuẩn phòng hoặc chính sách trẻ em chưa rõ, anh/chị cứ nhắn để em giải đáp thêm cho mình dễ cân nhắc nhé. Em không làm phiền thêm nếu gia đình mình đang bận ạ!"
    },
    {
      "id": 4,
      "group": "Tiếp nhận & Báo giá",
      "tag": "#INTAKE",
      "code": "/bg-sosanh",
      "title": "Phản hồi khi khách thấy giá cao / so sánh",
      "escalate": false,
      "keywords": [
        "giá cao",
        "đắt",
        "bên kia rẻ hơn",
        "so sánh",
        "giảm giá"
      ],
      "content": "Dạ em rất hiểu và trân trọng sự cân nhắc kỹ lưỡng của anh/chị cho chuyến đi của gia đình. Thực tế mức giá giữa các đơn vị thường chênh lệch ở hạng mục [Tiêu chuẩn khách sạn trung tâm / Hãng bay giờ đẹp / Bảo hiểm & không phát sinh chi phí ẩn].\n\nAnh/chị cứ thoải mái so sánh các phương án phù hợp nhất với ngân sách của mình. Nếu cần em bóc tách riêng từng hạng mục hoặc điều chỉnh lại gói dịch vụ tinh gọn hơn để anh/chị tiện đối chiếu, em luôn sẵn sàng hỗ trợ ạ."
    },
    {
      "id": 5,
      "group": "Tiếp nhận & Báo giá",
      "tag": "#VE",
      "code": "/bg-biendong",
      "title": "Báo điều chỉnh giá do hết hạng chỗ / tỷ giá",
      "escalate": false,
      "keywords": [
        "tăng giá",
        "hết chỗ",
        "tỷ giá",
        "đổi giá",
        "hạng vé"
      ],
      "content": "Dạ chào anh/chị [Tên khách], em vừa vào hệ thống của [Hãng hàng không/Đối tác lưu trú] để giữ chỗ theo thông tin anh/chị vừa xác nhận. Tuy nhiên, hạng chỗ mức giá [Giá cũ] VNĐ vừa được hệ thống tự động đóng lại cách đây ít phút nên hiện tại hệ thống chỉ còn hạng chỗ kế tiếp với mức giá [Giá mới] VNĐ (chênh lệch [Số tiền chênh lệch] VNĐ).\n\nEm xin gửi kèm ảnh chụp màn hình hệ thống thời điểm hiện tại để anh/chị nắm thông tin minh bạch nhất. Anh/chị xem giúp em có tiếp tục xuất theo mức giá cập nhật này hay muốn em kiểm tra thêm khung giờ bay/ngày khác có mức giá tốt hơn để mình cân nhắc trước khi thanh toán nhé ạ."
    },
    {
      "id": 6,
      "group": "Tiếp nhận & Báo giá",
      "tag": "#B2B",
      "code": "/b2b-baogia",
      "title": "Báo giá Doanh nghiệp / Đoàn thể B2B",
      "escalate": true,
      "keywords": [
        "công ty",
        "đoàn",
        "doanh nghiệp",
        "mice",
        "team building",
        "hợp đồng",
        "số lượng lớn"
      ],
      "content": "Kính chào anh/chị [Tên người liên hệ] – đại diện [Tên công ty/Tổ chức], cảm ơn quý công ty đã tin tưởng liên hệ Công ty Du lịch Quốc tế Trúc Nguyên cho chương trình [Công tác / Du lịch đoàn / Vận chuyển định kỳ] sắp tới.\n\nDựa trên thông tin quý công ty cung cấp, em xin gửi kèm Bảng đề xuất phương án & Dự toán chi phí chi tiết (File PDF) bao gồm đầy đủ:\n• Lịch trình tối ưu theo khung giờ làm việc/sự kiện của đoàn.\n• Đơn giá chi tiết theo từng định mức số lượng khách và chính sách ưu đãi dành cho khách hàng doanh nghiệp.\n• Điều khoản thanh toán, tạm ứng và quy trình xuất Hóa đơn GTGT (VAT) hợp lệ.\n\nNếu quý công ty cần điều chỉnh hạng mục nào để phù hợp với ngân sách phê duyệt nội bộ hoặc cần một buổi trao đổi nhanh 10 phút với bộ phận điều hành, anh/chị cứ phản hồi để bên em sắp xếp ngay ạ."
    },
    {
      "id": 7,
      "group": "Thanh toán & VAT",
      "tag": "#THANHTOAN",
      "code": "/tt-huongdan",
      "title": "Gửi thông tin thanh toán & Time-limit",
      "escalate": false,
      "keywords": [
        "chuyển khoản",
        "số tài khoản",
        "đặt cọc",
        "thanh toán",
        "giữ chỗ",
        "time limit"
      ],
      "content": "Dạ để tiến hành giữ chỗ và xuất dịch vụ [Tên dịch vụ/Mã giữ chỗ] theo đúng thông tin anh/chị đã xác nhận, em xin gửi chi tiết thanh toán như sau:\n• Tổng giá trị dịch vụ: [Số tiền] VNĐ.\n• Số tiền thanh toán đợt này ([Tỷ lệ %]): [Số tiền] VNĐ.\n• Thời hạn giữ chỗ từ nhà cung cấp: Trước [Giờ] ngày [Ngày/Tháng] (sau thời điểm này hệ thống tự động nhả chỗ và giá có thể thay đổi theo hãng/đối tác).\n• Thông tin tài khoản định danh công ty: Ngân hàng [Tên ngân hàng] | STK: [Số tài khoản] | Chủ TK: CÔNG TY TNHH THƯƠNG MẠI DU LỊCH QUỐC TẾ TRÚC NGUYÊN | Nội dung: [Tên khách + SĐT + Mã booking].\n\nSau khi hoàn tất chuyển khoản, anh/chị gửi giúp em ảnh chụp biên lai để em xuất chứng từ xác nhận ngay cho mình nhé ạ."
    },
    {
      "id": 8,
      "group": "Thanh toán & VAT",
      "tag": "#THANHTOAN",
      "code": "/tt-xacnhan",
      "title": "Xác nhận nhận tiền & Xuất hóa đơn VAT",
      "escalate": false,
      "keywords": [
        "đã chuyển",
        "biên lai",
        "hóa đơn",
        "vat",
        "mã số thuế"
      ],
      "content": "Dạ em xác nhận Trúc Nguyên đã nhận được khoản thanh toán [Số tiền] VNĐ từ anh/chị cho dịch vụ [Tên dịch vụ]. Bộ phận điều hành đang tiến hành xuất [Vé/Voucher/Hợp đồng] và sẽ gửi bản chính thức cho anh/chị trong vòng [Số phút] phút tới.\n\nTrong trường hợp anh/chị cần xuất Hóa đơn GTGT (VAT) cho công ty, anh/chị gửi giúp em Mã số thuế, Tên đơn vị, Địa chỉ và Email nhận hóa đơn trong hôm nay để bộ phận kế toán xuất đúng kỳ hạn quy định nhé ạ."
    },
    {
      "id": 9,
      "group": "Thanh toán & VAT",
      "tag": "#THANHTOAN",
      "code": "/tt-hoantien",
      "title": "Xác nhận hoàn tiền từ Kế toán",
      "escalate": false,
      "keywords": [
        "hoàn tiền",
        "trả lại tiền",
        "nhận lại tiền",
        "ủy nhiệm chi"
      ],
      "content": "Dạ chào anh/chị [Tên khách], bộ phận kế toán Trúc Nguyên đã hoàn tất thủ tục chuyển hoàn khoản tiền [Số tiền] VNĐ cho dịch vụ [Tên dịch vụ/Mã booking] theo đúng biên bản xác nhận ngày [Ngày/Tháng].\n• Tài khoản nhận hoàn tiền: [Số tài khoản + Tên ngân hàng chính chủ của khách].\n• Chứng từ giao dịch: (Đính kèm Ủy nhiệm chi / Biên lai chuyển khoản bên dưới).\n\nAnh/chị kiểm tra lại tài khoản giúp em nhé ạ. Rất mong sẽ lại được đồng hành cùng anh/chị và gia đình trong những hành trình thuận lợi sắp tới!"
    },
    {
      "id": 10,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#VISA",
      "code": "/vs-hoso",
      "title": "Tư vấn danh mục hồ sơ Visa Quốc tế",
      "escalate": false,
      "keywords": [
        "visa",
        "thị thực",
        "hồ sơ",
        "giấy tờ",
        "lãnh sự",
        "nhật bản",
        "đài loan",
        "hàn quốc",
        "mỹ",
        "âu"
      ],
      "content": "Dạ chào anh/chị [Tên khách], em xin gửi danh mục hồ sơ cơ bản để xin visa [Tên nước] diện [Du lịch/Công tác] để mình tiện tham khảo và chủ động sắp xếp trước:\n1. Giấy tờ cá nhân: Hộ chiếu gốc (còn hạn trên 6 tháng và còn ít nhất 2 trang trống), 2 ảnh nền trắng [Kích thước], CCCD và xác nhận thông tin cư trú.\n2. Chứng minh công việc: Hợp đồng lao động kèm đơn xin nghỉ phép (đối với nhân viên) hoặc Giấy phép kinh doanh kèm biên lai nộp thuế 3 tháng gần nhất (đối với chủ doanh nghiệp).\n3. Chứng minh tài chính: Sổ tiết kiệm tối thiểu [Số tiền] VNĐ và sao kê tài khoản ngân hàng 3 tháng gần nhất.\n4. Thông tin chuyến đi: Xác nhận đặt vé máy bay, lưu trú và lịch trình dự kiến (bộ phận chuyên môn bên em sẽ hỗ trợ hoàn thiện phần này theo đúng tiêu chuẩn Lãnh sự quán).\n\nThời gian xét duyệt thông thường: Khoảng [Số ngày] làm việc kể từ ngày hoàn tất sinh trắc học/nộp hồ sơ (quyết định cấp duyệt cuối cùng thuộc thẩm quyền xét duyệt của Lãnh sự quán). Anh/chị cứ chia sẻ thời điểm dự kiến đi để em hỗ trợ tư vấn kỹ hơn theo từng trường hợp hồ sơ của gia đình mình nhé ạ."
    },
    {
      "id": 11,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#VISA",
      "code": "/td-capnhat",
      "title": "Cập nhật tiến độ hồ sơ chủ động",
      "escalate": false,
      "keywords": [
        "tới đâu rồi",
        "tiến độ",
        "khi nào có",
        "bao lâu nữa"
      ],
      "content": "Dạ chào anh/chị [Tên khách], em xin cập nhật nhanh tiến độ xử lý [Hồ sơ Visa / Yêu cầu hoàn vé / Xác nhận dịch vụ] của mình tính đến hôm nay ngày [Ngày/Tháng]:\n• Trạng thái hiện tại: [Đã tiếp nhận đầy đủ tại Lãnh sự quán / Đang chờ hãng hàng không duyệt hoàn theo quy trình].\n• Mốc thời gian dự kiến có phản hồi tiếp theo: Khoảng ngày [Ngày/Tháng].\n• Lưu ý từ phía khách hàng: Hiện tại anh/chị chưa cần bổ sung thêm giấy tờ hay thao tác gì thêm ạ.\n\nNgay khi có thông tin cập nhật mới nhất từ hệ thống, em sẽ nhắn báo anh/chị ngay lập tức để mình hoàn toàn yên tâm sắp xếp công việc nhé ạ."
    },
    {
      "id": 12,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#VISA",
      "code": "/vs-ketqua",
      "title": "Thông báo kết quả Visa (Đậu / Từ chối)",
      "escalate": true,
      "keywords": [
        "kết quả visa",
        "đậu visa",
        "rớt visa",
        "trượt visa",
        "từ chối visa"
      ],
      "content": "[Trường hợp 1 — Đậu Visa]: Dạ em xin báo tin vui tới anh/chị [Tên khách], hộ chiếu kèm visa [Tên nước] của mình đã được Lãnh sự quán cấp duyệt thành công với thời hạn từ [Ngày bắt đầu] đến [Ngày kết thúc]. Em xin gửi ảnh chụp mặt visa để anh/chị kiểm tra lại thông tin cá nhân, đồng thời sắp xếp gửi trả hộ chiếu gốc theo địa chỉ anh/chị thuận tiện nhận nhất ạ.\n\n[Trường hợp 2 — Từ chối Visa — CẦN CHỦ DUYỆT 1 CHẠM]: Dạ chào anh/chị [Tên khách], em vừa nhận lại hộ chiếu và thư phản hồi từ Lãnh sự quán [Tên nước]. Rất tiếc lần này hồ sơ của mình chưa được cấp duyệt theo lý do chung từ Lãnh sự là [Lý do theo thư từ chối]. Em rất chia sẻ với sự hụt hẫng của anh/chị khi kế hoạch chưa diễn ra như mong đợi. Chuyên viên hồ sơ bên em đã rà soát lại toàn bộ điểm yếu của bộ hồ sơ lần này; khi nào anh/chị thoải mái, em xin phép trao đổi kỹ để mình hoàn thiện lại các điểm cần bổ sung nếu có kế hoạch nộp lại trong thời gian tới ạ."
    },
    {
      "id": 13,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#VE",
      "code": "/ve-hanhly",
      "title": "Quy định Vé máy bay & Hành lý",
      "escalate": false,
      "keywords": [
        "hành lý",
        "bao nhiêu kg",
        "xách tay",
        "ký gửi",
        "sạc dự phòng",
        "chất lỏng"
      ],
      "content": "Dạ em xin gửi anh/chị thông tin quy định hành lý áp dụng cho hành trình [Chặng bay] của hãng hàng không [Tên hãng] (hạng vé [Hạng vé]):\n• Hành lý xách tay: Tối đa [Số kg] kg (gồm 1 kiện chính và 1 túi xách cá nhân nhỏ, kích thước không vượt quá [Kích thước]).\n• Hành lý ký gửi: Đã bao gồm [Số kg] kg (hoặc: Hiện chưa bao gồm trong giá vé tiêu chuẩn).\n• Lưu ý an ninh hàng không: Pin sạc dự phòng, thiết bị điện tử có pin lithium bắt buộc để trong hành lý xách tay; chất lỏng mang lên cabin không quá 100ml/chai và tổng dung tích không quá 1 lít.\n\nThông tin tham khảo thêm: Nếu gia đình mình dự kiến mang nhiều hành lý hơn tiêu chuẩn, việc đăng ký thêm gói ký gửi trước giờ khởi hành ít nhất [Số tiếng] tiếng thường tiết kiệm hơn khoảng 30–40% so với đóng phí trực tiếp tại sân bay. Khi nào xác định được lượng hành lý dự kiến, anh/chị nhắn lại để em kiểm tra mức phí quy định của hãng cho mình tham khảo nhé."
    },
    {
      "id": 14,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#VE",
      "code": "/db-hotro",
      "title": "Dịch vụ hỗ trợ đặc biệt (Xe lăn / Trẻ em / Thai phụ)",
      "escalate": false,
      "keywords": [
        "xe lăn",
        "bà bầu",
        "mang thai",
        "em bé",
        "nôi",
        "người già",
        "quá khổ"
      ],
      "content": "Dạ để đảm bảo hành trình thuận lợi nhất cho [Người cao tuổi / Em bé / Phụ nữ mang thai / Kiện hàng đặc biệt] của gia đình mình, em xin lưu ý một số quy định bắt buộc từ hãng/đối tác để mình chuẩn bị trước:\n• Thủ tục đăng ký trước: Dịch vụ [Xe lăn sân bay / Nôi em bé / Hành lý quá khổ] cần được xác nhận trên hệ thống trước giờ khởi hành tối thiểu [24–48] tiếng.\n• Giấy tờ y tế / Giấy tờ kèm theo: [Ví dụ: Giấy khám thai xác nhận đủ sức khỏe bay trong vòng 7 ngày đối với thai kỳ trên 27 tuần / Giấy khai sinh bản sao trích lục cho bé].\n\nAnh/chị gửi giúp em thông tin chi tiết để em đăng ký trực tiếp lên mã đặt chỗ và gửi xác nhận dịch vụ đặc biệt cho mình yên tâm trước ngày đi nhé ạ."
    },
    {
      "id": 15,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#LOGISTICS",
      "code": "/lg-vandon",
      "title": "Xác nhận & Cập nhật Vận chuyển / Logistics",
      "escalate": false,
      "keywords": [
        "gửi hàng",
        "vận đơn",
        "kiện hàng",
        "logistics",
        "giao nhận",
        "thông quan"
      ],
      "content": "Dạ chào anh/chị [Tên khách], Trúc Nguyên xác nhận đã tiếp nhận thông tin lô hàng/kiện hành lý [Mã vận đơn] với chi tiết như sau:\n• Thông tin kiện hàng: [Số kiện] kiện – Trọng lượng thực tế/quy đổi: [Số kg] kg.\n• Điểm gửi – Điểm nhận: Từ [Địa điểm gửi] đến [Địa điểm nhận].\n• Thời gian dự kiến giao nhận: Ngày [Ngày/Tháng] (trong khung giờ [Giờ]).\n• Lưu ý kiểm tra khi nhận: Anh/chị vui lòng kiểm tra tình trạng niêm phong, ngoại quan kiện hàng trước khi ký nhận biên bản bàn giao.\n\nMọi cập nhật về trạng thái thông quan/trung chuyển sẽ được gửi tự động qua tin nhắn này để anh/chị tiện theo dõi ạ."
    },
    {
      "id": 16,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#HOANHUY",
      "code": "/hh-chinhsach",
      "title": "Chính sách Hoàn / Hủy minh bạch",
      "escalate": false,
      "keywords": [
        "hoàn vé",
        "hủy tour",
        "đổi ngày",
        "đổi tên",
        "mất phí",
        "bảo lưu"
      ],
      "content": "Dạ về điều kiện thay đổi và hoàn hủy áp dụng cho dịch vụ [Tên tour/Mã vé/Booking phòng] của mình, em xin thông tin minh bạch theo quy định hiện hành từ nhà cung cấp như sau:\n• Thay đổi ngày khởi hành / Đổi tên: [Được phép/Không được phép] — Phí thay đổi theo quy định là [Số tiền] VNĐ, cộng chênh lệch giá dịch vụ (nếu có) tại thời điểm điều chỉnh.\n• Hủy dịch vụ trước ngày sử dụng [Số ngày] ngày: Mức phí hủy áp dụng là [Tỷ lệ %] tổng giá trị dịch vụ.\n• Hủy dịch vụ trong vòng [Số ngày] ngày trước khởi hành: Mức phí hủy là [Tỷ lệ %] theo điều khoản cam kết ban đầu.\n\nMốc thời gian muộn nhất để gửi yêu cầu điều chỉnh mà không phát sinh thêm phí là trước [Giờ] ngày [Ngày/Tháng]. Anh/chị cứ cân nhắc kế hoạch của gia đình, nếu cần em tính thử phương án dời ngày để so sánh mức chênh lệch trước khi quyết định thì em luôn sẵn sàng hỗ trợ ạ."
    },
    {
      "id": 17,
      "group": "Nghiệp vụ Chuyên môn",
      "tag": "#HOANHUY",
      "code": "/tc-kheoleo",
      "title": "Từ chối yêu cầu ngoài quy định lịch sự",
      "escalate": true,
      "keywords": [
        "ngoại lệ",
        "không mất phí",
        "hoàn vé khuyến mãi",
        "sát giờ"
      ],
      "content": "Dạ em rất hiểu mong muốn [Mô tả yêu cầu của khách: hoàn vé khuyến mãi / dời lịch sát giờ không mất phí...] của anh/chị trong tình huống này. Em cũng đã trực tiếp trao đổi với bộ phận điều hành và phía [Hãng bay/Khách sạn] để tìm cách hỗ trợ tối đa cho mình.\n\nTuy nhiên, theo điều khoản quy định bắt buộc từ nhà cung cấp áp dụng cho hạng dịch vụ này, hệ thống chưa thể hỗ trợ [Nội dung khách yêu cầu]. Phương án tốt nhất hiện tại bên em có thể xin hỗ trợ giúp anh/chị là [Phương án thay thế khả thi nhất, ví dụ: bảo lưu một phần / giảm phí đổi]. Anh/chị cân nhắc phương án này giúp em để em giữ quyền lợi kịp thời cho mình nhé ạ."
    },
    {
      "id": 18,
      "group": "Vận hành & Sự cố",
      "tag": "#CHECKIN",
      "code": "/ci-huongdan",
      "title": "Xác nhận Booking & Hướng dẫn Check-in",
      "escalate": false,
      "keywords": [
        "check in",
        "nhận phòng",
        "voucher",
        "mã đặt chỗ",
        "địa chỉ",
        "điểm đón"
      ],
      "content": "Dạ em xin gửi anh/chị thông tin xác nhận dịch vụ và hướng dẫn chi tiết cho hành trình ngày [Ngày/Tháng]:\n• Mã xác nhận / Voucher: [Mã booking] (em xin gửi kèm tệp tin gốc bên dưới để anh/chị tiện lưu trữ ngoại tuyến).\n• Thời gian nhận – trả phòng / Tập trung: Từ [Giờ check-in] ngày [Ngày đến] đến [Giờ check-out] ngày [Ngày đi].\n• Địa chỉ & Điểm đón: [Tên địa điểm + Link Google Maps].\n• Chuyên viên hỗ trợ trực tiếp tại điểm đến: [Tên HDV/Lễ tân] – Số điện thoại: [Số điện thoại].\n\nLưu ý trước chuyến đi: Anh/chị vui lòng mang theo CCCD hoặc Hộ chiếu bản gốc của toàn bộ thành viên để làm thủ tục thuận lợi. Kính chúc anh/chị và gia đình có một chuyến đi bình an và nhiều kỷ niệm đáng nhớ ạ."
    },
    {
      "id": 19,
      "group": "Vận hành & Sự cố",
      "tag": "#CHECKIN",
      "code": "/nl-truocbay",
      "title": "Nhắc lịch chủ động trước 48 giờ (T-48h)",
      "escalate": false,
      "keywords": [
        "nhắc lịch",
        "trước bay",
        "chuẩn bị gì",
        "thời tiết"
      ],
      "content": "Dạ chào anh/chị [Tên khách], chỉ còn 2 ngày nữa là đến lịch khởi hành chuyến đi [Điểm đến] của gia đình mình. Em xin phép nhắc nhẹ một số đầu mục quan trọng để mình chuẩn bị chu đáo nhất:\n1. Giấy tờ tùy thân: Kiểm tra lại CCCD/Hộ chiếu bản gốc còn nguyên vẹn, không rách mờ hoặc hết hạn.\n2. Thời tiết tại điểm đến: Dự báo nhiệt độ từ [Nhiệt độ]°C, [Nắng ráo/Có mưa nhẹ], anh/chị nhớ mang theo trang phục phù hợp và thuốc cá nhân cơ bản.\n3. Thời gian có mặt: Có mặt tại [Sân bay/Điểm đón] trước giờ khởi hành ít nhất [Số tiếng] tiếng để làm thủ tục thong thả.\n\nToàn bộ mã vé và thông tin liên hệ đầu mối đón tiễn đã được giữ ổn định. Nếu cần hỗ trợ thêm bất kỳ thông tin gì trước giờ xuất phát, anh/chị cứ nhắn trực tiếp cho em nhé ạ."
    },
    {
      "id": 20,
      "group": "Vận hành & Sự cố",
      "tag": "#SUCO",
      "code": "/sc-xuly",
      "title": "Xử lý sự cố phát sinh từ nhà cung cấp",
      "escalate": false,
      "keywords": [
        "delay",
        "hoãn chuyến",
        "đổi giờ bay",
        "hết phòng",
        "bảo trì"
      ],
      "content": "Dạ chào anh/chị [Tên khách], em vừa nhận được thông báo từ [Hãng hàng không/Đối tác lưu trú] về việc [Nội dung sự cố: thay đổi giờ bay / bảo trì hạng phòng...] ảnh hưởng đến lịch trình ngày [Ngày/Tháng] của mình. Em rất xin lỗi vì sự bất tiện ngoài mong muốn này.\n\nĐể đảm bảo quyền lợi và sự thoải mái nhất cho gia đình, Trúc Nguyên đã làm việc với đối tác và chuẩn bị sẵn 2 phương án xử lý để anh/chị lựa chọn:\n• Phương án 1: [Mô tả phương án giữ nguyên lịch trình hoặc nâng hạng miễn phí].\n• Phương án 2: [Mô tả phương án dời lịch miễn phí hoặc hoàn lại 100% phần dịch vụ bị ảnh hưởng].\n\nAnh/chị xem qua giúp em phương án nào thuận tiện nhất cho gia đình mình để em tiến hành xác nhận ngay với đối tác ạ."
    },
    {
      "id": 21,
      "group": "Vận hành & Sự cố",
      "tag": "#SUCO",
      "code": "/kc-hotro",
      "title": "Hỗ trợ khẩn cấp 24/7 tại sân bay / điểm đến",
      "escalate": true,
      "keywords": [
        "khẩn cấp",
        "mắc kẹt",
        "sân bay",
        "thất lạc hành lý",
        "nhập cảnh",
        "trễ chuyến"
      ],
      "content": "Dạ em đã nắm được tình huống anh/chị đang gặp phải tại [Sân bay/Khách sạn]. Anh/chị cứ giữ bình tĩnh, bộ phận trực điều hành Trúc Nguyên đang kết nối trực tiếp với [Đại diện hãng bay/Quản lý lưu trú/Đầu mối bản địa] để xử lý ngay cho mình.\n\nTrong lúc chờ phản hồi chính thức trong vòng [Số phút] phút tới, anh/chị giúp em giữ nguyên vị trí tại [Quầy số/Khu vực] và gửi giúp em hình ảnh [Thẻ lên máy bay/Biên bản hành lý/Thông báo từ quầy] để bên em làm việc nhanh nhất với đối tác ạ."
    },
    {
      "id": 22,
      "group": "Vận hành & Sự cố",
      "tag": "#SUCO",
      "code": "/vk-batkhakhang",
      "title": "Thông báo sự kiện bất khả kháng vĩ mô",
      "escalate": true,
      "keywords": [
        "bão",
        "thiên tai",
        "dịch bệnh",
        "đóng cửa",
        "bất khả kháng"
      ],
      "content": "Kính chào anh/chị [Tên khách], Công ty Du lịch Quốc tế Trúc Nguyên xin gửi thông báo khẩn liên quan đến tình hình [Thiên tai / Thời tiết cực đoan / Thay đổi quy định hàng không – xuất nhập cảnh] tại [Điểm đến] ảnh hưởng đến lịch trình ngày [Ngày/Tháng] của gia đình mình.\n\nHiện tại đội ngũ điều hành của Trúc Nguyên đang làm việc trực tiếp với hãng hàng không và các đối tác lưu trú tại điểm đến để cập nhật chính sách hỗ trợ bảo lưu/đổi ngày mới nhất dành cho khách hàng. Ngay khi nhận được văn bản xác nhận chính thức từ nhà cung cấp trong ít giờ tới, em sẽ thông tin chi tiết từng phương án để anh/chị lựa chọn đảm bảo an toàn và quyền lợi cao nhất cho gia đình ạ."
    },
    {
      "id": 23,
      "group": "Vận hành & Sự cố",
      "tag": "#SUCO",
      "code": "/kc-khunghoang",
      "title": "Hạ nhiệt khủng hoảng khi khách bức xúc gay gắt",
      "escalate": true,
      "keywords": [
        "bức xúc",
        "lừa đảo",
        "bóc phốt",
        "1 sao",
        "bồi thường",
        "tệ",
        "khiếu nại",
        "giận"
      ],
      "content": "Dạ chào anh/chị [Tên khách], em là [Tên Quản lý] phụ trách điều hành tại Công ty Du lịch Quốc tế Trúc Nguyên. Em đã đọc toàn bộ nội dung phản ánh của anh/chị và thực sự rất lấy làm tiếc khi gia đình mình phải trải qua sự việc không mong muốn này.\n\nBên em hoàn toàn trân trọng cảm xúc và quyền phản ánh chính đáng của anh/chị. Thay vì trao đổi qua tin nhắn dễ gây thiếu sót thông tin, em xin phép gọi điện trực tiếp cho anh/chị trong ít phút tới (hoặc vào khung giờ anh/chị thuận tiện) để lắng nghe đầy đủ sự việc và trực tiếp thống nhất phương án giải quyết thỏa đáng nhất cho gia đình mình. Rất mong anh/chị cho em xin ít phút trao đổi trực tiếp ạ."
    },
    {
      "id": 24,
      "group": "Hậu mãi & Đối tác",
      "tag": "#HAUMAI",
      "code": "/hm-camon",
      "title": "Hỏi thăm & Cảm ơn sau chuyến đi (T+1 ngày)",
      "escalate": false,
      "keywords": [
        "về đến nhà",
        "cảm ơn",
        "sau chuyến đi"
      ],
      "content": "Dạ chào anh/chị [Tên khách], hôm nay gia đình mình đã về đến nhà an toàn và nghỉ ngơi thoải mái chưa ạ?\n\nThay mặt tập thể Công ty Du lịch Quốc tế Trúc Nguyên, em xin chân thành cảm ơn anh/chị đã tin tưởng lựa chọn dịch vụ của bên em cho chuyến đi vừa qua. Nếu trong suốt hành trình có bất kỳ điểm nào về dịch vụ lưu trú, phương tiện hay khâu hỗ trợ chưa thật sự trọn vẹn, anh/chị cứ chia sẻ thẳng thắn để bên em rút kinh nghiệm và phục vụ tốt hơn trong tương lai. Kính chúc anh/chị và gia đình thật nhiều sức khỏe và bình an ạ!"
    },
    {
      "id": 25,
      "group": "Hậu mãi & Đối tác",
      "tag": "#HAUMAI",
      "code": "/hm-khieunai",
      "title": "Ghi nhận góp ý / Khiếu nại sau dịch vụ",
      "escalate": false,
      "keywords": [
        "góp ý",
        "chưa hài lòng",
        "phản ánh",
        "chưa tốt"
      ],
      "content": "Dạ em chân thành cảm ơn anh/chị đã dành thời gian phản hồi thẳng thắn về trải nghiệm [Nội dung khách chưa hài lòng]. Trúc Nguyên xin nhận thiếu sót trong khâu phối hợp lần này và đã chuyển thông tin trực tiếp đến bộ phận quản lý chất lượng để chấn chỉnh ngay với đối tác.\n\nSự góp ý của anh/chị rất quý giá để đội ngũ hoàn thiện hơn mỗi ngày. Một lần nữa em xin lỗi vì trải nghiệm chưa trọn vẹn của gia đình và mong có dịp được phục vụ anh/chị chu đáo hơn trong những hành trình sau ạ."
    },
    {
      "id": 26,
      "group": "Hậu mãi & Đối tác",
      "tag": "#HAUMAI",
      "code": "/hm-danhgia",
      "title": "Xin đánh giá trải nghiệm tự nhiên",
      "escalate": false,
      "keywords": [
        "hài lòng",
        "tuyệt vời",
        "đánh giá",
        "review",
        "khen"
      ],
      "content": "Dạ em rất vui khi biết gia đình mình đã có một hành trình suôn sẻ và nhiều niềm vui vừa qua! Sự hài lòng của anh/chị là động lực lớn nhất để đội ngũ Trúc Nguyên cố gắng mỗi ngày.\n\nNếu có 30 giây rảnh rỗi, anh/chị có thể chia sẻ vài dòng cảm nhận thực tế về chuyến đi tại đường link đánh giá của công ty bên dưới [Link Google Maps/Fanpage] để những khách hàng đi sau có thêm góc nhìn tham khảo khách quan nhé ạ. Em cảm ơn anh/chị rất nhiều và kính chúc gia đình mình luôn mạnh khỏe, bình an!"
    },
    {
      "id": 27,
      "group": "Hậu mãi & Đối tác",
      "tag": "#HAUMAI",
      "code": "/cs-giatri",
      "title": "Chăm sóc giá trị định kỳ & Tri ân khách thân thiết",
      "escalate": false,
      "keywords": [
        "sinh nhật",
        "hết hạn hộ chiếu",
        "tri ân",
        "khách quen"
      ],
      "content": "Dạ chào anh/chị [Tên khách], nhân dịp [Sinh nhật / Kỷ niệm / Nhắc hạn hộ chiếu còn dưới 8 tháng], tập thể Công ty Du lịch Quốc tế Trúc Nguyên xin gửi lời chúc sức khỏe, bình an và thành công tới anh/chị cùng gia đình.\n\nTrúc Nguyên rất trân trọng sự tin tưởng và đồng hành của anh/chị trong suốt thời gian qua. Tài khoản khách hàng của gia đình mình hiện được áp dụng đặc quyền [Ưu tiên giữ chỗ không cần cọc trong 24h / Hỗ trợ kiểm tra hồ sơ visa miễn phí / Tư vấn thủ tục gia hạn hộ chiếu online] cho các hành trình sắp tới. Bất cứ khi nào gia đình mình lên kế hoạch cho chuyến đi mới, đội ngũ Trúc Nguyên luôn sẵn sàng hỗ trợ chu đáo nhất ạ!"
    },
    {
      "id": 28,
      "group": "Hậu mãi & Đối tác",
      "tag": "#B2B",
      "code": "/dt-datdichvu",
      "title": "Văn bản đặt dịch vụ chuẩn hóa gửi Đối tác",
      "escalate": false,
      "keywords": [
        "đối tác",
        "nhà cung cấp",
        "land tour",
        "booking khách sạn",
        "đặt dịch vụ"
      ],
      "content": "Kính gửi Quý Đối tác [Tên đối tác], Công ty Du lịch Quốc tế Trúc Nguyên xin gửi yêu cầu kiểm tra tình trạng chỗ và xác nhận dịch vụ với thông tin chi tiết như sau:\n• Mã hồ sơ / Mã đoàn Trúc Nguyên: [Mã booking nội bộ]\n• Tên dịch vụ / Hạng phòng / Chặng bay: [Chi tiết dịch vụ]\n• Thời gian sử dụng: Từ ngày [Ngày đến] đến ngày [Ngày đi]\n• Số lượng khách: [Số người lớn] người lớn, [Số trẻ em] trẻ em (đính kèm danh sách định danh chi tiết)\n• Yêu cầu đặc biệt: [Ghi chú xuất hóa đơn VAT / Giờ đón tiễn / Tiêu chuẩn ăn uống]\n\nQuý Đối tác vui lòng kiểm tra và gửi lại xác nhận kèm thời hạn thanh toán (Time-limit) trước [Giờ] ngày [Ngày/Tháng] để Trúc Nguyên tiến hành thủ tục thanh toán đúng hạn. Trân trọng cảm ơn sự hợp tác của Quý Đối tác!"
    }
  ]
};

let aiConfig = {
  provider: localStorage.getItem('tn_ai_provider') || 'local',
  apiKey: localStorage.getItem('tn_ai_key') || ''
};

// Tab Switching
function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
}

// Render 28 Templates
function renderTemplates() {
  const query = document.getElementById('sopSearch').value.toLowerCase().trim();
  const group = document.getElementById('sopGroupFilter').value;
  const grid = document.getElementById('templateGrid');
  grid.innerHTML = '';

  const filtered = SOP_DATA.templates.filter(t => {
    const matchGroup = (group === 'ALL' || t.group === group);
    const matchQuery = !query ||
      t.code.toLowerCase().includes(query) ||
      t.title.toLowerCase().includes(query) ||
      t.content.toLowerCase().includes(query) ||
      t.tag.toLowerCase().includes(query);
    return matchGroup && matchQuery;
  });

  filtered.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tpl-card';
    card.innerHTML = `
      <div>
        <div class="tpl-top">
          <span class="tpl-code">${t.code}</span>
          <span class="tag-badge">${t.tag} • ${t.group}</span>
        </div>
        <div class="tpl-title">Mẫu ${String(t.id).padStart(2, '0')}: ${t.title}</div>
        <div class="tpl-body" id="tpl-text-${t.id}">${t.content}</div>
      </div>
      <div class="tpl-footer">
        <small style="color:#64748b">${t.escalate ? '🚨 Cần Chủ duyệt' : '⚡ Tự động 24/7'}</small>
        <div class="tpl-actions-group">
          <button class="btn btn-sm btn-soft" onclick="openFiller(${t.id})">✍️ Điền biến</button>
          <button class="btn btn-sm btn-primary" onclick="copyTemplate(${t.id})">📋 Copy</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function copyTemplate(id) {
  const tpl = SOP_DATA.templates.find(t => t.id === id);
  if (!tpl) return;
  navigator.clipboard.writeText(tpl.content);
  showToast(`Đã sao chép mẫu ${tpl.code} (${tpl.title})!`);
}

function copyText(text) {
  navigator.clipboard.writeText(text);
  showToast('Đã sao chép phản hồi chuẩn mực!');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2600);
}

// Intelligent Local Matcher (Master SOP v3.1)
function matchBestTemplate(userMsg) {
  const text = userMsg.toLowerCase();
  
  // Priority rules for safety & escalations
  if (/bức xúc|lừa đảo|bóc phốt|1 sao|bồi thường|tệ|khiếu nại|giận/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/kc-khunghoang');
  }
  if (/mắc kẹt|thất lạc hành lý|nhập cảnh|trễ chuyến|khẩn cấp/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/kc-hotro');
  }
  if (/đoàn|công ty|doanh nghiệp|mice|team building|45 người|số lượng lớn/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/b2b-baogia');
  }
  if (/giá cao|đắt|bên kia rẻ|so sánh/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/bg-sosanh');
  }
  if (/visa|thị thực|hồ sơ|lãnh sự/.test(text)) {
    if (/kết quả|đậu|rớt|trượt|từ chối/.test(text)) return SOP_DATA.templates.find(t => t.code === '/vs-ketqua');
    if (/tới đâu|tiến độ|bao lâu nữa/.test(text)) return SOP_DATA.templates.find(t => t.code === '/td-capnhat');
    return SOP_DATA.templates.find(t => t.code === '/vs-hoso');
  }
  if (/hành lý|bao nhiêu kg|xách tay|ký gửi/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/ve-hanhly');
  }
  if (/hoàn|hủy|đổi ngày|đổi tên|bảo lưu/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/hh-chinhsach');
  }
  if (/chuyển khoản|số tài khoản|đặt cọc|thanh toán/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/tt-huongdan');
  }
  if (/hóa đơn|vat|mã số thuế|đã chuyển/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/tt-xacnhan');
  }
  if (/check in|nhận phòng|voucher|điểm đón/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/ci-huongdan');
  }
  if (/delay|hoãn chuyến|đổi giờ bay/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/sc-xuly');
  }
  if (/gửi hàng|vận đơn|kiện hàng|logistics/.test(text)) {
    return SOP_DATA.templates.find(t => t.code === '/lg-vandon');
  }

  // Default intake template
  return SOP_DATA.templates.find(t => t.code === '/in-nhucau');
}

async function generateBotReply(userMsg) {
  const matched = matchBestTemplate(userMsg);

  // If user configured live Gemini or OpenAI API key
  if (aiConfig.provider === 'gemini' && aiConfig.apiKey) {
    try {
      const sysPrompt = `Bạn là trợ lý CSKH của Công ty Du lịch Quốc tế Trúc Nguyên (MST 0312660611). Tuân thủ nghiêm quy tắc 5 Không - 5 Luôn: lịch sự, minh bạch, không thúc ép hay chèo kéo. Dựa trên mẫu chuẩn ${matched.code} (${matched.title}), hãy viết câu trả lời tự nhiên, ấm áp cho câu hỏi sau của khách:`;
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${aiConfig.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${sysPrompt}\n\nKhách hỏi: ${userMsg}\n\nMẫu tham chiếu:\n${matched.content}` }] }]
        })
      });
      const data = await res.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (aiText) return { reply: aiText, template: matched };
    } catch (e) {
      console.warn('Fallback to offline SOP engine:', e);
    }
  }

  if (aiConfig.provider === 'openai' && aiConfig.apiKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${aiConfig.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: `Bạn là trợ lý CSKH của Công ty Du lịch Quốc tế Trúc Nguyên. Tuân thủ quy tắc 5 Không - 5 Luôn: minh bạch, lịch sự, không thúc ép hay chèo kéo. Tham chiếu mẫu ${matched.code}: ${matched.content}` },
            { role: 'user', content: userMsg }
          ]
        })
      });
      const data = await res.json();
      const aiText = data?.choices?.[0]?.message?.content;
      if (aiText) return { reply: aiText, template: matched };
    } catch (e) {
      console.warn('Fallback to offline SOP engine:', e);
    }
  }

  return { reply: matched.content, template: matched };
}

function appendMessage(sender, text, metaInfo = null) {
  const chatBox = document.getElementById('chatBox');
  const div = document.createElement('div');
  div.className = `msg ${sender}`;

  if (sender === 'user') {
    div.innerHTML = `
      <div class="msg-meta">Khách hàng • Vừa xong</div>
      <div class="msg-bubble">${text}</div>
    `;
  } else {
    const escalateHtml = metaInfo?.escalate
      ? `<div class="escalate-alert">🚨 CHỐT CHẶN NGẮT AN TOÀN: Hệ thống đã bắn cảnh báo khẩn về Telegram của Chủ doanh nghiệp!</div>`
      : '';
    div.innerHTML = `
      <div class="msg-meta">
        Trợ lý AI Trúc Nguyên
        <span class="tag-badge">${metaInfo.tag}</span>
        <span class="tag-badge">${metaInfo.code}</span>
      </div>
      <div class="msg-bubble">${escalateHtml}${text}</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
        <button class="copy-reply-btn" style="margin-top:0" onclick="openFillerByText(this.parentElement.previousElementSibling.innerText, '${metaInfo.code}', '${metaInfo.title}')">✍️ Điền nhanh thông tin khách</button>
        <button class="copy-reply-btn" style="margin-top:0" onclick="copyText(this.parentElement.previousElementSibling.innerText)">📋 Sao chép gửi khách</button>
      </div>
    `;
  }

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function handleSend() {
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  appendMessage('user', text);

  const result = await generateBotReply(text);
  appendMessage('bot', result.reply, result.template);
}

function sendPreset(text) {
  document.getElementById('userInput').value = text;
  handleSend();
}

function clearChat() {
  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML = `
    <div class="msg bot">
      <div class="msg-meta">Trợ lý AI Trúc Nguyên • Tự động 24/7 <span class="tag-badge">#SẴN_SÀNG</span></div>
      <div class="msg-bubble">Hội thoại đã được làm mới. Mời anh/chị nhập câu hỏi hoặc dán tin nhắn khách hàng để kiểm tra phản hồi chuẩn mực ạ!</div>
    </div>
  `;
}

// Modal Controls
function openApiModal() {
  document.getElementById('aiProvider').value = aiConfig.provider;
  document.getElementById('aiApiKey').value = aiConfig.apiKey;
  document.getElementById('apiModal').classList.remove('hidden');
}
function closeApiModal() {
  document.getElementById('apiModal').classList.add('hidden');
}
function saveApiConfig() {
  aiConfig.provider = document.getElementById('aiProvider').value;
  aiConfig.apiKey = document.getElementById('aiApiKey').value.trim();
  localStorage.setItem('tn_ai_provider', aiConfig.provider);
  localStorage.setItem('tn_ai_key', aiConfig.apiKey);
  closeApiModal();
  showToast('Đã lưu cấu hình AI Bot Trúc Nguyên!');
}

// Init
document.addEventListener('DOMContentLoaded', renderTemplates);

// Smart Placeholder Filler Engine
let currentRawTemplate = '';

function extractPlaceholders(text) {
  const matches = text.match(/\[([^\]]+)\]/g) || [];
  return [...new Set(matches.map(m => m.slice(1, -1)))];
}

function openFiller(id) {
  const tpl = SOP_DATA.templates.find(t => t.id === id);
  if (!tpl) return;
  openFillerByText(tpl.content, tpl.code, tpl.title);
}

function openFillerByText(rawText, code = '/sop', title = 'Mẫu phản hồi') {
  currentRawTemplate = rawText;
  document.getElementById('fillerTitle').textContent = `✍️ Điền Nhanh: ${title}`;
  document.getElementById('fillerCodeBadge').textContent = code;

  const placeholders = extractPlaceholders(rawText);
  const fieldsContainer = document.getElementById('fillerFields');
  fieldsContainer.innerHTML = '';

  if (placeholders.length === 0) {
    fieldsContainer.innerHTML = '<p style="font-size:12.5px;color:#64748b;">Mẫu này không có biến số cần điền, anh/chị có thể chỉnh sửa trực tiếp bên dưới.</p>';
  } else {
    placeholders.forEach((ph, idx) => {
      const div = document.createElement('div');
      div.className = 'filler-field';
      div.innerHTML = `
        <label>${ph}</label>
        <input type="text" data-ph="${ph}" placeholder="Nhập ${ph}..." oninput="updateFillerPreview()" />
      `;
      fieldsContainer.appendChild(div);
    });
  }

  document.getElementById('fillerPreview').value = rawText;
  document.getElementById('fillerModal').classList.remove('hidden');
}

function updateFillerPreview() {
  let updated = currentRawTemplate;
  document.querySelectorAll('#fillerFields input').forEach(inp => {
    const ph = inp.getAttribute('data-ph');
    const val = inp.value.trim();
    if (val) {
      updated = updated.split(`[${ph}]`).join(val);
    }
  });
  document.getElementById('fillerPreview').value = updated;
}

function copyFilledMessage() {
  const finalTxt = document.getElementById('fillerPreview').value;
  navigator.clipboard.writeText(finalTxt);
  closeFillerModal();
  showToast('Đã sao chép tin nhắn hoàn chỉnh gửi khách!');
}

function closeFillerModal() {
  document.getElementById('fillerModal').classList.add('hidden');
}
