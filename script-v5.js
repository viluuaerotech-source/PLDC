// =========================================================================
// 1. DỮ LIỆU 4 CHƯƠNG ÔN TẬP (115 CÂU) & 2 ĐỀ THI (80 CÂU)
// =========================================================================
const MODULES = [
  {
    "id": 1,
    "shortTitle": "Chương 1",
    "title": "Nhà nước và Pháp luật",
    "color": "red",
    "summary": [
      "Tiền đề kinh tế làm xuất hiện Nhà nước: chế độ tư hữu. Tiền đề xã hội: phân chia giai cấp, mâu thuẫn không điều hòa được.",
      "3 lần phân công LĐXH: (1) Chăn nuôi tách trồng trọt → (2) Thủ công nghiệp tách nông nghiệp → (3) Thương nghiệp ra đời.",
      "Quyền lực nhà nước (Điều 2 HP 2013): thống nhất, có phân công, phối hợp, kiểm soát — KHÔNG tam quyền phân lập.",
      "Cơ sở hiến định Đảng lãnh đạo: Điều 4 HP 2013. Quốc hội: lập hiến/lập pháp, giám sát tối cao, quyết định vấn đề quan trọng. Chính phủ: hành pháp. TAND: tư pháp. VKSND: công tố & kiểm sát tư pháp.",
      "Thuộc tính phân biệt PL với QP xã hội khác: tính được bảo đảm bằng Nhà nước. Hình thức PL chủ yếu ở VN: VBQPPL.",
      "Bộ trưởng ban hành Quyết định, Thông tư nhưng CHỈ Thông tư là VBQPPL. Một điều luật không nhất thiết đủ 3 bộ phận (Giả định – Quy định – Chế tài).",
      "NLPL là điều kiện cần, NLHV là điều kiện đủ. 4 loại TNPL: Hành chính, Hình sự, Dân sự, Kỷ luật."
    ],
    "questions": [
      {
        "id": 1,
        "hot": false,
        "text": "Theo Mác–Lênin, tiền đề KINH TẾ làm xuất hiện Nhà nước là:",
        "options": [
          "Chăn nuôi tách khỏi trồng trọt",
          "Sự xuất hiện của chế độ tư hữu",
          "Sự ra đời của tôn giáo",
          "Phân chia đơn vị hành chính"
        ],
        "correct": 1,
        "explanation": "Tiền đề kinh tế: tư hữu xuất hiện. Tiền đề xã hội: phân chia giai cấp, mâu thuẫn không điều hòa được, đấu tranh giai cấp. Nhà nước là phạm trù lịch sử, không vĩnh cửu."
      },
      {
        "id": 2,
        "hot": false,
        "text": "Ba lần phân công lao động xã hội theo thứ tự:",
        "options": [
          "Thủ công nghiệp tách nông nghiệp → chăn nuôi tách trồng trọt → thương nghiệp",
          "Thương nghiệp → chăn nuôi tách trồng trọt → thủ công nghiệp tách nông nghiệp",
          "Chăn nuôi tách trồng trọt → thủ công nghiệp tách nông nghiệp → thương nghiệp ra đời",
          "Trồng trọt tách chăn nuôi → thương nghiệp → thủ công nghiệp"
        ],
        "correct": 2,
        "explanation": "Đúng thứ tự trong slide: lần 1 chăn nuôi, lần 2 thủ công nghiệp, lần 3 thương nghiệp."
      },
      {
        "id": 3,
        "hot": true,
        "text": "Đâu KHÔNG phải đặc trưng của Nhà nước?",
        "options": [
          "Có chủ quyền quốc gia",
          "Phân chia dân cư theo đơn vị hành chính lãnh thổ",
          "Thu thuế bắt buộc",
          "Hoạt động dựa trên đóng góp tự nguyện của thành viên"
        ],
        "correct": 3,
        "explanation": "Năm đặc trưng: quyền lực công cộng đặc biệt; phân chia dân cư theo lãnh thổ; chủ quyền quốc gia; ban hành pháp luật; quy định và thu thuế BẮT BUỘC."
      },
      {
        "id": 4,
        "hot": true,
        "text": "Theo Điều 2 Hiến pháp 2013, quyền lực nhà nước là:",
        "options": [
          "Phân chia hoàn toàn giữa các cơ quan",
          "Thống nhất, có phân công, phối hợp, kiểm soát giữa các cơ quan khi thực hiện quyền lập pháp, hành pháp, tư pháp",
          "Tập trung vào một cơ quan duy nhất",
          "Do ba nhánh độc lập kiềm chế nhau"
        ],
        "correct": 1,
        "explanation": "Slide nhấn mạnh: quyền lực nhà nước là thống nhất, KHÔNG phân chia; có phân công, phối hợp, kiểm soát."
      },
      {
        "id": 5,
        "hot": false,
        "text": "Cơ sở hiến định của nguyên tắc Đảng lãnh đạo là:",
        "options": [
          "Điều 2",
          "Điều 4",
          "Điều 7",
          "Điều 8"
        ],
        "correct": 1,
        "explanation": "Điều 4 Hiến pháp 2013. Điều 2: quyền lực thuộc Nhân dân/thống nhất; Điều 7: bầu cử; Điều 8: Hiến pháp, pháp luật và tập trung dân chủ."
      },
      {
        "id": 6,
        "hot": false,
        "text": "Khi cơ quan nhà nước làm việc theo chế độ tập thể (nguyên tắc tập trung dân chủ):",
        "options": [
          "Thiểu số phục tùng đa số",
          "Đa số phục tùng thiểu số",
          "Nhân viên phục tùng thủ trưởng",
          "Quyết định theo ý người đứng đầu"
        ],
        "correct": 0,
        "explanation": "Chế độ tập thể: thiểu số phục tùng đa số. Chế độ thủ trưởng: nhân viên phục tùng thủ trưởng."
      },
      {
        "id": 7,
        "hot": true,
        "text": "Chức năng nào KHÔNG thuộc Quốc hội?",
        "options": [
          "Lập hiến, lập pháp",
          "Quyết định vấn đề quan trọng của đất nước",
          "Giám sát tối cao",
          "Thực hành quyền công tố"
        ],
        "correct": 3,
        "explanation": "Quốc hội có 3 chức năng đầu. Quyền công tố thuộc Viện kiểm sát nhân dân (Điều 109)."
      },
      {
        "id": 8,
        "hot": false,
        "text": "Cơ quan thực hiện quyền hành pháp, là cơ quan hành chính nhà nước cao nhất:",
        "options": [
          "Chủ tịch nước",
          "Chính phủ",
          "Quốc hội",
          "UBND cấp tỉnh"
        ],
        "correct": 1,
        "explanation": "Điều 94 Hiến pháp 2013: Chính phủ thực hiện quyền hành pháp, là cơ quan chấp hành của Quốc hội."
      },
      {
        "id": 9,
        "hot": false,
        "text": "TAND (Điều 102) và VKSND (Điều 109) lần lượt:",
        "options": [
          "Thực hiện quyền tư pháp; thực hành quyền công tố và kiểm sát hoạt động tư pháp",
          "Thực hành quyền công tố; thực hiện quyền tư pháp",
          "Thực hiện quyền hành pháp; kiểm sát hành chính",
          "Xét xử; điều tra tội phạm"
        ],
        "correct": 0,
        "explanation": "TAND: cơ quan xét xử, quyền tư pháp. VKSND: quyền công tố, kiểm sát hoạt động tư pháp."
      },
      {
        "id": 10,
        "hot": false,
        "text": "UBND ở địa phương do cơ quan nào bầu ra?",
        "options": [
          "Cử tri trực tiếp bầu",
          "Quốc hội",
          "HĐND cùng cấp",
          "Chính phủ"
        ],
        "correct": 2,
        "explanation": "UBND do HĐND cùng cấp bầu, là cơ quan chấp hành của HĐND. HĐND mới là cơ quan duy nhất ở địa phương do cử tri trực tiếp bầu (nhiệm kỳ 05 năm)."
      },
      {
        "id": 11,
        "hot": false,
        "text": "Pháp luật là hệ thống quy tắc xử sự chung do Nhà nước … và …",
        "options": [
          "Tự hình thành; do cộng đồng giám sát",
          "Ban hành (hoặc thừa nhận); được Nhà nước bảo đảm thực hiện",
          "Ban hành; do mọi người tự giác tuân theo",
          "Thỏa thuận; do tổ chức xã hội bảo đảm"
        ],
        "correct": 1,
        "explanation": "Khái niệm trong slide: ban hành (hoặc thừa nhận) và được Nhà nước bảo đảm thực hiện, phù hợp ý chí giai cấp thống trị."
      },
      {
        "id": 12,
        "hot": false,
        "text": "Thuộc tính đặc biệt quan trọng để phân biệt pháp luật với quy phạm xã hội khác:",
        "options": [
          "Tính quy phạm phổ biến",
          "Tính xác định chặt chẽ về hình thức",
          "Tính được bảo đảm bằng Nhà nước",
          "Tính tự nguyện"
        ],
        "correct": 2,
        "explanation": "Chỉ quy phạm pháp luật mới được Nhà nước bảo đảm thực hiện bằng nhiều hình thức, biện pháp khác nhau."
      },
      {
        "id": 13,
        "hot": false,
        "text": "Hình thức pháp luật chủ yếu ở Việt Nam:",
        "options": [
          "Tập quán pháp",
          "Tiền lệ pháp",
          "Văn bản quy phạm pháp luật",
          "Giáo lý tôn giáo"
        ],
        "correct": 2,
        "explanation": "Thế giới có 3 hình thức: luật tập quán, tiền lệ pháp, VBQPPL. VBQPPL là hình thức chủ yếu ở nước ta."
      },
      {
        "id": 14,
        "hot": false,
        "text": "Án lệ ở Việt Nam do ai lựa chọn và công bố (NQ 04/2019/NQ-HĐTP)?",
        "options": [
          "Quốc hội chọn, Chủ tịch nước công bố",
          "Hội đồng Thẩm phán TANDTC chọn, Chánh án TANDTC công bố",
          "Viện trưởng VKSNDTC chọn và công bố",
          "Bộ Tư pháp chọn và công bố"
        ],
        "correct": 1,
        "explanation": "Nếu có tình huống pháp lý tương tự mà Tòa không áp dụng án lệ thì phải nêu rõ lý do trong bản án."
      },
      {
        "id": 15,
        "hot": false,
        "text": "Cơ cấu của quy phạm pháp luật gồm:",
        "options": [
          "Giả định – Quy định – Chế tài",
          "Chủ thể – Khách thể – Nội dung",
          "Quyền – Nghĩa vụ – Trách nhiệm",
          "Mục đích – Nội dung – Hình thức"
        ],
        "correct": 0,
        "explanation": "Giả định (chủ thể nào, tình huống nào?), quy định (xử sự thế nào?), chế tài (hậu quả bất lợi nếu vi phạm?)."
      },
      {
        "id": 16,
        "hot": false,
        "text": "“Người nào xúc phạm nghiêm trọng nhân phẩm, danh dự của người khác” (Điều 155 BLHS) là bộ phận:",
        "options": [
          "Giả định",
          "Quy định",
          "Chế tài",
          "Không thuộc bộ phận nào"
        ],
        "correct": 0,
        "explanation": "Đây là giả định. Phần “thì bị phạt cảnh cáo, phạt tiền…” mới là chế tài."
      },
      {
        "id": 17,
        "hot": false,
        "text": "Nhận định đúng theo lưu ý của slide:",
        "options": [
          "Mỗi điều luật phải đủ cả 3 bộ phận của QPPL",
          "Một điều luật không nhất thiết có đủ cả 3 bộ phận",
          "Điều luật chỉ có chế tài",
          "Điều luật bắt buộc có giả định và chế tài"
        ],
        "correct": 1,
        "explanation": "Ví dụ: “cấm vượt đèn đỏ” không nhất thiết đủ 3 bộ phận."
      },
      {
        "id": 18,
        "hot": false,
        "text": "Bộ trưởng có quyền ban hành loại VBQPPL nào?",
        "options": [
          "Quyết định",
          "Nghị định",
          "Thông tư",
          "Nghị quyết"
        ],
        "correct": 2,
        "explanation": "Văn bản được ban hành ≠ VBQPPL. Bộ trưởng ban hành quyết định, thông tư nhưng chỉ THÔNG TƯ là VBQPPL."
      },
      {
        "id": 19,
        "hot": false,
        "text": "Nhóm nào gồm toàn “văn bản luật” (do Quốc hội ban hành)?",
        "options": [
          "Hiến pháp, Bộ luật, Luật, Nghị quyết của Quốc hội",
          "Hiến pháp, Pháp lệnh, Nghị định",
          "Luật, Nghị định, Thông tư",
          "Luật, Pháp lệnh, Quyết định của Thủ tướng"
        ],
        "correct": 0,
        "explanation": "Pháp lệnh, nghị định, thông tư… là văn bản dưới luật, hiệu lực thấp hơn."
      },
      {
        "id": 20,
        "hot": false,
        "text": "Hiệu lực của VBQPPL xét theo:",
        "options": [
          "Thời gian – Không gian – Đối tượng tác động",
          "Thời gian – Nội dung – Hình thức",
          "Không gian – Chủ thể – Hình thức",
          "Thẩm quyền – Trình tự – Thủ tục"
        ],
        "correct": 0,
        "explanation": "Ba loại: hiệu lực theo thời gian, không gian, đối tượng tác động."
      },
      {
        "id": 21,
        "hot": false,
        "text": "Quan hệ giữa năng lực pháp luật (NLPL) và năng lực hành vi (NLHV):",
        "options": [
          "NLHV là điều kiện cần, NLPL là điều kiện đủ",
          "NLPL là điều kiện cần, NLHV là điều kiện đủ",
          "Hai loại không liên quan",
          "Cả hai chỉ có khi đủ 18 tuổi"
        ],
        "correct": 1,
        "explanation": "NLPL xuất hiện từ khi sinh ra, chấm dứt khi chết. Chỉ có NLPL thì không thể tự mình tham gia quan hệ pháp luật."
      },
      {
        "id": 22,
        "hot": true,
        "text": "Dấu hiệu nào KHÔNG phải của vi phạm pháp luật?",
        "options": [
          "Hành vi xác định, nguy hiểm cho xã hội",
          "Hành vi trái pháp luật",
          "Chứa đựng lỗi của chủ thể",
          "Luôn gây thiệt hại vật chất"
        ],
        "correct": 3,
        "explanation": "4 dấu hiệu: hành vi nguy hiểm cho xã hội; trái pháp luật; có lỗi; chủ thể có năng lực hành vi."
      },
      {
        "id": 23,
        "hot": false,
        "text": "Thấy trước hậu quả CÓ THỂ xảy ra, không mong muốn nhưng có ý thức bỏ mặc. Đây là lỗi:",
        "options": [
          "Cố ý trực tiếp",
          "Cố ý gián tiếp",
          "Vô ý vì quá tự tin",
          "Vô ý vì cẩu thả"
        ],
        "correct": 1,
        "explanation": "Cố ý trực tiếp thì mong muốn hậu quả; cố ý gián tiếp thì bỏ mặc hậu quả xảy ra."
      },
      {
        "id": 24,
        "hot": false,
        "text": "Bốn loại trách nhiệm pháp lý gồm:",
        "options": [
          "Hành chính, hình sự, dân sự, kỷ luật",
          "Hình sự, dân sự, thương mại, lao động",
          "Hành chính, hình sự, dân sự, vật chất",
          "Hình sự, kỷ luật, bồi thường, lao động"
        ],
        "correct": 0,
        "explanation": "Phân loại theo tính chất biện pháp xử lý, cơ quan xử lý, đối tượng bị áp dụng."
      }
    ]
  },
  {
    "id": 2,
    "shortTitle": "Chương 2",
    "title": "Luật Hình sự (BLHS 2015)",
    "color": "amber",
    "summary": [
      "Đối tượng điều chỉnh: Nhà nước – người phạm tội (phương pháp quyền uy). Hành vi nguy hiểm không đáng kể: không phải tội phạm (K2 Đ8).",
      "4 loại tội phạm: Ít nghiêm trọng (≤3 năm); Nghiêm trọng (>3–7 năm); Rất nghiêm trọng (>7–15 năm); Đặc biệt nghiêm trọng (>15–20 năm, chung thân, tử hình).",
      "Lỗi: Cố ý trực tiếp (mong muốn) ≠ Cố ý gián tiếp (bỏ mặc) ≠ Vô ý quá tự tin (tin ngăn được/không xảy ra) ≠ Vô ý cẩu thả (không thấy dù phải thấy). Sự kiện bất ngờ (Đ20): không chịu TNHS.",
      "Độ tuổi: đủ 16t chịu mọi tội; từ đủ 14 đến dưới 16t chịu tội rất/đặc biệt nghiêm trọng theo luật định. Mất nhận thức do rượu, bia (Đ13) VẪN chịu TNHS.",
      "Thời hiệu truy cứu TNHS: 5 – 10 – 15 – 20 năm. Quyết định đại xá → ĐƯỢC miễn TNHS (K1 Đ29).",
      "Quy đổi tạm giam: 1 ngày tạm giam = 1 ngày tù = 3 ngày cải tạo KGG. Tử hình không áp dụng với <18t, phụ nữ có thai/nuôi con <36 tháng, đủ 75t.",
      "Tổng hợp hình phạt (Đ55): CTKGG ≤ 3 năm; Tù có thời hạn ≤ 30 năm. Án treo (Đ65): tù ≤ 3 năm, thử thách = 2× mức tù (1–5 năm), không áp dụng cho tái phạm/tái phạm nguy hiểm."
    ],
    "questions": [
      {
        "id": 25,
        "hot": false,
        "text": "Đối tượng và phương pháp điều chỉnh của Luật hình sự:",
        "options": [
          "Quan hệ giữa các cá nhân với nhau; phương pháp bình đẳng, thỏa thuận",
          "Quan hệ giữa Nhà nước với người phạm tội; phương pháp quyền uy",
          "Quan hệ giữa Nhà nước với doanh nghiệp; phương pháp hướng dẫn",
          "Quan hệ giữa bị hại và người phạm tội; phương pháp hòa giải"
        ],
        "correct": 1,
        "explanation": "Luật hình sự điều chỉnh quan hệ giữa Nhà nước với người thực hiện hành vi mà Nhà nước quy định là tội phạm, dùng phương pháp quyền uy buộc họ chịu trách nhiệm hình sự."
      },
      {
        "id": 26,
        "hot": true,
        "text": "Hành vi có dấu hiệu của tội phạm nhưng tính chất nguy hiểm cho xã hội KHÔNG đáng kể thì:",
        "options": [
          "Vẫn là tội phạm nhưng giảm nhẹ hình phạt",
          "Không phải tội phạm, được xử lý bằng biện pháp khác",
          "Là tội phạm ít nghiêm trọng",
          "Được miễn trách nhiệm hình sự"
        ],
        "correct": 1,
        "explanation": "Khoản 2 Điều 8 BLHS: không phải là tội phạm. Tính nguy hiểm đáng kể là dấu hiệu thứ nhất của tội phạm."
      },
      {
        "id": 27,
        "hot": false,
        "text": "Người nhận thức rõ hành vi nguy hiểm, thấy trước hậu quả và MONG MUỐN hậu quả xảy ra. Đây là lỗi:",
        "options": [
          "Cố ý gián tiếp",
          "Vô ý vì quá tự tin",
          "Cố ý trực tiếp",
          "Vô ý vì cẩu thả"
        ],
        "correct": 2,
        "explanation": "Cố ý trực tiếp (khoản 1 Điều 10): mong muốn hậu quả. Cố ý gián tiếp: không mong muốn nhưng có ý thức để mặc hậu quả xảy ra."
      },
      {
        "id": 28,
        "hot": false,
        "text": "Thấy trước hành vi có thể gây hậu quả nguy hại nhưng tin rằng hậu quả sẽ không xảy ra hoặc có thể ngăn ngừa được. Đây là lỗi:",
        "options": [
          "Vô ý vì quá tự tin",
          "Vô ý vì cẩu thả",
          "Cố ý gián tiếp",
          "Sự kiện bất ngờ"
        ],
        "correct": 0,
        "explanation": "Khoản 1 Điều 11. Còn vô ý vì cẩu thả là KHÔNG thấy trước hậu quả dù phải thấy trước và có thể thấy trước."
      },
      {
        "id": 29,
        "hot": true,
        "text": "Theo Điều 20 BLHS, gây hậu quả nguy hại nhưng KHÔNG thể thấy trước hoặc không buộc phải thấy trước thì:",
        "options": [
          "Chịu trách nhiệm hình sự về lỗi vô ý",
          "Chịu trách nhiệm hình sự giảm nhẹ",
          "Không phải chịu trách nhiệm hình sự (sự kiện bất ngờ)",
          "Chịu trách nhiệm dân sự và hình sự"
        ],
        "correct": 2,
        "explanation": "Sự kiện bất ngờ: không có lỗi nên không phải chịu trách nhiệm hình sự."
      },
      {
        "id": 30,
        "hot": false,
        "text": "Tội có mức cao nhất của khung hình phạt là 10 năm tù thuộc loại:",
        "options": [
          "Ít nghiêm trọng",
          "Nghiêm trọng",
          "Rất nghiêm trọng",
          "Đặc biệt nghiêm trọng"
        ],
        "correct": 2,
        "explanation": "Ít nghiêm trọng: đến 3 năm. Nghiêm trọng: trên 3 đến 7 năm. Rất nghiêm trọng: trên 7 đến 15 năm. Đặc biệt nghiêm trọng: trên 15 đến 20 năm, chung thân hoặc tử hình."
      },
      {
        "id": 31,
        "hot": false,
        "text": "Bốn yếu tố của cấu thành tội phạm và dấu hiệu bắt buộc của mặt khách quan:",
        "options": [
          "Khách thể, mặt khách quan, chủ thể, mặt chủ quan; bắt buộc có hành vi",
          "Khách thể, mặt khách quan, chủ thể, mặt chủ quan; bắt buộc có hậu quả",
          "Hành vi, hậu quả, lỗi, động cơ; bắt buộc có động cơ",
          "Chủ thể, lỗi, hậu quả, hình phạt; bắt buộc có hình phạt"
        ],
        "correct": 0,
        "explanation": "Trong mọi tội phạm, hành vi là dấu hiệu bắt buộc của mặt khách quan; hậu quả, phương tiện, thời gian, địa điểm… là dấu hiệu khác."
      },
      {
        "id": 32,
        "hot": false,
        "text": "Độ tuổi chịu trách nhiệm hình sự của cá nhân:",
        "options": [
          "Từ đủ 14 tuổi chịu mọi tội",
          "Từ đủ 16 tuổi chịu mọi tội (trừ luật quy định khác); từ đủ 14 đến dưới 16 chịu tội rất nghiêm trọng, đặc biệt nghiêm trọng thuộc các điều luật quy định",
          "Từ đủ 18 tuổi mới chịu trách nhiệm hình sự",
          "Từ đủ 16 tuổi chỉ chịu tội ít nghiêm trọng"
        ],
        "correct": 1,
        "explanation": "Slide: từ đủ 16 tuổi chịu về mọi loại tội phạm; từ đủ 14 đến dưới 16 chỉ về tội rất nghiêm trọng, đặc biệt nghiêm trọng quy định trong một số điều."
      },
      {
        "id": 33,
        "hot": true,
        "text": "Người phạm tội trong tình trạng mất khả năng nhận thức do dùng rượu, bia (Điều 13) thì:",
        "options": [
          "Không phải chịu trách nhiệm hình sự",
          "Vẫn phải chịu trách nhiệm hình sự",
          "Được giảm nhẹ bắt buộc",
          "Chỉ chịu trách nhiệm dân sự"
        ],
        "correct": 1,
        "explanation": "Điều 13: vẫn phải chịu trách nhiệm hình sự. Khác với Điều 21: mắc bệnh tâm thần làm mất khả năng nhận thức thì không phải chịu."
      },
      {
        "id": 34,
        "hot": false,
        "text": "Thời hiệu truy cứu trách nhiệm hình sự lần lượt với tội ít nghiêm trọng, nghiêm trọng, rất nghiêm trọng, đặc biệt nghiêm trọng là:",
        "options": [
          "3 – 5 – 10 – 15 năm",
          "5 – 10 – 15 – 20 năm",
          "5 – 7 – 15 – 20 năm",
          "10 – 15 – 20 – 25 năm"
        ],
        "correct": 1,
        "explanation": "Điều 27 BLHS: 05, 10, 15, 20 năm tính từ ngày tội phạm được thực hiện. Một số tội không áp dụng thời hiệu (Điều 28), vd xâm phạm an ninh quốc gia."
      },
      {
        "id": 35,
        "hot": true,
        "text": "Theo Điều 29, trường hợp nào người phạm tội ĐƯỢC miễn trách nhiệm hình sự (không phải “có thể”)?",
        "options": [
          "Mắc bệnh hiểm nghèo không còn khả năng gây nguy hiểm",
          "Tự thú trước khi bị phát giác",
          "Có quyết định đại xá",
          "Tự nguyện bồi thường và bị hại đề nghị miễn"
        ],
        "correct": 2,
        "explanation": "Khoản 1 (được miễn): thay đổi chính sách, pháp luật làm hành vi không còn nguy hiểm; có quyết định đại xá. Các trường hợp còn lại ở khoản 2, 3 chỉ là “có thể” được miễn."
      },
      {
        "id": 36,
        "hot": true,
        "text": "Tự ý nửa chừng chấm dứt việc phạm tội (Điều 16) khác phạm tội chưa đạt ở chỗ:",
        "options": [
          "Người phạm tội tự mình dừng dù không có gì ngăn cản; được miễn trách nhiệm hình sự về tội định phạm",
          "Do nguyên nhân ngoài ý muốn nên không thực hiện được đến cùng",
          "Chỉ là giai đoạn tìm kiếm, sửa soạn công cụ",
          "Luôn phải chịu trách nhiệm hình sự đầy đủ"
        ],
        "correct": 0,
        "explanation": "Chưa đạt (Điều 15): cố ý thực hiện nhưng không đến cùng vì nguyên nhân ngoài ý muốn. Nửa chừng chấm dứt: tự dừng, được miễn trách nhiệm về tội định phạm (nếu hành vi đã làm đủ cấu thành tội khác thì chịu tội đó)."
      },
      {
        "id": 37,
        "hot": false,
        "text": "Trong đồng phạm, người trực tiếp thực hiện tội phạm gọi là:",
        "options": [
          "Người tổ chức",
          "Người xúi giục",
          "Người giúp sức",
          "Người thực hành"
        ],
        "correct": 3,
        "explanation": "Tổ chức: chủ mưu, cầm đầu, chỉ huy. Xúi giục: kích động, dụ dỗ. Giúp sức: tạo điều kiện tinh thần hoặc vật chất. Đồng phạm không chịu trách nhiệm về hành vi vượt quá của người thực hành."
      },
      {
        "id": 38,
        "hot": false,
        "text": "Với mỗi tội phạm, Tòa án có thể tuyên:",
        "options": [
          "Nhiều hình phạt chính độc lập",
          "Đúng 01 hình phạt chính độc lập, có thể kèm một hoặc nhiều hình phạt bổ sung nếu điều luật quy định",
          "Chỉ hình phạt bổ sung",
          "Hình phạt bổ sung tuyên độc lập"
        ],
        "correct": 1,
        "explanation": "Hình phạt bổ sung không được tuyên độc lập, chỉ tuyên kèm hình phạt chính."
      },
      {
        "id": 39,
        "hot": true,
        "text": "Hình phạt nào CHỈ là hình phạt bổ sung (không bao giờ là hình phạt chính) đối với cá nhân?",
        "options": [
          "Phạt tiền",
          "Trục xuất",
          "Cải tạo không giam giữ",
          "Tịch thu tài sản"
        ],
        "correct": 3,
        "explanation": "Chính: cảnh cáo, phạt tiền, cải tạo không giam giữ, trục xuất, tù có thời hạn, tù chung thân, tử hình. Phạt tiền và trục xuất có thể là chính hoặc bổ sung; tịch thu tài sản chỉ là bổ sung."
      },
      {
        "id": 40,
        "hot": false,
        "text": "Thời hạn và cách trừ tạm giam: tù có thời hạn và cải tạo không giam giữ:",
        "options": [
          "Tù 3 tháng–20 năm, 1 ngày tạm giam = 1 ngày tù; cải tạo KGG 6 tháng–3 năm, 1 ngày tạm giam = 3 ngày cải tạo",
          "Tù 1–30 năm, 1 ngày tạm giam = 3 ngày tù",
          "Tù 3 tháng–20 năm, 1 ngày tạm giam = 3 ngày tù",
          "Cải tạo KGG 1–5 năm, 1 ngày tạm giam = 1 ngày"
        ],
        "correct": 0,
        "explanation": "Đúng như slide (tù tối đa 20 năm cho một hành vi phạm tội)."
      },
      {
        "id": 41,
        "hot": true,
        "text": "KHÔNG áp dụng hình phạt tử hình đối với:",
        "options": [
          "Người dưới 18 tuổi; phụ nữ có thai hoặc nuôi con dưới 36 tháng; người đủ 75 tuổi trở lên",
          "Người dưới 16 tuổi; phụ nữ có thai; người đủ 60 tuổi",
          "Người dưới 18 tuổi; phụ nữ nuôi con dưới 12 tháng; người đủ 70 tuổi",
          "Chỉ người dưới 18 tuổi"
        ],
        "correct": 0,
        "explanation": "Slide: dưới 18 tuổi khi phạm tội; phụ nữ có thai, phụ nữ đang nuôi con dưới 36 tháng tuổi; người đủ 75 tuổi trở lên khi phạm tội hoặc khi xét xử."
      },
      {
        "id": 42,
        "hot": false,
        "text": "Hình phạt đối với pháp nhân thương mại: mức phạt tiền thấp nhất và thời hạn đình chỉ hoạt động có thời hạn:",
        "options": [
          "1.000.000 đồng; 3 tháng–1 năm",
          "50.000.000 đồng; 06 tháng–03 năm",
          "10.000.000 đồng; 1–5 năm",
          "100.000.000 đồng; 06 tháng–05 năm"
        ],
        "correct": 1,
        "explanation": "Điều 77: phạt tiền không thấp hơn 50 triệu. Điều 78: đình chỉ có thời hạn 06 tháng đến 03 năm. Cá nhân: phạt tiền không thấp hơn 1.000.000 đồng."
      },
      {
        "id": 43,
        "hot": true,
        "text": "Tình tiết nào là tình tiết TĂNG NẶNG trách nhiệm hình sự (Điều 52)?",
        "options": [
          "Tự thú",
          "Lợi dụng chức vụ, quyền hạn để phạm tội",
          "Tự nguyện bồi thường thiệt hại",
          "Phạm tội do bị kích động về tinh thần"
        ],
        "correct": 1,
        "explanation": "Điều 52 chỉ liệt kê giới hạn các tình tiết tăng nặng (có tổ chức, chuyên nghiệp, lợi dụng chức vụ, côn đồ, đê hèn, tái phạm…). Các đáp án còn lại là tình tiết giảm nhẹ (Điều 51)."
      },
      {
        "id": 44,
        "hot": true,
        "text": "Quyết định hình phạt dưới mức thấp nhất của khung (khoản 1 Điều 54) cần:",
        "options": [
          "Ít nhất 01 tình tiết giảm nhẹ; chọn khung bất kỳ",
          "Ít nhất 02 tình tiết giảm nhẹ ở khoản 1 Điều 51; trong khung liền kề nhẹ hơn",
          "Ít nhất 03 tình tiết giảm nhẹ; trong khung nặng hơn",
          "Chỉ cần người phạm tội thành khẩn khai báo"
        ],
        "correct": 1,
        "explanation": "Phải có ít nhất hai tình tiết giảm nhẹ theo khoản 1 Điều 51 và hình phạt nằm trong khung liền kề nhẹ hơn."
      },
      {
        "id": 45,
        "hot": false,
        "text": "Tổng hợp hình phạt chính CÙNG LOẠI khi phạm nhiều tội:",
        "options": [
          "Cải tạo KGG không quá 3 năm; tù có thời hạn không quá 30 năm; phạt tiền cộng lại không giới hạn tối đa",
          "Cải tạo KGG không quá 5 năm; tù không quá 20 năm",
          "Tù có thời hạn không quá 20 năm; phạt tiền có mức tối đa",
          "Mọi hình phạt đều cộng lại không giới hạn"
        ],
        "correct": 0,
        "explanation": "Khoản 1 Điều 55. Hình phạt khác loại: 3 ngày cải tạo KGG = 1 ngày tù; nặng nhất là tù chung thân/tử hình thì hình phạt chung là chung thân/tử hình; phạt tiền, trục xuất không tổng hợp với loại khác."
      },
      {
        "id": 46,
        "hot": false,
        "text": "Một người thực hiện 01 hành vi nhưng thỏa mãn cấu thành nhiều tội (VB 233/TANDTC-PC) thì:",
        "options": [
          "Bị truy cứu về tất cả các tội",
          "Bị truy cứu về tội nhẹ hơn",
          "Bị truy cứu về tội nặng hơn",
          "Được miễn trách nhiệm hình sự"
        ],
        "correct": 2,
        "explanation": "Ví dụ: đốt xe ô tô gây hoảng sợ chỉ bị truy cứu tội khủng bố (nặng hơn), không thêm tội hủy hoại tài sản. Còn chuỗi nhiều hành vi, mỗi hành vi đủ cấu thành thì phạm nhiều tội."
      },
      {
        "id": 47,
        "hot": true,
        "text": "Điều kiện về hình phạt tù và thời gian thử thách của án treo:",
        "options": [
          "Phạt tù không quá 03 năm; thử thách bằng 02 lần mức phạt tù, không dưới 01 năm và không quá 05 năm",
          "Phạt tù không quá 05 năm; thử thách bằng mức phạt tù",
          "Phạt tù không quá 03 năm; thử thách luôn là 05 năm",
          "Phạt tù không quá 07 năm; thử thách từ 02 đến 10 năm"
        ],
        "correct": 0,
        "explanation": "Ví dụ: tù 3 năm cho hưởng án treo, thử thách 3×2 = 6 năm nhưng tối đa 5 năm nên là 5 năm. Án treo không phải hình phạt mà là biện pháp miễn chấp hành hình phạt tù có điều kiện."
      },
      {
        "id": 48,
        "hot": true,
        "text": "Trường hợp nào KHÔNG được hưởng án treo?",
        "options": [
          "Người phạm tội thành khẩn khai báo",
          "Có nơi cư trú rõ ràng",
          "Người thuộc trường hợp tái phạm, tái phạm nguy hiểm",
          "Có hai tình tiết giảm nhẹ trở lên"
        ],
        "correct": 2,
        "explanation": "Không được hưởng án treo: bỏ trốn đã bị đề nghị truy nã; phạm tội mới trong thời gian thử thách; bị xét xử cùng lúc nhiều tội hoặc phạm nhiều lần (trừ người dưới 18); tái phạm, tái phạm nguy hiểm."
      },
      {
        "id": 49,
        "hot": true,
        "text": "Người đang chấp hành bản án 5 năm tù (đã chấp hành 2 năm) lại phạm tội mới bị phạt 3 năm tù. Hình phạt chung theo khoản 2 Điều 56 là:",
        "options": [
          "8 năm",
          "6 năm",
          "5 năm",
          "3 năm"
        ],
        "correct": 1,
        "explanation": "Công thức tội mới: (HP bản án 1 − thời gian đã chấp hành) + HP bản án 2 = (5 − 2) + 3 = 6 năm."
      },
      {
        "id": 50,
        "hot": true,
        "text": "Nguyên tắc suy đoán vô tội (Điều 13 BLTTHS 2015) nghĩa là:",
        "options": [
          "Người bị buộc tội được coi là có tội cho đến khi chứng minh vô tội",
          "Người bị buộc tội được coi là không có tội cho đến khi có bản án kết tội của Tòa án đã có hiệu lực pháp luật",
          "Cơ quan tố tụng không cần chứng minh tội",
          "Người bị buộc tội phải tự chứng minh mình vô tội"
        ],
        "correct": 1,
        "explanation": "Khi không đủ và không thể làm sáng tỏ căn cứ buộc tội thì phải kết luận người bị buộc tội không có tội."
      }
    ]
  },
  {
    "id": 3,
    "shortTitle": "Chương 3",
    "title": "Luật Dân sự (Phần chung, Tài sản, Sở hữu & Thừa kế)",
    "color": "orange",
    "summary": [
      "Tự định đoạt trong quan hệ dân sự không tuyệt đối (VD: thừa kế bắt buộc Đ644). NLPLDS của cá nhân không bị hạn chế, trừ trường hợp BLDS/luật khác quy định.",
      "Từ đủ 15 đến dưới 18t: tự giao dịch TRỪ động sản có đăng ký và bất động sản. Chi nhánh, VPĐD KHÔNG phải là pháp nhân.",
      "4 loại tài sản (Đ105): Vật, tiền, giấy tờ có giá, quyền tài sản. Xe máy, ô tô là động sản (phải đăng ký).",
      "Đòi lại tài sản: HĐ không đền bù (đòi được Đ167); HĐ có đền bù + rời theo ý chí (không đòi được); HĐ có đền bù + bị trộm/mất ngoài ý chí (đòi được). ĐS đăng ký/BĐS (Đ168): đòi được trừ K2 Đ133.",
      "Thời hiệu thừa kế (Đ623): 30 năm (BĐS), 10 năm (ĐS), 10 năm (xác nhận/bác bỏ quyền TK), 3 năm (nghĩa vụ tài sản).",
      "Di chúc miệng (Đ629, 630): 2 người làm chứng, 5 ngày làm việc chứng thực, sau 3 tháng còn sống minh mẫn thì mặc nhiên hủy bỏ.",
      "Thừa kế thế vị (Đ652): chỉ áp dụng khi chia theo pháp luật. Truất quyền (Đ626) vẫn tính là 1 nhân suất khi chia Đ644; không được quyền hưởng (Đ621) thì không."
    ],
    "questions": [
      {
        "id": 51,
        "hot": false,
        "text": "Đối tượng điều chỉnh của Luật dân sự là:",
        "options": [
          "Mọi quan hệ nhân thân và một số quan hệ tài sản",
          "Quan hệ tài sản và một số quan hệ nhân thân",
          "Chỉ quan hệ tài sản",
          "Quan hệ giữa Nhà nước với công dân"
        ],
        "correct": 1,
        "explanation": "Luật dân sự điều chỉnh quan hệ tài sản và một số quan hệ nhân thân, trên cơ sở bình đẳng, tự do ý chí, độc lập về tài sản, tự chịu trách nhiệm (Điều 1 BLDS 2015)."
      },
      {
        "id": 52,
        "hot": false,
        "text": "Nhận định “phương pháp tự định đoạt trong quan hệ dân sự là tuyệt đối” là:",
        "options": [
          "Đúng",
          "Sai, vì có quy định bắt buộc như thừa kế không phụ thuộc nội dung di chúc (Điều 644)",
          "Đúng, vì luật dân sự không có quy định bắt buộc",
          "Sai, vì chủ thể không được tự thỏa thuận"
        ],
        "correct": 1,
        "explanation": "Cá nhân có quyền lập di chúc định đoạt tài sản (Điều 609) nhưng vẫn phải để phần cho người thừa kế bắt buộc."
      },
      {
        "id": 53,
        "hot": true,
        "text": "Nhận định SAI về năng lực pháp luật dân sự của cá nhân:",
        "options": [
          "Có từ khi sinh ra",
          "Không bị hạn chế trong mọi trường hợp",
          "Chấm dứt khi chết",
          "Do Nhà nước quy định"
        ],
        "correct": 1,
        "explanation": "Điều 18 BLDS: không bị hạn chế, TRỪ trường hợp BLDS hoặc luật khác quy định. Mọi cá nhân có NLPLDS như nhau."
      },
      {
        "id": 54,
        "hot": false,
        "text": "Cá nhân từ đủ 15 đến chưa đủ 18 tuổi khi giao dịch về động sản có đăng ký (vd xe máy) hoặc bất động sản:",
        "options": [
          "Tự xác lập, thực hiện",
          "Không được giao dịch",
          "Phải được người đại diện theo pháp luật đồng ý",
          "Chỉ giao dịch nhu cầu sinh hoạt hằng ngày"
        ],
        "correct": 2,
        "explanation": "Từ đủ 15 đến dưới 18: tự giao dịch, TRỪ động sản có đăng ký và bất động sản. Dưới 6 tuổi: do người đại diện. Từ 6 đến dưới 15: cần người đại diện đồng ý, trừ giao dịch sinh hoạt hằng ngày phù hợp lứa tuổi."
      },
      {
        "id": 55,
        "hot": true,
        "text": "Theo Điều 125, giao dịch của người chưa thành niên vẫn KHÔNG vô hiệu khi:",
        "options": [
          "Giao dịch bất động sản có giá trị lớn",
          "Giao dịch chỉ làm phát sinh quyền hoặc chỉ miễn trừ nghĩa vụ",
          "Người đó thấy mình đã trưởng thành",
          "Giao dịch không có người làm chứng"
        ],
        "correct": 1,
        "explanation": "Ngoại lệ: (a) nhu cầu thiết yếu hằng ngày của người chưa đủ 6 tuổi/mất NLHVDS; (b) chỉ phát sinh quyền hoặc miễn trừ nghĩa vụ; (c) được người xác lập thừa nhận sau khi thành niên hoặc khôi phục NLHVDS."
      },
      {
        "id": 56,
        "hot": true,
        "text": "Dấu hiệu nào KHÔNG phải điều kiện để là pháp nhân (Điều 74)?",
        "options": [
          "Được thành lập theo BLDS hoặc luật liên quan",
          "Có cơ cấu tổ chức",
          "Có tài sản độc lập và tự chịu trách nhiệm bằng tài sản đó",
          "Phải có ít nhất một chi nhánh"
        ],
        "correct": 3,
        "explanation": "Cần: thành lập hợp pháp; cơ cấu tổ chức; tài sản độc lập; nhân danh mình tham gia quan hệ pháp luật độc lập. Chi nhánh không bắt buộc."
      },
      {
        "id": 57,
        "hot": false,
        "text": "NLPLDS của pháp nhân phát sinh từ thời điểm nào?",
        "options": [
          "Khi có vốn điều lệ",
          "Khi được thành lập hoặc cho phép thành lập; nếu phải đăng ký thì từ lúc ghi vào sổ đăng ký",
          "Khi có thành viên đầu tiên",
          "Khi ký hợp đồng đầu tiên"
        ],
        "correct": 1,
        "explanation": "Điều 86: chấm dứt khi pháp nhân chấm dứt. NLHVDS của pháp nhân phát sinh, chấm dứt cùng lúc với NLPLDS."
      },
      {
        "id": 58,
        "hot": false,
        "text": "Chi nhánh của ngân hàng:",
        "options": [
          "Là pháp nhân độc lập",
          "Không phải pháp nhân, là đơn vị phụ thuộc, thực hiện toàn bộ hoặc một phần chức năng của pháp nhân",
          "Chỉ làm đại diện, không kinh doanh",
          "Là pháp nhân phi thương mại"
        ],
        "correct": 1,
        "explanation": "Điều 84: chi nhánh, văn phòng đại diện đều không phải pháp nhân. Văn phòng đại diện chỉ đại diện trong phạm vi được giao, không hoạt động theo chức năng chính."
      },
      {
        "id": 59,
        "hot": false,
        "text": "Theo BLDS 2015, tài sản gồm:",
        "options": [
          "Vật, tiền, giấy tờ có giá, quyền tài sản",
          "Động sản và bất động sản",
          "Vật và tiền",
          "Vật, tiền, quyền tài sản"
        ],
        "correct": 0,
        "explanation": "Điều 105: bốn loại. Động sản/bất động sản là một cách phân loại tài sản, không phải định nghĩa."
      },
      {
        "id": 60,
        "hot": false,
        "text": "Xe máy, xe ô tô theo pháp luật dân sự Việt Nam là:",
        "options": [
          "Bất động sản",
          "Động sản (là động sản phải đăng ký quyền sở hữu)",
          "Quyền tài sản",
          "Giấy tờ có giá"
        ],
        "correct": 1,
        "explanation": "Động sản là tài sản không phải bất động sản. Bất động sản: đất đai, nhà/công trình gắn liền đất, tài sản gắn liền với chúng và tài sản khác theo luật."
      },
      {
        "id": 61,
        "hot": false,
        "text": "Hoa lợi và lợi tức:",
        "options": [
          "Hoa lợi là khoản lợi từ khai thác tài sản; lợi tức là sản vật tự nhiên",
          "Hoa lợi là sản vật tự nhiên tài sản mang lại; lợi tức là khoản lợi thu được từ khai thác tài sản",
          "Hai khái niệm giống hệt nhau",
          "Cả hai đều chỉ là tiền lãi"
        ],
        "correct": 1,
        "explanation": "Điều 109 BLDS 2015."
      },
      {
        "id": 62,
        "hot": false,
        "text": "Giao dịch dân sự có hiệu lực khi (Điều 117):",
        "options": [
          "Chủ thể có năng lực phù hợp; hoàn toàn tự nguyện; mục đích, nội dung không vi phạm điều cấm, không trái đạo đức; hình thức là điều kiện khi luật có quy định",
          "Luôn phải lập bằng văn bản có công chứng",
          "Chỉ cần chủ thể đủ 18 tuổi",
          "Chỉ cần các bên đồng ý bằng lời nói"
        ],
        "correct": 0,
        "explanation": "Hình thức giao dịch (lời nói, văn bản, hành vi cụ thể) chỉ là điều kiện có hiệu lực khi luật quy định. Giao dịch vô hiệu thì không làm phát sinh, thay đổi, chấm dứt quyền, nghĩa vụ."
      },
      {
        "id": 63,
        "hot": false,
        "text": "Quyền sở hữu gồm ba quyền năng:",
        "options": [
          "Chiếm hữu, sử dụng, định đoạt",
          "Chiếm hữu, thế chấp, cầm cố",
          "Sử dụng, thừa kế, tặng cho",
          "Quản lý, khai thác, chuyển nhượng"
        ],
        "correct": 0,
        "explanation": "Chủ sở hữu được thực hiện mọi hành vi theo ý chí, nhưng không gây thiệt hại lợi ích Nhà nước, công cộng, quyền và lợi ích người khác."
      },
      {
        "id": 64,
        "hot": false,
        "text": "X là chủ xe, cho Y mượn xe. Y đang giữ xe là chiếm hữu:",
        "options": [
          "Không có căn cứ pháp luật",
          "Có căn cứ pháp luật (được chuyển giao qua giao dịch dân sự phù hợp)",
          "Không ngay tình",
          "Bất hợp pháp"
        ],
        "correct": 1,
        "explanation": "Điều 165: chiếm hữu có căn cứ gồm chủ sở hữu, người được ủy quyền quản lý, người được chuyển giao qua giao dịch phù hợp, người phát hiện và giữ tài sản đánh rơi… theo luật."
      },
      {
        "id": 65,
        "hot": false,
        "text": "Chiếm hữu không ngay tình là:",
        "options": [
          "Người chiếm hữu có căn cứ để tin mình có quyền",
          "Người chiếm hữu biết hoặc phải biết mình không có quyền đối với tài sản",
          "Người chiếm hữu không có giấy tờ",
          "Người chiếm hữu mua với giá rẻ"
        ],
        "correct": 1,
        "explanation": "Điều 180, 181. Người chiếm hữu không căn cứ pháp luật và không ngay tình thì phải trả lại tài sản (Điều 166) và hoàn trả hoa lợi, lợi tức từ thời điểm chiếm hữu (Điều 581)."
      },
      {
        "id": 66,
        "hot": true,
        "text": "A cho B mượn máy ảnh. B nói dối là của mình và TẶNG cho C (C ngay tình). A có đòi được máy ảnh từ C không?",
        "options": [
          "Có (Điều 167: hợp đồng không có đền bù)",
          "Không, vì C ngay tình",
          "Không, vì máy ảnh là động sản",
          "Chỉ đòi B bồi thường"
        ],
        "correct": 0,
        "explanation": "Động sản không phải đăng ký, người ngay tình nhận qua hợp đồng KHÔNG đền bù từ người không có quyền định đoạt thì chủ sở hữu được đòi lại."
      },
      {
        "id": 67,
        "hot": true,
        "text": "A cho B mượn máy ảnh. B nói dối là của mình và BÁN cho C (C ngay tình, có trả tiền). A có đòi được không?",
        "options": [
          "Có, vì C chiếm hữu không căn cứ",
          "Không, vì hợp đồng có đền bù và máy ảnh rời khỏi A theo ý chí (cho mượn)",
          "Có, vì A là chủ sở hữu",
          "Có, nếu C biết rõ"
        ],
        "correct": 1,
        "explanation": "Điều 167: hợp đồng có đền bù thì chủ chỉ đòi được khi vật bị lấy cắp, mất ngoài ý chí (mất cắp, cướp, lừa đảo…)."
      },
      {
        "id": 68,
        "hot": true,
        "text": "B lấy cắp xe đạp của A rồi bán cho C (C ngay tình, có trả tiền). A có đòi được không?",
        "options": [
          "Không, vì C ngay tình",
          "Có, vì tài sản rời khỏi chủ ngoài ý chí (bị lấy cắp)",
          "Không, vì có đền bù",
          "Chỉ đòi được nếu C đồng ý"
        ],
        "correct": 1,
        "explanation": "Hợp đồng có đền bù nhưng vật rời khỏi chủ sở hữu ngoài ý chí nên chủ được đòi (Điều 167)."
      },
      {
        "id": 69,
        "hot": true,
        "text": "Với động sản phải đăng ký quyền sở hữu hoặc bất động sản, chủ sở hữu (Điều 168):",
        "options": [
          "Không đòi được từ người ngay tình",
          "Được đòi lại từ người chiếm hữu ngay tình, trừ trường hợp khoản 2 Điều 133",
          "Chỉ đòi được nếu hợp đồng không đền bù",
          "Phải đòi bồi thường thay vì đòi tài sản"
        ],
        "correct": 1,
        "explanation": "Khoản 2 Điều 133: tài sản đã đăng ký, sau đó chuyển cho người thứ ba ngay tình dựa vào đăng ký thì giao dịch đó không bị vô hiệu."
      },
      {
        "id": 70,
        "hot": false,
        "text": "Căn cứ phát sinh trách nhiệm bồi thường thiệt hại ngoài hợp đồng:",
        "options": [
          "Có thiệt hại thực tế; có hành vi gây thiệt hại; có quan hệ nhân quả giữa hành vi và thiệt hại",
          "Chỉ cần có hành vi vi phạm",
          "Có hợp đồng và có vi phạm",
          "Chỉ cần có lỗi"
        ],
        "correct": 0,
        "explanation": "Ngoài ra lưu ý yếu tố lỗi. Giảm mức bồi thường khi đồng thời: không có lỗi/lỗi vô ý VÀ thiệt hại quá lớn so với khả năng kinh tế của người gây thiệt hại. Bên bị thiệt hại có lỗi thì không được bồi thường phần do lỗi của mình."
      },
      {
        "id": 71,
        "hot": false,
        "text": "Thời điểm mở thừa kế là thời điểm:",
        "options": [
          "Lập di chúc",
          "Người có tài sản chết hoặc bị Tòa án tuyên bố chết",
          "Chia di sản",
          "Người thừa kế nhận di sản"
        ],
        "correct": 1,
        "explanation": "Địa điểm mở thừa kế: nơi cư trú cuối cùng của người để lại di sản (hoặc nơi có toàn bộ/phần lớn di sản). Người để lại di sản chỉ có thể là cá nhân."
      },
      {
        "id": 72,
        "hot": false,
        "text": "Khi xác định di sản của người chết:",
        "options": [
          "Cộng cả tiền phúng điếu",
          "Tài sản chung vợ chồng chia đôi; thanh toán nghĩa vụ của người chết trước khi chia; tiền phúng điếu không cộng vào di sản",
          "Di sản bao gồm cả nghĩa vụ trả nợ",
          "Tài sản chung của vợ chồng đều là di sản"
        ],
        "correct": 1,
        "explanation": "Di sản gồm tài sản riêng của người chết và phần của họ trong tài sản chung. Tiền mai táng lấy từ di sản."
      },
      {
        "id": 73,
        "hot": true,
        "text": "Người nào KHÔNG được quyền hưởng di sản theo Điều 621?",
        "options": [
          "Người bị kết án về hành vi cố ý xâm phạm tính mạng người để lại di sản",
          "Người sống ở nước ngoài",
          "Người là con nuôi hợp pháp",
          "Người mới thành niên"
        ],
        "correct": 0,
        "explanation": "Còn gồm: vi phạm nghiêm trọng nghĩa vụ nuôi dưỡng; lừa dối, cưỡng ép, giả mạo, sửa, hủy, che giấu di chúc… Họ vẫn được hưởng nếu người để lại di sản cho hưởng theo di chúc."
      },
      {
        "id": 74,
        "hot": true,
        "text": "Thời hiệu yêu cầu chia di sản (Điều 623) là:",
        "options": [
          "10 năm bất động sản, 30 năm động sản",
          "30 năm bất động sản, 10 năm động sản",
          "10 năm cho cả hai",
          "3 năm cho cả hai"
        ],
        "correct": 1,
        "explanation": "Xác nhận hoặc bác bỏ quyền thừa kế: 10 năm; yêu cầu thực hiện nghĩa vụ tài sản của người chết: 03 năm. Tính từ thời điểm mở thừa kế."
      },
      {
        "id": 75,
        "hot": false,
        "text": "Hàng thừa kế thứ nhất theo Điều 651 gồm:",
        "options": [
          "Vợ, chồng, cha mẹ đẻ, cha mẹ nuôi, con đẻ, con nuôi",
          "Ông bà, anh chị em ruột",
          "Cô, dì, chú, bác",
          "Vợ, chồng, con và cháu"
        ],
        "correct": 0,
        "explanation": "Cùng hàng chia đều; chỉ khi không còn ai ở hàng trước mới đến hàng sau. Hàng 2: ông bà nội ngoại, anh chị em ruột, cháu ruột gọi người chết là ông bà."
      },
      {
        "id": 76,
        "hot": false,
        "text": "Vợ hoặc chồng ở hàng thừa kế thứ nhất là:",
        "options": [
          "Người sống chung như vợ chồng sau 01/01/2003 không đăng ký",
          "Vợ, chồng hợp pháp (có đăng ký kết hôn); hôn nhân chưa chấm dứt bằng bản án vẫn là hàng thứ nhất của nhau",
          "Người đã ly thân thì mất quyền thừa kế",
          "Người có tổ chức lễ cưới nhưng không đăng ký"
        ],
        "correct": 1,
        "explanation": "Ly thân, đã chia tài sản chung nhưng chưa ly hôn, đang xin ly hôn mà một bên chết… vẫn là hàng 1 (Điều 655). Con đẻ thừa kế dù trong hay ngoài giá thú."
      },
      {
        "id": 77,
        "hot": true,
        "text": "Thừa kế thế vị (Điều 652):",
        "options": [
          "Áp dụng cả thừa kế theo di chúc và theo pháp luật",
          "Cháu hưởng thay cha/mẹ đã chết trước hoặc cùng thời điểm với ông bà; chỉ áp dụng khi chia theo pháp luật",
          "Cha mẹ hưởng thay con",
          "Chỉ áp dụng khi cháu đủ 18 tuổi"
        ],
        "correct": 1,
        "explanation": "Nếu cháu cũng chết trước thì chắt hưởng thay. Cháu thành thai trước khi ông bà chết, sinh ra còn sống cũng được thế vị."
      },
      {
        "id": 78,
        "hot": true,
        "text": "A chết, di sản 720 triệu. Di chúc hợp pháp cho B, C, X mỗi người 1/3 của 1/3 di sản (tổng 1/3 di sản cho ba người). Phần 2/3 còn lại chia theo pháp luật cho B, C, D, E (hàng 1). B nhận tổng cộng bao nhiêu?",
        "options": [
          "80 triệu",
          "120 triệu",
          "200 triệu",
          "240 triệu"
        ],
        "correct": 2,
        "explanation": "Theo di chúc: 240 triệu chia 3 = 80 triệu. Theo pháp luật: 480 triệu chia 4 = 120 triệu. B = 80 + 120 = 200 triệu."
      },
      {
        "id": 79,
        "hot": false,
        "text": "Người lập di chúc từ đủ 15 đến chưa đủ 18 tuổi:",
        "options": [
          "Toàn quyền như người thành niên",
          "Phải lập thành văn bản và được cha, mẹ hoặc người giám hộ đồng ý",
          "Không được lập di chúc",
          "Chỉ lập di chúc miệng"
        ],
        "correct": 1,
        "explanation": "Từ đủ 18: toàn quyền (Điều 625). Chưa đủ 15 và người mất NLHVDS không được lập di chúc."
      },
      {
        "id": 80,
        "hot": false,
        "text": "Di chúc miệng (Điều 629, 630):",
        "options": [
          "Lập tùy ý, có hiệu lực vĩnh viễn",
          "Khi tính mạng bị đe dọa và không thể lập văn bản; có 2 người làm chứng; sau 03 tháng người lập còn sống, minh mẫn thì mặc nhiên bị hủy bỏ",
          "Cần 1 người làm chứng, không hết hạn",
          "Hết hiệu lực sau 05 ngày"
        ],
        "correct": 1,
        "explanation": "Trong 05 ngày làm việc phải được công chứng viên hoặc cơ quan có thẩm quyền chứng thực xác nhận chữ ký, điểm chỉ của người làm chứng."
      },
      {
        "id": 81,
        "hot": true,
        "text": "Truất quyền hưởng di sản (Điều 626) khác Điều 621 ở chỗ:",
        "options": [
          "Cần có bản án của Tòa",
          "Do ý chí người lập di chúc, không cần nêu lý do; người bị truất vẫn tính là một nhân suất khi chia thừa kế không phụ thuộc nội dung di chúc",
          "Do luật quy định, người đó không tính là nhân suất",
          "Hai trường hợp hoàn toàn giống nhau"
        ],
        "correct": 1,
        "explanation": "Điều 621 do BLDS quy định các trường hợp và người đó không được tính là một nhân suất."
      },
      {
        "id": 82,
        "hot": true,
        "text": "Thừa kế không phụ thuộc nội dung di chúc (Điều 644): người thuộc diện này được hưởng:",
        "options": [
          "Một nửa suất thừa kế theo pháp luật",
          "Hai phần ba một suất thừa kế theo pháp luật",
          "Một suất đầy đủ",
          "Một phần ba suất"
        ],
        "correct": 1,
        "explanation": "Gồm con chưa thành niên, cha, mẹ, vợ, chồng, con thành niên không có khả năng lao động. Ví dụ: di sản 600 triệu, hàng 1 có 4 người → 1 suất = 150 triệu; suất bắt buộc = 2/3 × 150 = 100 triệu."
      }
    ]
  },
  {
    "id": 4,
    "shortTitle": "Chương 4",
    "title": "Pháp luật về Lao động (BLLĐ 2019)",
    "color": "rose",
    "summary": [
      "Độ tuổi lao động tối thiểu: đủ 15 tuổi (trừ ngoại lệ Mục 1 Chương XI). Tập nghề ≤ 3 tháng, không thu học phí.",
      "Thử việc: 1 lần/công việc, không áp dụng HĐ <1 tháng, lương ≥ 85%, hủy không cần báo trước/bồi thường. Tối đa: 180 ngày (quản lý DN), 60 ngày (CĐ trở lên), 30 ngày (TC), 6 ngày làm việc (khác).",
      "HĐLĐ từ đủ 1 tháng trở lên bắt buộc bằng văn bản. HĐ XĐTH tối đa 36 tháng; hết hạn quá 30 ngày vẫn làm không ký mới → thành KXĐTH.",
      "Sửa đổi HĐLĐ báo trước ≥ 3 ngày làm việc; phụ lục không được sửa thời hạn. Tạm chuyển việc khác ≤ 60 ngày làm việc/năm, báo trước ≥ 3 ngày làm việc.",
      "NLĐ đơn phương (Đ35): không cần lý do, báo trước 45/30/3 ngày làm việc. Bỏ việc 5 ngày làm việc liên tục → NSDLĐ đơn phương (Đ36); 5 ngày cộng dồn/30 ngày hoặc 20 ngày/365 ngày → Sa thải (Đ125).",
      "Trợ cấp thôi việc (Đ46): ½ tháng lương/năm (trừ BHTN). Trợ cấp mất việc làm (Đ47): 1 tháng lương/năm (ít nhất 2 tháng lương).",
      "Nội quy lao động: ≥ 10 NLĐ phải bằng văn bản và đăng ký. Nghiêm cấm phạt tiền, cắt lương thay xử lý kỷ luật."
    ],
    "questions": [
      {
        "id": 83,
        "hot": false,
        "text": "Độ tuổi lao động tối thiểu của người lao động theo BLLĐ 2019:",
        "options": [
          "Đủ 18 tuổi",
          "Đủ 16 tuổi",
          "Đủ 15 tuổi, trừ trường hợp quy định ở Mục 1 Chương XI (lao động chưa thành niên)",
          "Đủ 14 tuổi"
        ],
        "correct": 2,
        "explanation": "Người lao động làm việc cho NSD LĐ theo thỏa thuận, được trả lương, chịu quản lý, điều hành, giám sát. Không phải mọi người lao động đều là người thành niên."
      },
      {
        "id": 84,
        "hot": false,
        "text": "Khi sử dụng người CHƯA ĐỦ 15 tuổi làm việc (Điều 145), NSDLĐ phải:",
        "options": [
          "Giao kết HĐLĐ bằng lời nói với cha mẹ",
          "Giao kết HĐLĐ bằng văn bản với người đó và người đại diện; giờ làm không ảnh hưởng học tập",
          "Không cần hợp đồng",
          "Chỉ giao kết với người đại diện"
        ],
        "correct": 1,
        "explanation": "Từ đủ 13 đến dưới 15 tuổi chỉ làm công việc nhẹ theo danh mục. Dưới 13 tuổi chỉ được làm nghệ thuật, thể dục, thể thao và phải có sự đồng ý của cơ quan chuyên môn về lao động thuộc UBND cấp tỉnh."
      },
      {
        "id": 85,
        "hot": true,
        "text": "Người làm việc KHÔNG có quan hệ lao động là người:",
        "options": [
          "Làm theo HĐLĐ, chịu sự điều hành của NSDLĐ",
          "Làm việc không trên cơ sở thuê mướn bằng HĐLĐ, không chịu quản lý, điều hành của bên kia (tự do, hợp tác, dịch vụ…)",
          "Làm việc cho cơ quan nhà nước",
          "Học nghề, tập nghề"
        ],
        "correct": 1,
        "explanation": "BLLĐ 2019 điều 2 mở rộng phạm vi: người lao động, người học nghề, tập nghề và người làm việc không có quan hệ lao động (chỉ mang tính định hướng)."
      },
      {
        "id": 86,
        "hot": false,
        "text": "Quan hệ lao động TẬP THỂ là quan hệ giữa:",
        "options": [
          "Một người lao động với NSDLĐ trên cơ sở HĐLĐ",
          "Tổ chức đại diện người lao động tại cơ sở với NSDLĐ hoặc với tổ chức đại diện NSDLĐ",
          "NSDLĐ với cơ quan nhà nước",
          "Hai người lao động với nhau"
        ],
        "correct": 1,
        "explanation": "Tổ chức đại diện người lao động tại cơ sở gồm công đoàn cơ sở và tổ chức của người lao động tại doanh nghiệp. Quan hệ lao động cá nhân dựa trên HĐLĐ."
      },
      {
        "id": 87,
        "hot": false,
        "text": "Tập nghề để làm việc cho NSDLĐ (Điều 61) có thời hạn:",
        "options": [
          "Không quá 03 tháng",
          "Không quá 06 tháng",
          "Không quá 12 tháng",
          "Không giới hạn"
        ],
        "correct": 0,
        "explanation": "NSDLĐ không được thu học phí, phải ký hợp đồng đào tạo nghề. Người học nghề, tập nghề từ đủ 14 tuổi; công việc nặng nhọc, độc hại, nguy hiểm phải từ đủ 18 tuổi (trừ nghệ thuật, thể dục, thể thao). Nếu trực tiếp lao động thì được trả lương."
      },
      {
        "id": 88,
        "hot": false,
        "text": "Hợp đồng đào tạo nghề (Điều 62) phải ký khi:",
        "options": [
          "Người lao động được đào tạo nâng cao, đào tạo lại từ kinh phí của NSDLĐ",
          "Người lao động tự học bằng tiền của mình",
          "Mọi lần NLD đi học",
          "Chỉ khi đào tạo ở nước ngoài"
        ],
        "correct": 0,
        "explanation": "Nội dung chủ yếu gồm nghề đào tạo, địa điểm, thời gian, lương khi đào tạo, thời hạn cam kết làm việc sau đào tạo, chi phí và trách nhiệm hoàn trả. Chi phí đào tạo gồm các khoản có chứng từ hợp lệ và cả tiền lương, tiền đóng BHXH, BHYT, BHTN trong thời gian học."
      },
      {
        "id": 89,
        "hot": false,
        "text": "Quy định đúng về thử việc:",
        "options": [
          "Có thể thử việc nhiều lần cho cùng một công việc",
          "Chỉ thử việc 1 lần đối với một công việc; không áp dụng với HĐLĐ dưới 01 tháng; lương thử việc phải ít nhất 85% lương công việc đó",
          "Lương thử việc tối đa 85%",
          "Thử việc bắt buộc với mọi loại HĐLĐ"
        ],
        "correct": 1,
        "explanation": "Có thể ghi nội dung thử việc trong HĐLĐ hoặc ký hợp đồng thử việc (Điều 24, 26). Nếu thỏa thuận thử việc trong HĐLĐ thì đóng BHXH bắt buộc."
      },
      {
        "id": 90,
        "hot": false,
        "text": "Thời gian thử việc tối đa với công việc yêu cầu trình độ cao đẳng trở lên là:",
        "options": [
          "06 ngày làm việc",
          "30 ngày",
          "60 ngày",
          "180 ngày"
        ],
        "correct": 2,
        "explanation": "Điều 25 BLLĐ 2019: 180 ngày (quản lý doanh nghiệp); 60 ngày (cao đẳng trở lên); 30 ngày (trung cấp, kỹ thuật viên, nghiệp vụ); 06 ngày làm việc (công việc khác). Lưu ý: nội dung này trong slide nằm ở hình ảnh, nên hãy đối chiếu lại slide."
      },
      {
        "id": 91,
        "hot": true,
        "text": "Trong thời gian thử việc (Điều 27), mỗi bên có quyền:",
        "options": [
          "Hủy bỏ hợp đồng mà không cần báo trước và không phải bồi thường",
          "Hủy bỏ nhưng phải báo trước 45 ngày",
          "Hủy bỏ nhưng phải bồi thường nửa tháng lương",
          "Không được hủy bỏ"
        ],
        "correct": 0,
        "explanation": "Khi kết thúc thử việc, NSDLĐ phải thông báo kết quả. Đạt thì tiếp tục HĐLĐ hoặc phải giao kết HĐLĐ (nếu có hợp đồng thử việc); không đạt thì chấm dứt."
      },
      {
        "id": 92,
        "hot": true,
        "text": "Thỏa thuận nào được coi là hợp đồng lao động (Điều 13)?",
        "options": [
          "Chỉ văn bản ghi tên “Hợp đồng lao động”",
          "Thỏa thuận tên gọi khác nhưng có nội dung việc làm có trả công, tiền lương và sự quản lý, điều hành, giám sát của một bên",
          "Thỏa thuận dịch vụ bên thuê không điều hành",
          "Thỏa thuận miệng giữa hai người bạn"
        ],
        "correct": 1,
        "explanation": "Trước khi nhận người lao động vào làm việc, NSDLĐ phải giao kết HĐLĐ. Đặc điểm: lệ thuộc pháp lý, đối tượng là việc làm có trả công, NLĐ tự thực hiện, thực hiện liên tục."
      },
      {
        "id": 93,
        "hot": true,
        "text": "Hình thức HĐLĐ: trường hợp nào BẮT BUỘC bằng văn bản?",
        "options": [
          "HĐLĐ có thời hạn từ đủ 01 tháng trở lên",
          "HĐLĐ dưới 01 tháng",
          "Chỉ HĐLĐ không xác định thời hạn",
          "Không trường hợp nào bắt buộc"
        ],
        "correct": 0,
        "explanation": "HĐLĐ dưới 01 tháng có thể bằng lời nói (trừ nhóm NLĐ do 1 người ủy quyền, NLĐ dưới 15 tuổi, giúp việc gia đình). Hợp đồng qua phương tiện điện tử dưới dạng thông điệp dữ liệu có giá trị như văn bản."
      },
      {
        "id": 94,
        "hot": false,
        "text": "Người lao động giao kết đồng thời nhiều HĐLĐ (Điều 19):",
        "options": [
          "Bị cấm hoàn toàn",
          "Được, nhưng phải thực hiện đầy đủ các nội dung đã giao kết; BHXH và BHTN đóng tại công ty ký HĐLĐ đầu tiên; BHYT đóng tại công ty có lương cao nhất",
          "Được, nhưng BHXH đóng tại công ty lương cao nhất",
          "Được, chỉ khi công ty cho phép"
        ],
        "correct": 1,
        "explanation": "Bảo hiểm tai nạn, bệnh nghề nghiệp: NSDLĐ đóng ở tất cả các công ty đã ký HĐLĐ (nếu thuộc diện bắt buộc, HĐLĐ từ 1 tháng)."
      },
      {
        "id": 95,
        "hot": false,
        "text": "Loại HĐLĐ xác định thời hạn có thời hạn tối đa là:",
        "options": [
          "12 tháng",
          "24 tháng",
          "36 tháng",
          "60 tháng"
        ],
        "correct": 2,
        "explanation": "Điều 20: không quá 36 tháng kể từ thời điểm có hiệu lực."
      },
      {
        "id": 96,
        "hot": true,
        "text": "HĐLĐ xác định thời hạn hết hạn mà người lao động vẫn làm việc. Quá 30 ngày mà hai bên không ký hợp đồng mới thì:",
        "options": [
          "HĐLĐ tự chấm dứt",
          "Hợp đồng đã giao kết trở thành HĐLĐ không xác định thời hạn",
          "Gia hạn thêm 12 tháng",
          "Phải ký HĐLĐ xác định thời hạn mới"
        ],
        "correct": 1,
        "explanation": "Trong 30 ngày phải ký mới. Nếu ký tiếp HĐLĐ xác định thời hạn thì chỉ được thêm 01 lần, sau đó NLĐ vẫn làm thì phải ký HĐLĐ không xác định thời hạn."
      },
      {
        "id": 97,
        "hot": false,
        "text": "Nhóm người lao động ủy quyền cho một người giao kết HĐLĐ (Điều 18) được áp dụng với:",
        "options": [
          "Mọi loại công việc",
          "Công việc theo mùa vụ, công việc nhất định dưới 12 tháng; người đủ 18 tuổi; HĐLĐ bằng văn bản kèm danh sách",
          "Công việc trên 12 tháng",
          "Chỉ người dưới 18 tuổi"
        ],
        "correct": 1,
        "explanation": "Nguyên tắc: người lao động trực tiếp giao kết. Nguyên tắc giao kết: tự nguyện, bình đẳng, thiện chí, hợp tác, trung thực."
      },
      {
        "id": 98,
        "hot": false,
        "text": "Sửa đổi, bổ sung HĐLĐ (Điều 33, 22): bên có yêu cầu phải báo trước ít nhất:",
        "options": [
          "01 ngày",
          "03 ngày làm việc; nếu không thỏa thuận được thì tiếp tục thực hiện HĐLĐ đã ký",
          "07 ngày; nếu không thỏa thuận được thì chấm dứt HĐLĐ",
          "30 ngày"
        ],
        "correct": 1,
        "explanation": "Thỏa thuận được thì ký phụ lục HĐLĐ hoặc HĐLĐ mới. Phụ lục có hiệu lực như HĐLĐ nhưng không được sửa đổi thời hạn của HĐLĐ."
      },
      {
        "id": 99,
        "hot": true,
        "text": "Tạm thời chuyển người lao động làm công việc khác (Điều 29):",
        "options": [
          "Không quá 60 ngày làm việc cộng dồn trong 01 năm; báo trước ít nhất 03 ngày làm việc",
          "Không quá 30 ngày, không cần báo trước",
          "Không quá 90 ngày, báo trước 01 ngày",
          "Không giới hạn nếu công ty cần"
        ],
        "correct": 0,
        "explanation": "Lương theo công việc mới; nếu thấp hơn lương công việc cũ thì được giữ nguyên lương cũ trong 30 ngày làm việc; lương mới ít nhất 85% lương cũ. Quá 60 ngày phải được NLĐ đồng ý bằng văn bản."
      },
      {
        "id": 100,
        "hot": false,
        "text": "Thời hạn báo trước khi NLĐ đơn phương chấm dứt HĐLĐ (Điều 35):",
        "options": [
          "45 ngày (không xác định thời hạn); 30 ngày (12–36 tháng); 03 ngày làm việc (dưới 12 tháng)",
          "30 ngày; 15 ngày; 03 ngày",
          "60 ngày; 45 ngày; 30 ngày",
          "45 ngày cho mọi loại"
        ],
        "correct": 0,
        "explanation": "BLLĐ 2019: NLĐ có quyền đơn phương chấm dứt KHÔNG CẦN LÝ DO với mọi loại HĐLĐ. Ngành đặc thù theo quy định của Chính phủ."
      },
      {
        "id": 101,
        "hot": true,
        "text": "Trường hợp nào NLĐ đơn phương chấm dứt HĐLĐ KHÔNG cần báo trước?",
        "options": [
          "Muốn đổi việc có lương cao hơn",
          "Không được trả đủ lương hoặc trả lương không đúng thời hạn; bị ngược đãi, quấy rối tình dục; không được bố trí đúng công việc, địa điểm",
          "Thấy không hợp với đồng nghiệp",
          "Chưa hoàn thành công việc được giao"
        ],
        "correct": 1,
        "explanation": "Còn có: nữ lao động mang thai phải nghỉ việc theo khoản 1 Điều 138, bị cưỡng bức lao động…"
      },
      {
        "id": 102,
        "hot": false,
        "text": "Căn cứ NSDLĐ được đơn phương chấm dứt HĐLĐ xuất phát từ vi phạm của NLĐ (Điều 36) gồm:",
        "options": [
          "NLĐ thường xuyên không hoàn thành công việc theo quy chế đánh giá của NSDLĐ; tự ý bỏ việc từ 05 ngày làm việc liên tục không lý do chính đáng; cung cấp thông tin không trung thực khi giao kết",
          "NLĐ mang thai",
          "NLĐ đang nghỉ hàng năm",
          "NLĐ điều trị bệnh theo chỉ định"
        ],
        "correct": 0,
        "explanation": "Quy chế đánh giá do NSDLĐ ban hành nhưng phải tham khảo tổ chức đại diện NLĐ tại cơ sở; khác với nội quy lao động (phải đăng ký). Căn cứ khách quan: thiên tai, hỏa hoạn… phải giảm chỗ làm việc; ốm đau điều trị 12 tháng liên tục; đủ tuổi nghỉ hưu."
      },
      {
        "id": 103,
        "hot": true,
        "text": "Trường hợp NSDLĐ KHÔNG được đơn phương chấm dứt HĐLĐ (Điều 37):",
        "options": [
          "NLĐ tự ý bỏ việc 05 ngày liên tục",
          "NLĐ nữ mang thai, nghỉ thai sản hoặc nuôi con dưới 12 tháng tuổi; NLĐ đang nghỉ hàng năm, nghỉ việc riêng được đồng ý",
          "NLĐ thường xuyên không hoàn thành công việc",
          "NLĐ đủ tuổi nghỉ hưu"
        ],
        "correct": 1,
        "explanation": "Cũng không được chấm dứt khi NLĐ ốm đau, tai nạn, bệnh nghề nghiệp đang điều trị, trừ trường hợp điểm b khoản 1 Điều 36."
      },
      {
        "id": 104,
        "hot": true,
        "text": "Trường hợp nào có thể bị xử lý kỷ luật sa thải (Điều 125)?",
        "options": [
          "Trễ giờ 3 lần trong tháng",
          "Trộm cắp, tham ô, đánh bạc, cố ý gây thương tích, sử dụng ma túy tại nơi làm việc; tiết lộ bí mật kinh doanh; tự ý bỏ việc 05 ngày cộng dồn/30 ngày hoặc 20 ngày cộng dồn/365 ngày",
          "Không hoàn thành chỉ tiêu doanh số một quý",
          "Xin nghỉ ốm có xác nhận y tế"
        ],
        "correct": 1,
        "explanation": "Lý do chính đáng gồm thiên tai, hỏa hoạn, bản thân hoặc thân nhân ốm có xác nhận của cơ sở khám chữa bệnh có thẩm quyền và trường hợp khác trong nội quy."
      },
      {
        "id": 105,
        "hot": true,
        "text": "NLĐ đơn phương chấm dứt HĐLĐ TRÁI PHÁP LUẬT (Điều 40) thì:",
        "options": [
          "Vẫn được trợ cấp thôi việc",
          "Không được trợ cấp thôi việc; bồi thường nửa tháng lương cộng tiền lương những ngày không báo trước; hoàn trả chi phí đào tạo",
          "Chỉ phải bồi thường một tháng lương",
          "Không phải chịu trách nhiệm gì"
        ],
        "correct": 1,
        "explanation": "Điều 40 BLLĐ 2019."
      },
      {
        "id": 106,
        "hot": true,
        "text": "NSDLĐ đơn phương chấm dứt HĐLĐ TRÁI PHÁP LUẬT (Điều 41) phải:",
        "options": [
          "Chỉ trả trợ cấp thôi việc",
          "Nhận NLĐ trở lại làm việc; trả lương, đóng BHXH, BHYT, BHTN những ngày không được làm việc và trả thêm ít nhất 02 tháng lương theo HĐLĐ",
          "Trả thêm 01 tháng lương",
          "Không phải trả gì nếu NLĐ đã tìm việc mới"
        ],
        "correct": 1,
        "explanation": "Nếu NLĐ không muốn tiếp tục làm việc thì ngoài các khoản trên còn phải trả trợ cấp thôi việc. Nếu NSDLĐ không muốn nhận lại và NLĐ đồng ý thì thêm khoản bồi thường thỏa thuận, ít nhất 02 tháng lương."
      },
      {
        "id": 107,
        "hot": true,
        "text": "Trợ cấp thôi việc (Điều 46) được tính:",
        "options": [
          "Mỗi năm làm việc 01 tháng lương, cho người làm từ 06 tháng",
          "Mỗi năm làm việc một nửa tháng lương, cho người làm thường xuyên từ đủ 12 tháng; lương bình quân 06 tháng liền kề; trừ thời gian đã tham gia BHTN",
          "Mỗi năm làm việc hai tháng lương",
          "Chỉ tính khi NLĐ bị sa thải"
        ],
        "correct": 1,
        "explanation": "Không được hưởng: bị sa thải; đủ điều kiện hưởng lương hưu; tự ý bỏ việc 05 ngày làm việc liên tục không lý do chính đáng; nghỉ theo Điều 42, 43 (vì đã có trợ cấp mất việc làm)."
      },
      {
        "id": 108,
        "hot": true,
        "text": "Trợ cấp mất việc làm (Điều 47) được trả khi mất việc do thay đổi cơ cấu, công nghệ, lý do kinh tế (Điều 42, 43) với mức:",
        "options": [
          "Mỗi năm một nửa tháng lương",
          "Mỗi năm 01 tháng lương, nhưng ít nhất 02 tháng lương",
          "Ít nhất 06 tháng lương",
          "Mỗi năm 02 tháng lương"
        ],
        "correct": 1,
        "explanation": "Áp dụng cho người làm thường xuyên từ đủ 12 tháng. Bản chất: một nửa là trợ cấp thôi việc, một nửa là bồi thường vì mất việc không do lỗi NLĐ."
      },
      {
        "id": 109,
        "hot": false,
        "text": "Khi HĐLĐ chấm dứt, hai bên phải thanh toán đầy đủ các khoản liên quan trong:",
        "options": [
          "07 ngày, không được kéo dài",
          "14 ngày làm việc; một số trường hợp được kéo dài nhưng không quá 30 ngày",
          "30 ngày cho mọi trường hợp",
          "60 ngày"
        ],
        "correct": 1,
        "explanation": "NSDLĐ không có quyền giữ lương khi NLĐ nghỉ việc. NSDLĐ còn phải hoàn thành thủ tục xác nhận thời gian đóng BHXH, BHTN, trả lại giấy tờ bản chính đã giữ."
      },
      {
        "id": 110,
        "hot": true,
        "text": "HĐLĐ vô hiệu TOÀN BỘ khi:",
        "options": [
          "Một điều khoản về thời giờ làm việc vi phạm",
          "Toàn bộ nội dung vi phạm pháp luật; người giao kết sai thẩm quyền hoặc vi phạm nguyên tắc giao kết; công việc pháp luật cấm",
          "Có phụ lục hợp đồng",
          "NLĐ xin nghỉ việc"
        ],
        "correct": 1,
        "explanation": "Vô hiệu từng phần: phần vi phạm không ảnh hưởng các phần còn lại; hai bên sửa đổi theo thỏa ước lao động tập thể hoặc pháp luật. Vô hiệu toàn bộ do ký sai thẩm quyền thì hai bên ký lại."
      },
      {
        "id": 111,
        "hot": false,
        "text": "Thời giờ làm việc và nghỉ ngơi bình thường:",
        "options": [
          "8 giờ/ngày, 48 giờ/tuần; ban đêm từ 22 giờ đến 6 giờ; nghỉ giữa giờ ít nhất 30 phút (ban đêm 45 phút); chuyển ca nghỉ ít nhất 12 giờ; nghỉ hàng tuần ít nhất 24 giờ liên tục",
          "10 giờ/ngày, 60 giờ/tuần",
          "8 giờ/ngày, 40 giờ/tuần; ban đêm từ 20 giờ",
          "8 giờ/ngày, 48 giờ/tuần; nghỉ chuyển ca 8 giờ"
        ],
        "correct": 0,
        "explanation": "Nghỉ giữa giờ áp dụng khi làm việc từ 06 giờ trở lên trong một ngày."
      },
      {
        "id": 112,
        "hot": false,
        "text": "Nội quy lao động:",
        "options": [
          "Chỉ bắt buộc khi sử dụng trên 100 NLĐ",
          "Từ 10 NLĐ trở lên phải bằng văn bản và đăng ký tại cơ quan chuyên môn về lao động thuộc UBND cấp tỉnh; phải tham khảo tổ chức đại diện NLĐ và niêm yết nội dung chính",
          "Không cần đăng ký",
          "Dưới 10 NLĐ phải có nội quy bằng văn bản"
        ],
        "correct": 1,
        "explanation": "Dưới 10 NLĐ không bắt buộc nội quy bằng văn bản nhưng phải thỏa thuận nội dung kỷ luật, trách nhiệm vật chất trong HĐLĐ."
      },
      {
        "id": 113,
        "hot": false,
        "text": "Điều kiện và nguyên tắc xử lý kỷ luật lao động đúng:",
        "options": [
          "NSDLĐ không cần chứng minh lỗi; có thể áp dụng nhiều hình thức cho một hành vi",
          "NSDLĐ phải chứng minh lỗi; có tổ chức đại diện tham gia; NLĐ có mặt, được tự bào chữa; lập biên bản; một hành vi chỉ một hình thức; nhiều hành vi thì áp dụng hình thức cao nhất",
          "Không cần NLĐ có mặt",
          "Áp dụng được với người mất năng lực hành vi dân sự"
        ],
        "correct": 1,
        "explanation": "Thông báo các thành phần phải dự họp ít nhất 05 ngày làm việc trước khi họp (NĐ 145/2020); họp lập biên bản. Không xử lý người mất năng lực hành vi dân sự."
      },
      {
        "id": 114,
        "hot": true,
        "text": "Khi xử lý kỷ luật lao động, hành vi bị NGHIÊM CẤM là:",
        "options": [
          "Lập biên bản vi phạm",
          "Phạt tiền, cắt lương thay việc xử lý kỷ luật; xâm phạm sức khỏe, danh dự, nhân phẩm NLĐ",
          "Tham khảo ý kiến công đoàn",
          "Cho NLĐ tự bào chữa"
        ],
        "correct": 1,
        "explanation": "Cũng nghiêm cấm xử lý kỷ luật với hành vi không được quy định trong nội quy, HĐLĐ hoặc pháp luật."
      },
      {
        "id": 115,
        "hot": false,
        "text": "Xóa kỷ luật (Điều 126), nếu không tiếp tục vi phạm: khách trách, kéo dài thời hạn nâng lương, cách chức được xóa sau:",
        "options": [
          "01 tháng – 03 tháng – 06 tháng",
          "03 tháng – 06 tháng – 03 năm",
          "06 tháng – 01 năm – 02 năm",
          "03 tháng – 03 tháng – 03 tháng"
        ],
        "correct": 1,
        "explanation": "Khách trách: 03 tháng; kéo dài thời hạn nâng lương (không quá 06 tháng): 06 tháng; cách chức: 03 năm kể từ ngày bị xử lý."
      }
    ]
  }
];

const EXAMS = [
  {
    "id": "exam_1",
    "shortTitle": "Đề thi số 1",
    "title": "Đề luyện thi Pháp luật đại cương (40 câu – Tổng hợp 4 chương)",
    "durationMinutes": 50,
    "description": "Đề thi chuẩn cấu trúc 40 câu trắc nghiệm có giải thích chi tiết (bao phủ Nhà nước & PL, Luật Hình sự, Luật Dân sự & Thừa kế, Luật Lao động).",
    "questions": [
      {
        "id": 1001,
        "hot": false,
        "text": "Trong bộ máy Nhà nước Việt Nam, quyền lực nhà nước là thống nhất thể hiện ở khía cạnh nào?",
        "options": [
          "Quốc hội, Chính phủ, Tòa án có sự phân công, phối hợp, kiểm soát lẫn nhau.",
          "Không có cơ chế tam quyền phân lập nhưng có phân chia quyền lực tuyệt đối.",
          "Quốc hội là cơ quan duy nhất nắm mọi quyền lực nhà nước.",
          "Có sự phân quyền rõ rệt giữa cơ quan Lập pháp và Hành pháp."
        ],
        "correct": 0,
        "explanation": "Tại sao A đúng: Theo Khoản 3 Điều 2 Hiến pháp 2013, \"Quyền lực nhà nước là thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan nhà nước trong việc thực hiện các quyền lập pháp, hành pháp, tư pháp\" (tương ứng với Quốc hội, Chính phủ, Tòa án).\n Tại sao các câu kia sai:\n   B & D sai: Việt Nam không áp dụng cơ chế \"tam quyền phân lập\" hay phân chia quyền lực tuyệt đối/rõ rệt theo kiểu phương Tây, mà là thống nhất quyền lực.\n   C sai: Tuy Quốc hội là cơ quan quyền lực nhà nước cao nhất, nhưng Quốc hội không \"nắm mọi quyền lực\" (quyền hành pháp giao cho Chính phủ, quyền tư pháp giao cho Tòa án)."
      },
      {
        "id": 1002,
        "hot": false,
        "text": "Pháp lệnh là văn bản quy phạm pháp luật do chủ thể nào sau đây ban hành?",
        "options": [
          "Hội đồng Thẩm phán TAND Tối cao.",
          "Thủ tướng Chính phủ.",
          "Ủy ban Thường vụ Quốc hội.",
          "Quốc hội."
        ],
        "correct": 2,
        "explanation": "Tại sao C đúng: Theo Luật Ban hành văn bản quy phạm pháp luật, Pháp lệnh là văn bản do Ủy ban Thường vụ Quốc hội ban hành.\n Tại sao các câu kia sai:\n   A sai: Hội đồng Thẩm phán TAND Tối cao ban hành Nghị quyết.\n   B sai: Thủ tướng Chính phủ ban hành Quyết định.\n   D sai: Quốc hội ban hành Hiến pháp, Bộ luật, Luật, Nghị quyết — không ban hành Pháp lệnh."
      },
      {
        "id": 1003,
        "hot": false,
        "text": "Xét về tính hiệu lực của văn bản quy phạm pháp luật, văn bản nào sau đây có hiệu lực CAO HƠN Nghị định của Chính phủ?",
        "options": [
          "Quyết định của Thủ tướng Chính phủ.",
          "Thông tư của Bộ trưởng.",
          "Nghị quyết của Hội đồng Nhân dân cấp tỉnh.",
          "Luật, Bộ luật do Quốc hội ban hành."
        ],
        "correct": 3,
        "explanation": "Tại sao D đúng: Thứ tự hiệu lực pháp lý từ cao xuống thấp: Hiến pháp → Bộ luật, Luật, Nghị quyết của Quốc hội → Pháp lệnh, Nghị quyết của UBTVQH → Lệnh, Quyết định của Chủ tịch nước → Nghị định của Chính phủ. Do đó, Luật, Bộ luật của Quốc hội có hiệu lực cao hơn Nghị định của Chính phủ.\n Tại sao các câu kia sai: A (Quyết định của Thủ tướng), B (Thông tư của Bộ trưởng), C (Nghị quyết của HĐND cấp tỉnh) đều nằm bên dưới Nghị định của Chính phủ nên có hiệu lực thấp hơn."
      },
      {
        "id": 1004,
        "hot": false,
        "text": "Theo khoản 1 Điều 5 Luật Xử lý vi phạm hành chính: \"Người từ đủ 14 tuổi đến dưới 16 tuổi bị xử phạt vi phạm hành chính về vi phạm hành chính do cố ý; người từ đủ 16 tuổi trở lên bị xử phạt vi phạm hành chính về mọi vi phạm hành chính\". Quy phạm pháp luật trên bị khuyết bộ phận nào?",
        "options": [
          "Khuyết bộ phận Giả định.",
          "Khuyết bộ phận Quy định.",
          "Khuyết bộ phận Chế tài.",
          "Đầy đủ cả ba bộ phận."
        ],
        "correct": 2,
        "explanation": "Giả định: \"Người từ đủ 14 tuổi đến dưới 16 tuổi... về vi phạm hành chính do cố ý; người từ đủ 16 tuổi trở lên... về mọi vi phạm hành chính\".\n Quy định: \"bị xử phạt vi phạm hành chính\".\n Chế tài: Không nêu rõ biện pháp xử phạt cụ thể (ví dụ: cảnh cáo hay phạt tiền bao nhiêu) → Khuyết bộ phận Chế tài."
      },
      {
        "id": 1005,
        "hot": false,
        "text": "Theo chủ nghĩa Mác - Lênin, quyền lực công cộng đặc biệt là loại quyền lực:",
        "options": [
          "Thuộc về mọi tầng lớp nhân dân trong xã hội.",
          "Được thiết lập tách rời khỏi xã hội và áp đặt đối với toàn bộ xã hội.",
          "Chỉ áp dụng cho các cơ quan tư pháp.",
          "Không mang tính cưỡng chế."
        ],
        "correct": 1,
        "explanation": "Tại sao B đúng: Theo quan điểm của chủ nghĩa Mác - Lênin, quyền lực công cộng đặc biệt (gắn liền với bộ máy cưỡng chế như quân đội, cảnh sát, nhà tù...) không còn hòa nhập với dân cư như trong xã hội cộng sản nguyên thủy, mà được thiết lập tách rời khỏi xã hội và mang tính áp đặt đối với toàn bộ xã hội.\n Tại sao các câu kia sai:\n   A sai: Không thuộc về mọi tầng lớp mà thuộc về giai cấp thống trị nắm bộ máy nhà nước.\n   C sai: Áp dụng cho toàn bộ các cơ quan nhà nước (lập pháp, hành pháp, tư pháp).\n   D sai: Bản chất của quyền lực nhà nước là có tính cưỡng chế."
      },
      {
        "id": 1006,
        "hot": false,
        "text": "Trong tổ chức bộ máy Nhà nước Việt Nam, cơ quan Lập hiến là:",
        "options": [
          "Tòa án Nhân dân Tối cao.",
          "Chính phủ.",
          "Quốc hội.",
          "Ủy ban Thường vụ Quốc hội."
        ],
        "correct": 2,
        "explanation": "Tại sao C đúng: Theo Điều 69 Hiến pháp 2013, Quốc hội là cơ quan thực hiện quyền lập hiến (làm, sửa đổi Hiến pháp), quyền lập pháp (làm, sửa đổi luật).\n Tại sao các câu kia sai:\n   A (TAND Tối cao): Thực hiện quyền tư pháp (xét xử).\n   B (Chính phủ): Thực hiện quyền hành pháp (quản lý, điều hành).\n   D (UBTVQH): Là cơ quan thường trực của Quốc hội, chỉ ban hành Pháp lệnh, Nghị quyết, không có quyền lập hiến."
      },
      {
        "id": 1007,
        "hot": false,
        "text": "Tập quán pháp là hình thức pháp luật được hình thành bằng con đường nào?",
        "options": [
          "Do nhân dân tự nguyện giao kết.",
          "Do Tòa án tạo ra qua các bản án.",
          "Được Nhà nước thừa nhận, nâng lên thành quy tắc xử sự chung.",
          "Cả A và C đều đúng."
        ],
        "correct": 2,
        "explanation": "Tại sao C đúng: Tập quán pháp là hình thức Nhà nước thừa nhận một số tập quán đã lưu truyền lâu đời trong xã hội và nâng lên thành quy tắc xử sự chung, được Nhà nước đảm bảo thực hiện.\n Tại sao các câu kia sai:\n   A sai: Nhân dân tự nguyện giao kết là hợp đồng/thỏa thuận dân sự.\n   B sai: \"Do Tòa án tạo ra qua các bản án\" là Án lệ (tiền lệ pháp).\n   D sai: Vì A không đúng."
      },
      {
        "id": 1008,
        "hot": false,
        "text": "Quy định tại Khoản 4 Điều 156 BLHS: \"Người phạm tội có thể bị phạt tiền từ 10.000.000 đồng đến 50.000.000 đồng, cấm đảm nhiệm chức vụ, cấm hành nghề hoặc làm công việc nhất định từ 01 năm đến 05 năm\". Loại tội phạm của quy phạm pháp luật trên là gì?",
        "options": [
          "Tội phạm ít nghiêm trọng.",
          "Tội phạm nghiêm trọng.",
          "Tội phạm rất nghiêm trọng.",
          "Không phân loại tội phạm."
        ],
        "correct": 3,
        "explanation": "Tại sao D đúng: Khoản 4 Điều 156 BLHS là hình phạt bổ sung (phạt tiền, cấm đảm nhiệm chức vụ, cấm hành nghề...), KHÔNG phải hình phạt chính. Theo Điều 9 Bộ luật Hình sự 2015 (sửa đổi 2017), việc phân loại tội phạm chỉ căn cứ vào mức cao nhất của khung hình phạt chính (phạt tù, tù chung thân, tử hình). Do đó, quy phạm trên không dùng để phân loại tội phạm."
      },
      {
        "id": 1009,
        "hot": false,
        "text": "Ông C thường xuyên bị mất trộm trái cây nên sử dụng bẫy điện để bắt trộm. Khu vườn được rào chắn cẩn thận, có biển cảnh báo \"cẩn thận có bẫy điện\", đồng thời ông luôn giám sát khu vườn. Tối 20/02, anh X (trộm) vào vườn và bị điện giật tử vong. Ông C có lỗi gì?",
        "options": [
          "Cố ý trực tiếp.",
          "Cố ý gián tiếp.",
          "Vô ý vì quá tự tin.",
          "Vô ý do cẩu thả."
        ],
        "correct": 2,
        "explanation": "Tại sao C đúng: Các chi tiết \"rào chắn cẩn thận, có biển cảnh báo, luôn giám sát\" chứng tỏ ông C thấy trước được hậu quả chết người có thể xảy ra nhưng tin tưởng rằng hậu quả đó sẽ không xảy ra nhờ các biện pháp phòng ngừa của mình → Lỗi Vô ý vì quá tự tin (khoản 1 Điều 11 BLHS).\n Tại sao các câu kia sai:\n   A & B sai: Nếu cố tình giăng điện để giết trộm hoặc mặc kệ không rào chắn, không biển cảnh báo thì mới là lỗi cố ý.\n   D sai: Vô ý do cẩu thả là không thấy trước hậu quả, trong khi ông C rõ ràng biết điện giật chết người nên mới cắm biển cảnh báo."
      },
      {
        "id": 1010,
        "hot": false,
        "text": "Năm 2020, ông Q bị Tòa tuyên phạt 20 năm tù về tội giết người. Đang chấp hành hình phạt tù được 5 năm (đến 2025), ông Q bị đưa ra xét xử về tội mua bán ma túy (tội này ông thực hiện vào năm 2019). Về tội ma túy, Tòa tuyên phạt 12 năm tù. Tổng hợp hình phạt ông Q phải chấp hành sau phiên tòa này là bao nhiêu?",
        "options": [
          "32 năm tù.",
          "30 năm tù.",
          "27 năm tù.",
          "25 năm tù."
        ],
        "correct": 3,
        "explanation": "Đây là tổng hợp hình phạt của nhiều bản án đối với tội xảy ra trước khi có bản án đầu tiên (khoản 1 Điều 56 và điểm a khoản 1 Điều 55 BLHS 2015):\n  1. Cộng hình phạt 2 tội: 20 + 12 = 32 năm tù.\n  2. Mức trần tối đa cho tù có thời hạn là 30 năm.\n  3. Trừ đi 5 năm đã chấp hành: 30 - 5 = 25 năm tù.\n Tại sao các câu kia sai: A (32 năm) quên giới hạn trần và quên trừ; B (30 năm) quên trừ 5 năm; C (27 năm) quên giới hạn trần 30 năm (32 - 5)."
      },
      {
        "id": 1011,
        "hot": false,
        "text": "Ông A bị Tòa án tuyên phạt 02 năm 06 tháng tù nhưng cho hưởng Án treo, thời gian thử thách 05 năm. Chấp hành được 04 năm thử thách, A bị đưa ra xét xử vì phạm một tội mới và bị tuyên 02 năm Cải tạo không giam giữ. Tổng hợp hình phạt mà ông A phải chấp hành là:",
        "options": [
          "2 năm 6 tháng án treo.",
          "4 năm 6 tháng tù giam.",
          "3 năm 2 tháng tù giam.",
          "2 năm 8 tháng tù giam."
        ],
        "correct": 2,
        "explanation": "Theo khoản 5 Điều 65 và Điều 55 BLHS 2015: Phạm tội mới trong thời gian thử thách án treo thì phải chấp hành hình phạt tù của bản án trước (2 năm 6 tháng) và cộng với hình phạt mới sau khi quy đổi (3 ngày cải tạo không giam giữ = 1 ngày tù).\n   2 năm (24 tháng) CTKGG = 24/3 = 8 tháng tù.\n   Tổng hợp: 2 năm  6 tháng + 8 tháng = 3 năm  2 tháng tù giam.\n Tại sao các câu kia sai: A sai vì không được hưởng án treo nữa; B sai vì cộng trực tiếp không quy đổi 3:1; D sai vì quy đổi nhầm."
      },
      {
        "id": 1012,
        "hot": false,
        "text": "Người thực hiện hành vi nguy hiểm cho xã hội trong khi đang mắc bệnh tâm thần (mất khả năng nhận thức) thì:",
        "options": [
          "Được miễn truy cứu trách nhiệm hình sự.",
          "Không phải chịu trách nhiệm hình sự.",
          "Vẫn phải chịu trách nhiệm hình sự nhưng được giảm án.",
          "Bị phạt cải tạo không giam giữ."
        ],
        "correct": 1,
        "explanation": "Tại sao B đúng: Theo Điều 21 BLHS 2015, người thực hiện hành vi nguy hiểm trong khi đang mắc bệnh tâm thần làm mất khả năng nhận thức hoặc điều khiển hành vi thì không phải chịu trách nhiệm hình sự (chỉ áp dụng biện pháp tư pháp bắt buộc chữa bệnh).\n Tại sao các câu kia sai:\n   A sai: \"Không phải chịu TNHS\" (không có năng lực TNHS) khác với \"Được miễn TNHS\" (có tội nhưng được khoan hồng).\n   C sai: Giảm án chỉ áp dụng khi bị hạn chế khả năng nhận thức.\n   D sai: Không phải chịu TNHS nên không bị áp dụng hình phạt."
      },
      {
        "id": 1013,
        "hot": false,
        "text": "Biện pháp nào sau đây là Biện pháp tư pháp áp dụng đối với cá nhân, pháp nhân thương mại phạm tội?",
        "options": [
          "Cảnh cáo, phạt tiền.",
          "Tịch thu tài sản.",
          "Tịch thu tang vật, phương tiện phạm tội.",
          "Tước một số quyền công dân."
        ],
        "correct": 2,
        "explanation": "Tại sao C đúng: Theo Điều 46 BLHS 2015, tịch thu vật, tiền trực tiếp liên quan đến tội phạm (tang vật, phương tiện phạm tội) là Biện pháp tư pháp áp dụng cho cả cá nhân và pháp nhân thương mại.\n Tại sao các câu kia sai: A là Hình phạt chính; B (tịch thu tài sản) là Hình phạt bổ sung; D là Hình phạt bổ sung chỉ áp dụng cho cá nhân."
      },
      {
        "id": 1014,
        "hot": false,
        "text": "Tổ chức nào sau đây CÓ tư cách pháp nhân theo Bộ luật Dân sự năm 2015?",
        "options": [
          "Hộ kinh doanh cá thể.",
          "Doanh nghiệp tư nhân.",
          "Văn phòng đại diện của doanh nghiệp.",
          "Công ty hợp danh."
        ],
        "correct": 3,
        "explanation": "Tại sao D đúng: Theo Luật Doanh nghiệp, Công ty hợp danh (cùng Công ty TNHH và Công ty cổ phần) CÓ tư cách pháp nhân.\n Tại sao các câu kia sai: A (Hộ kinh doanh cá thể), B (Doanh nghiệp tư nhân) đều không có tư cách pháp nhân; C (Văn phòng đại diện) chỉ là đơn vị phụ thuộc của doanh nghiệp."
      },
      {
        "id": 1015,
        "hot": false,
        "text": "Theo Bộ luật Dân sự năm 2015, tài sản bị chiếm hữu mà người chiếm hữu KHÔNG CÓ căn cứ pháp luật và KHÔNG NGAY TÌNH thì chủ sở hữu:",
        "options": [
          "Có quyền đòi lại tài sản trong mọi trường hợp.",
          "Chỉ được đòi lại nếu hợp đồng không có đền bù.",
          "Không được đòi lại tài sản.",
          "Chỉ được bồi thường thiệt hại."
        ],
        "correct": 0,
        "explanation": "Tại sao A đúng: Theo Điều 166 và 167 BLDS 2015, người chiếm hữu không ngay tình (kẻ trộm, lừa đảo hoặc người biết rõ tài sản gian mà vẫn mua) không được pháp luật bảo vệ → Chủ sở hữu có quyền đòi lại tài sản trong mọi trường hợp.\n Tại sao các câu kia sai: Các đáp án B, C, D chỉ liên quan đến trường hợp người chiếm hữu là người ngay tình."
      },
      {
        "id": 1016,
        "hot": false,
        "text": "Anh A giao xe gắn máy và két sắt có nữ trang cho B quản lý. B lừa C (bảo xe cũ không giấy tờ) bán xe máy cho C giá 5 triệu. B cạy két sắt lấy nữ trang bán cho tiệm vàng N. Khi A về, A có quyền đòi lại tài sản trực tiếp từ những ai?",
        "options": [
          "Đòi xe máy từ C, đòi nữ trang từ N.",
          "Đòi xe máy từ C, yêu cầu B đền nữ trang.",
          "Yêu cầu B đền xe máy, đòi nữ trang từ N.",
          "Yêu cầu B đền toàn bộ, không được đòi từ ai."
        ],
        "correct": 0,
        "explanation": "Xe gắn máy: Là động sản phải đăng ký quyền sở hữu. Theo Điều 168 BLDS 2015, chủ sở hữu có quyền đòi lại từ người thứ ba ngay tình → Đòi xe máy từ C.\n Nữ trang: Là động sản không phải đăng ký, nhưng bị B cạy két lấy trộm (ngoài ý chí của A). Theo Điều 167 BLDS 2015, chủ sở hữu vẫn có quyền đòi lại từ người thứ ba ngay tình có đền bù → Đòi nữ trang từ N."
      },
      {
        "id": 1017,
        "hot": false,
        "text": "Vợ chồng Nam và Hiền có 2 người con là Khánh và Huy. Khánh có vợ là Mi và 2 con là Xuân, Yến. Huy có vợ là Uyên, con là Oanh. Tài sản chung Nam & Hiền là 600 triệu. Nam lập di chúc: Hiền 90tr, Khánh 60tr, Huy 60tr. Tháng 1/2020, Huy và Nam bị tai nạn tử vong CÙNG LÚC. Tháng 3/2022, Khánh qua đời. Tài sản chung Khánh & Mi là 200 triệu. Yến (con Khánh) hưởng bao nhiêu từ di sản của Khánh?",
        "options": [
          "52,5 triệu đồng.",
          "93,3 triệu đồng.",
          "80 triệu đồng.",
          "70 triệu đồng."
        ],
        "correct": 0,
        "explanation": "1. Chia di sản ông Nam (600 / 2 = 300 triệu):\n    Di chúc cho Hiền 90tr, Khánh 60tr (có hiệu lực).\n    Di chúc cho Huy 60tr vô hiệu (vì Huy chết cùng lúc với Nam).\n    Phần di sản chia theo pháp luật: 300 - 90 - 60 = 150 triệu (gồm 90tr chưa định đoạt + 60tr của Huy bị vô hiệu).\n    Chia đều cho 3 suất (Hiền, Khánh, và Oanh hưởng thế vị của Huy): mỗi suất 150 / 3 = 50 triệu.\n    Tổng Khánh nhận từ Nam: 60 + 50 = 110 triệu.\n2. Chia di sản của Khánh:\n    Tổng di sản của Khánh: 200/2 (tài sản chung với Mi) + 110 (từ Nam) = 210 triệu.\n    Hàng thừa kế thứ nhất của Khánh gồm 4 người (mẹ Hiền, vợ Mi, 2 con Xuân, Yến).\n    Phần Yến hưởng: 210 / 4 = 52,5 triệu đồng."
      },
      {
        "id": 1018,
        "hot": false,
        "text": "Việc từ chối nhận di sản thừa kế theo Bộ luật Dân sự 2015 phải được thực hiện bằng văn bản vào thời điểm nào?",
        "options": [
          "Ngay tại thời điểm mở thừa kế.",
          "Bất cứ lúc nào.",
          "Sau 6 tháng kể từ thời điểm mở thừa kế.",
          "Trước thời điểm phân chia di sản thừa kế."
        ],
        "correct": 3,
        "explanation": "Tại sao D đúng: Theo khoản 3 Điều 620 BLDS 2015, việc từ chối nhận di sản phải được thể hiện trước thời điểm phân chia di sản.\n Tại sao các câu kia sai: A, B không chính xác về mặt thời hạn; C là quy định cũ của BLDS 2005 (đã bị bãi bỏ)."
      },
      {
        "id": 1019,
        "hot": false,
        "text": "Ông A và bà B có 3 con là C, D, E. C kết hôn với H, có con là X. Năm 2019, C chết. Năm 2020, ông A lập di chúc để lại toàn bộ 900 triệu di sản của mình cho D và E. Năm 2023, A và D cùng tai nạn giao thông (A chết, D bị thương). E được nhận bao nhiêu tiền từ A? (Biết vợ A là bà B vẫn sống).",
        "options": [
          "300 triệu.",
          "286,875 triệu.",
          "450 triệu.",
          "375 triệu."
        ],
        "correct": 3,
        "explanation": "1. Theo di chúc, D và E mỗi người được hưởng: 900 / 2 = 450 triệu.\n2. Bà B (vợ) không có tên trong di chúc → hưởng theo Điều 644: 2/3 của một suất thừa kế theo pháp luật.\n    Hàng thừa kế thứ nhất gồm 4 suất (B, C/X thế vị, D, E) → 1 suất = 900 / 4 = 225 triệu.\n    Phần bà B hưởng: 2/3 × 225 = 150 triệu.\n3. Trích đều 150 triệu từ D và E (mỗi người trích 75 triệu) → E thực nhận: 450 - 75 = 375 triệu."
      },
      {
        "id": 1020,
        "hot": false,
        "text": "Ông Xuân có 450 triệu. Lập di chúc cho con là Minh 360 triệu, Tuấn 90 triệu. Sau khi Xuân chết, con út là Việt (không có tên trong di chúc) tức giận đã tiêu hủy bản di chúc đó. Tuấn sẽ nhận được bao nhiêu di sản?",
        "options": [
          "150 triệu.",
          "90 triệu.",
          "15 triệu.",
          "52,5 triệu."
        ],
        "correct": 1,
        "explanation": "Hành vi tiêu hủy di chúc của Việt vi phạm điểm d khoản 1 Điều 621 BLDS 2015 → Việt bị truất quyền hưởng di sản.\n Nội dung di chúc vẫn chứng minh được ý chí của ông Xuân (Minh 360tr, Tuấn 90tr) nên vẫn chia theo di chúc. Việt không nêu là chưa thành niên hay mất khả năng lao động nên không hưởng Điều 644.\n Do đó, Tuấn nhận đúng 90 triệu."
      },
      {
        "id": 1021,
        "hot": false,
        "text": "Thời điểm mở thừa kế là:",
        "options": [
          "Thời điểm phân chia di sản.",
          "Thời điểm người có tài sản chết (hoặc bị Tòa tuyên bố chết).",
          "Thời điểm khai nhận di sản.",
          "Thời điểm đọc di chúc."
        ],
        "correct": 1,
        "explanation": "Theo khoản 1 Điều 611 BLDS 2015, thời điểm mở thừa kế là thời điểm người có tài sản chết (hoặc ngày chết theo quyết định của Tòa án). Các mốc thời gian A, C, D đều diễn ra sau đó."
      },
      {
        "id": 1022,
        "hot": false,
        "text": "Ông Vỹ kết hôn với bà Vi, có con là Cao. Tiến là con nuôi của Vỹ. Khi Vỹ chết không di chúc, ai KHÔNG thuộc hàng thừa kế thứ nhất của Vỹ?",
        "options": [
          "Bà Vi.",
          "Cao.",
          "Tiến.",
          "Cha đẻ của Tiến."
        ],
        "correct": 3,
        "explanation": "Theo điểm a khoản 1 Điều 651 BLDS 2015, hàng thừa kế thứ nhất gồm: vợ (bà Vi), con đẻ (Cao), con nuôi (Tiến). Cha đẻ của Tiến không có quan hệ hôn nhân, huyết thống hay nuôi dưỡng với ông Vỹ nên không thuộc hàng thừa kế thứ nhất."
      },
      {
        "id": 1023,
        "hot": false,
        "text": "Di chúc sẽ bị tuyên bố vô hiệu nếu:",
        "options": [
          "Không định đoạt toàn bộ tài sản.",
          "Đặt ra các điều kiện để hưởng di sản.",
          "Chủ thể không tự nguyện, minh mẫn khi lập di chúc.",
          "Không có tên vợ, chồng."
        ],
        "correct": 2,
        "explanation": "Tại sao C đúng: Theo điểm a khoản 1 Điều 630 BLDS 2015, người lập di chúc phải minh mẫn, sáng suốt, không bị lừa dối, đe dọa, cưỡng ép.\n Tại sao các câu kia sai: A vẫn có hiệu lực phần đã định đoạt; B chỉ vô hiệu nếu điều kiện trái pháp luật/đạo đức; D vẫn có hiệu lực (vợ/chồng được bảo vệ theo Điều 644)."
      },
      {
        "id": 1024,
        "hot": false,
        "text": "Quyền nào sau đây KHÔNG PHẢI là quan hệ nhân thân?",
        "options": [
          "Quyền thay đổi họ tên.",
          "Quyền chuyển đổi giới tính.",
          "Quyền yêu cầu bồi thường thiệt hại về tài sản.",
          "Quyền kết hôn."
        ],
        "correct": 2,
        "explanation": "Quan hệ nhân thân gắn liền với nhân thân cá nhân, không tính được bằng tiền (A, B, D). Quyền yêu cầu bồi thường thiệt hại về tài sản (C) là quan hệ tài sản."
      },
      {
        "id": 1025,
        "hot": false,
        "text": "Chị Phương làm Giám đốc Công ty A theo hợp đồng không xác định thời hạn. Công ty ra quyết định đơn phương chấm dứt hợp đồng lao động với chị P với lý do \"không đáp ứng nhu cầu công việc\" nhưng KHÔNG có Quy chế đánh giá hợp lệ. Do công ty chấm dứt HĐLĐ trái pháp luật, một trong những nghĩa vụ bồi thường ít nhất là:",
        "options": [
          "2 tháng tiền lương.",
          "30 ngày lương.",
          "60 ngày lương.",
          "Nhận lại làm việc và bồi thường 1 tháng lương."
        ],
        "correct": 0,
        "explanation": "Theo Điều 41 Bộ luật Lao động 2019, khi đơn phương chấm dứt HĐLĐ trái pháp luật, người sử dụng lao động phải bồi thường thêm một khoản tiền ít nhất bằng 02 tháng tiền lương theo HĐLĐ."
      },
      {
        "id": 1026,
        "hot": false,
        "text": "Theo Bộ luật Lao động 2019, người lao động làm việc theo Hợp đồng không xác định thời hạn có quyền đơn phương chấm dứt hợp đồng lao động:",
        "options": [
          "Cần phải có lý do chính đáng và báo trước 45 ngày.",
          "Không cần lý do chính đáng nhưng phải báo trước ít nhất 45 ngày.",
          "Phải báo trước ít nhất 30 ngày.",
          "Không cần báo trước."
        ],
        "correct": 1,
        "explanation": "Theo điểm a khoản 1 Điều 35 BLLĐ 2019, người lao động làm HĐLĐ không xác định thời hạn được quyền nghỉ việc không cần lý do, chỉ cần báo trước ít nhất 45 ngày.\n A sai (không cần lý do); C sai (30 ngày là HĐ từ 12-36 tháng); D sai (chỉ áp dụng cho trường hợp đặc biệt tại khoản 2 Điều 35)."
      },
      {
        "id": 1027,
        "hot": false,
        "text": "Theo Bộ luật Lao động 2019, không áp dụng thử việc đối với người lao động giao kết hợp đồng lao động có thời hạn:",
        "options": [
          "Dưới 01 tháng.",
          "Dưới 03 tháng.",
          "Dưới 06 tháng.",
          "Dưới 12 tháng."
        ],
        "correct": 0,
        "explanation": "Theo khoản 3 Điều 24 BLLĐ 2019: \"Không áp dụng thử việc đối với người lao động giao kết hợp đồng lao động có thời hạn dưới 01 tháng.\""
      },
      {
        "id": 1028,
        "hot": false,
        "text": "Hết thời gian học nghề, tập nghề để làm việc cho người sử dụng lao động, nếu đủ điều kiện thì hai bên phải ký kết:",
        "options": [
          "Hợp đồng đào tạo nghề mới.",
          "Hợp đồng thử việc.",
          "Hợp đồng lao động.",
          "Hợp đồng dịch vụ."
        ],
        "correct": 2,
        "explanation": "Theo khoản 3 Điều 61 BLLĐ 2019, hết thời hạn học nghề, tập nghề, khi đủ điều kiện hai bên phải ký kết hợp đồng lao động."
      },
      {
        "id": 1029,
        "hot": false,
        "text": "Trong thời gian thử việc, các bên có quyền:",
        "options": [
          "Hủy bỏ hợp đồng thử việc cần lý do, nhưng không cần báo trước.",
          "Hủy bỏ hợp đồng thử việc không cần lý do, không cần báo trước và không phải bồi thường.",
          "Chỉ được hủy bỏ nếu báo trước 3 ngày.",
          "Phải bồi thường nửa tháng lương nếu hủy bỏ."
        ],
        "correct": 1,
        "explanation": "Theo khoản 2 Điều 27 BLLĐ 2019, trong thời gian thử việc, mỗi bên có quyền hủy bỏ hợp đồng thử việc hoặc HĐLĐ đã giao kết mà không cần báo trước và không phải bồi thường (cũng không cần lý do)."
      },
      {
        "id": 1030,
        "hot": false,
        "text": "Theo Bộ luật Lao động 2019, kết thúc thời gian thử việc, người sử dụng lao động phải:",
        "options": [
          "Ký ngay hợp đồng lao động không xác định thời hạn.",
          "Thông báo kết quả thử việc cho người lao động.",
          "Gia hạn hợp đồng thử việc nếu chưa đạt yêu cầu.",
          "Cả A và B đều đúng."
        ],
        "correct": 1,
        "explanation": "Theo khoản 1 Điều 27 BLLĐ 2019, khi kết thúc thời gian thử việc, người sử dụng lao động phải thông báo kết quả thử việc cho người lao động. A sai vì không bắt buộc ký HĐ không xác định thời hạn; C sai vì không được gia hạn thử việc."
      },
      {
        "id": 1031,
        "hot": false,
        "text": "Theo nguyên tắc tổ chức hoạt động của bộ máy Nhà nước Việt Nam, Đảng Cộng sản Việt Nam lãnh đạo Nhà nước bằng phương pháp nào sau đây?",
        "options": [
          "Cưỡng chế và ra lệnh trực tiếp đối với công dân.",
          "Ban hành các văn bản quy phạm pháp luật để quản lý xã hội.",
          "Bằng công tác kiểm tra, giám sát, bằng phương pháp dân chủ, giáo dục, thuyết phục.",
          "Trực tiếp bổ nhiệm toàn bộ các chức danh trong hệ thống cơ quan hành pháp."
        ],
        "correct": 2,
        "explanation": "Đảng lãnh đạo bằng đường lối, chủ trương, công tác kiểm tra, giám sát, phương pháp dân chủ, giáo dục, thuyết phục. Các hành vi cưỡng chế (A), ban hành văn bản QPPL (B) hay trực tiếp bổ nhiệm nhà nước (D) là chức năng của bộ máy Nhà nước."
      },
      {
        "id": 1032,
        "hot": false,
        "text": "Theo Khoản 1 Điều 56 Luật Xử lý vi phạm hành chính năm 2012: \"Xử phạt vi phạm hành chính không lập biên bản được áp dụng trong trường hợp xử phạt cảnh cáo hoặc phạt tiền đến 250.000 đồng đối với cá nhân, 500.000 đồng đối với tổ chức và người có thẩm quyền xử phạt phải ra quyết định xử phạt vi phạm hành chính tại chỗ\". Quy phạm pháp luật trên ẩn (khuyết) bộ phận nào?",
        "options": [
          "Chỉ ẩn bộ phận quy định.",
          "Chỉ ẩn bộ phận giả định.",
          "Chỉ ẩn bộ phận chế tài.",
          "Không ẩn bộ phận nào."
        ],
        "correct": 2,
        "explanation": "Giả định: \"Xử phạt vi phạm hành chính không lập biên bản... phạt tiền đến 250.000 đồng đối với cá nhân, 500.000 đồng đối với tổ chức\".\n Quy định: \"người có thẩm quyền xử phạt phải ra quyết định xử phạt vi phạm hành chính tại chỗ\".\n Chế tài: Không nêu biện pháp xử lý hậu quả nếu không tuân thủ → Chỉ ẩn bộ phận chế tài."
      },
      {
        "id": 1033,
        "hot": false,
        "text": "Phan Văn T phạm 2 tội: Tội thứ 1 bị Tòa án phạt 13 năm tù giam. Tội thứ 2 bị phạt 18 năm tù giam. Biết trước khi xét xử, T đã bị tạm giam 6 tháng. Tòa án sẽ tổng hợp hình phạt mà T phải chấp hành trong thời gian bao lâu?",
        "options": [
          "31 năm tù giam.",
          "30 năm tù giam.",
          "29 năm 06 tháng tù giam.",
          "30 năm 06 tháng tù giam."
        ],
        "correct": 2,
        "explanation": "1. Tổng hợp 2 tội: 13 + 18 = 31 năm tù.\n2. Giới hạn trần tù có thời hạn tối đa là 30 năm.\n3. Trừ 6 tháng tạm giam: 30 năm - 6 tháng = 29 năm  06 tháng tù giam."
      },
      {
        "id": 1034,
        "hot": false,
        "text": "Theo pháp luật hình sự Việt Nam hiện hành, nhận định nào sau đây ĐÚNG về hình phạt bổ sung?",
        "options": [
          "Được áp dụng khi điều luật có quy định.",
          "Được áp dụng độc lập với hình phạt chính.",
          "Được thi hành ngay khi bản án hình sự có hiệu lực.",
          "Không được áp dụng một cách độc lập."
        ],
        "correct": 3,
        "explanation": "Theo khoản 3 Điều 32 BLHS 2015, hình phạt bổ sung không được áp dụng một cách độc lập, mà chỉ tuyên kèm theo hình phạt chính."
      },
      {
        "id": 1035,
        "hot": false,
        "text": "Ông Lâm có một người con là ông Vũ. Năm 2001, ông Vũ kết hôn với bà Nhi, họ có hai người con là Tâm và Dinh (đều đã thành niên). Năm 2019 bà Nhi qua đời. Biết rằng di sản của ông Vũ là 360 triệu đồng. Ông Vũ có lập di chúc cho con là Tâm 288 triệu đồng và Dinh 72 triệu đồng. Tháng 2/2021 ông Vũ bị tai nạn qua đời thì phần di sản Dinh được chia là bao nhiêu?",
        "options": [
          "16 triệu đồng.",
          "224 triệu đồng.",
          "56 triệu đồng.",
          "48 triệu đồng."
        ],
        "correct": 2,
        "explanation": "1. Ông Lâm (cha ruột ông Vũ) còn sống nhưng không có tên trong di chúc → hưởng Điều 644: 2/3 × 360/3 = 80 triệu.\n2. Di sản còn lại cho Tâm và Dinh: 360 - 80 = 280 triệu.\n3. Phần Dinh thực nhận theo tỷ lệ di chúc: 72/360 × 280 = 56 triệu đồng."
      },
      {
        "id": 1036,
        "hot": false,
        "text": "Theo quy định của Bộ luật Dân sự 2015, người thừa kế là cá nhân phải đáp ứng điều kiện nào sau đây?",
        "options": [
          "Phải là người còn sống vào thời điểm mở thừa kế.",
          "Hoặc sinh ra và còn sống sau thời điểm mở thừa kế nhưng đã thành thai trước khi người để lại di sản chết.",
          "Phải từ đủ 18 tuổi trở lên.",
          "Cả A và B đều đúng."
        ],
        "correct": 3,
        "explanation": "Đúng theo quy định tại Điều 613 Bộ luật Dân sự 2015. Pháp luật không giới hạn người thừa kế phải từ đủ 18 tuổi trở lên (C sai)."
      },
      {
        "id": 1037,
        "hot": false,
        "text": "A và B là vợ chồng hợp pháp. Ngày 1/2/2013, người chồng (A) bị tai nạn qua đời. Trước đó, người vợ (B) đã quyết định trữ tinh trùng của chồng. 3 năm sau (năm 2016), B thụ tinh trong ống nghiệm và sinh ra bé C. Nếu có tranh chấp, bé C có được hưởng thừa kế di sản của ông A không?",
        "options": [
          "C là con chung nên C được hưởng.",
          "Không được, vì C sinh ra khi người chồng đã chết và chưa thành thai trước khi ông A qua đời.",
          "Được hưởng nếu có sự đồng ý của ông bà nội bé C.",
          "Được hưởng thừa kế thế vị."
        ],
        "correct": 1,
        "explanation": "Theo Điều 613 BLDS 2015, điều kiện hưởng thừa kế là phải còn sống hoặc đã thành thai trước khi người để lại di sản chết. Bé C được thụ tinh năm 2016 (sau khi ông A mất năm 2013) nên chưa thành thai trước thời điểm mở thừa kế → Không đủ điều kiện hưởng thừa kế."
      },
      {
        "id": 1038,
        "hot": false,
        "text": "Theo Bộ luật Lao động 2019, người lao động có quyền đơn phương chấm dứt hợp đồng lao động MÀ KHÔNG CẦN BÁO TRƯỚC trong trường hợp nào sau đây?",
        "options": [
          "Người lao động thường xuyên không hoàn thành công việc theo hợp đồng.",
          "Bị người sử dụng lao động ngược đãi, đánh đập hoặc có lời nói, hành vi nhục mạ.",
          "Do thiên tai, hỏa hoạn, dịch bệnh nguy hiểm.",
          "Người lao động đủ tuổi nghỉ hưu."
        ],
        "correct": 1,
        "explanation": "Tại sao B đúng: Theo điểm c khoản 2 Điều 35 BLLĐ 2019.\n Tại sao các câu kia sai: A & C là quyền đơn phương chấm dứt của người sử dụng lao động (Điều 36); D thiếu vế \"trừ trường hợp các bên có thỏa thuận khác\"."
      },
      {
        "id": 1039,
        "hot": false,
        "text": "Theo Bộ luật Lao động năm 2019, nguyên tắc xử lý kỷ luật lao động nào sau đây là KHÔNG ĐÚNG?",
        "options": [
          "Người sử dụng lao động phải chứng minh được lỗi của người lao động.",
          "Được áp dụng nhiều hình thức xử lý kỷ luật lao động đối với một hành vi vi phạm kỷ luật lao động.",
          "Phải có sự tham gia của tổ chức đại diện người lao động tại cơ sở.",
          "Người lao động phải có mặt và có quyền tự bào chữa."
        ],
        "correct": 1,
        "explanation": "Theo khoản 2 Điều 122 BLLĐ 2019: \"Không được áp dụng nhiều hình thức xử lý kỷ luật lao động đối với một hành vi vi phạm kỷ luật lao động.\" Các đáp án A, C, D đều là nguyên tắc đúng tại khoản 1 Điều 122."
      },
      {
        "id": 1040,
        "hot": false,
        "text": "Theo Điều 8 Hiến pháp 2013, Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam được tổ chức, hoạt động và quản lý xã hội bằng:",
        "options": [
          "Các văn bản quy phạm pháp luật của Quốc hội.",
          "Các chủ trương, đường lối, chính sách của Đảng.",
          "Hiến pháp và pháp luật.",
          "Hiến pháp, pháp luật và các cam kết quốc tế."
        ],
        "correct": 2,
        "explanation": "Theo khoản 1 Điều 8 Hiến pháp 2013: \"Nhà nước được tổ chức và hoạt động theo Hiến pháp và pháp luật, quản lý xã hội bằng Hiến pháp và pháp luật; thực hiện nguyên tắc tập trung dân chủ.\""
      }
    ]
  },
  {
    "id": "exam_2",
    "shortTitle": "Đề thi số 2",
    "title": "Đề luyện thi Pháp luật đại cương – Đề 2 (40 câu – Tổng hợp 4 chương)",
    "durationMinutes": 50,
    "description": "Bộ đề thi tổng hợp số 2 gồm 40 câu trắc nghiệm chuyên sâu kèm giải thích & căn cứ pháp lý chi tiết (Nhà nước & PL, Hình sự, Dân sự & Thừa kế, Lao động).",
    "questions": [
      {
        "id": 2001,
        "hot": false,
        "text": "Bản chất của Nhà nước theo quan điểm của chủ nghĩa Mác - Lênin là gì?",
        "options": [
          "Là một tổ chức phi giai cấp, đại diện cho mọi tầng lớp nhân dân.",
          "Là một bộ máy của giai cấp này dùng để thống trị giai cấp khác, ra đời là sản phẩm của xã hội có giai cấp.",
          "Là kết quả của sự thỏa thuận tự nguyện giữa các thành viên trong xã hội.",
          "Là thiết chế do Thượng đế tạo ra để duy trì trật tự xã hội."
        ],
        "correct": 1,
        "explanation": "• Tại sao B đúng: Theo quan điểm của chủ nghĩa Mác - Lênin, Nhà nước ra đời khi xã hội xuất hiện chế độ tư hữu và phân chia giai cấp không thể điều hòa. Bản chất giai cấp của Nhà nước thể hiện ở việc nó là bộ máy của giai cấp thống trị dùng để trấn áp và thống trị giai cấp khác.\n• Tại sao các câu kia sai: A sai vì Nhà nước không bao giờ \"phi giai cấp\"; C là quan điểm của thuyết Khế ước xã hội; D là quan điểm của thuyết Thần quyền."
      },
      {
        "id": 2002,
        "hot": false,
        "text": "Pháp luật mang tính quy phạm phổ biến, điều này thể hiện ở đặc điểm nào sau đây?",
        "options": [
          "Được Nhà nước bảo đảm thực hiện bằng bộ máy cưỡng chế.",
          "Đưa ra những khuôn mẫu, chuẩn mực chung cho hành vi xử sự của mọi tổ chức, cá nhân.",
          "Được thể hiện bằng những hình thức xác định và ngôn ngữ pháp lý chặt chẽ.",
          "Là công cụ để điều chỉnh các mối quan hệ giai cấp."
        ],
        "correct": 1,
        "explanation": "• Tại sao B đúng: Tính quy phạm phổ biến nghĩa là pháp luật đưa ra những khuôn mẫu, chuẩn mực chung áp dụng cho hành vi xử sự của mọi cá nhân, tổ chức trong xã hội khi rơi vào hoàn cảnh pháp luật đã dự liệu.\n• Tại sao các câu kia sai: A là tính quyền lực, bắt buộc chung; C là tính xác định chặt chẽ về mặt hình thức; D nói về tính giai cấp của pháp luật."
      },
      {
        "id": 2003,
        "hot": false,
        "text": "Tại Khoản 6 Điều 13 Luật Nuôi con nuôi năm 2010 quy định: \"Các hành vi bị cấm: ... 6. Ông, bà nhận cháu làm con nuôi hoặc anh, chị, em nhận nhau làm con nuôi\". Hãy xác định cơ cấu của quy phạm pháp luật trên.",
        "options": [
          "Chỉ có bộ phận giả định và quy định.",
          "Có đầy đủ bộ phận giả định, quy định và chế tài.",
          "Chỉ có bộ phận quy định.",
          "Chỉ có bộ phận giả định và chế tài."
        ],
        "correct": 0,
        "explanation": "• Giả định: \"Ông, bà nhận cháu làm con nuôi hoặc anh, chị, em nhận nhau làm con nuôi\" (nêu chủ thể, hoàn cảnh).\n• Quy định: \"Các hành vi bị cấm\" (quy định cấm không được làm).\n• Chế tài: Không nêu hậu quả pháp lý hay biện pháp xử phạt cụ thể → Chỉ có bộ phận giả định và quy định."
      },
      {
        "id": 2004,
        "hot": false,
        "text": "Quyền nào sau đây KHÔNG thuộc thẩm quyền của Quốc hội nước CHXHCN Việt Nam?",
        "options": [
          "Quyền lập hiến, lập pháp.",
          "Quyết định đại xá.",
          "Bầu, miễn nhiệm, bãi nhiệm Thủ tướng Chính phủ.",
          "Thực hành quyền công tố và kiểm sát hoạt động tư pháp."
        ],
        "correct": 3,
        "explanation": "• Tại sao D đúng: Theo Điều 107 Hiến pháp 2013, quyền thực hành quyền công tố và kiểm sát hoạt động tư pháp thuộc về Viện kiểm sát nhân dân, không thuộc thẩm quyền của Quốc hội.\n• Tại sao các câu kia sai: A, B, C đều là thẩm quyền của Quốc hội theo Điều 70 Hiến pháp 2013 (lưu ý: Quốc hội quyết định đại xá, còn Chủ tịch nước quyết định đặc xá)."
      },
      {
        "id": 2005,
        "hot": false,
        "text": "Văn bản nào trong số các văn bản sau có giá trị pháp lý cao nhất trong hệ thống pháp luật Việt Nam?",
        "options": [
          "Pháp lệnh của Ủy ban Thường vụ Quốc hội.",
          "Nghị định của Chính phủ.",
          "Bộ luật do Quốc hội ban hành.",
          "Hiến pháp."
        ],
        "correct": 3,
        "explanation": "• Theo Điều 119 Hiến pháp 2013, Hiến pháp là luật cơ bản của nước Cộng hòa xã hội chủ nghĩa Việt Nam, có giá trị pháp lý cao nhất. Mọi văn bản pháp luật khác (A, B, C) đều có hiệu lực thấp hơn và phải phù hợp với Hiến pháp."
      },
      {
        "id": 2006,
        "hot": false,
        "text": "Khẳng định nào sau đây là ĐÚNG khi nói về mối quan hệ giữa \"Năng lực pháp luật\" và \"Năng lực hành vi\" của cá nhân?",
        "options": [
          "Năng lực hành vi xuất hiện từ khi con người sinh ra.",
          "Năng lực pháp luật và năng lực hành vi luôn xuất hiện và mất đi cùng lúc.",
          "Năng lực pháp luật là tiền đề của năng lực hành vi, có trước năng lực hành vi.",
          "Năng lực hành vi không phụ thuộc vào độ tuổi hay khả năng nhận thức."
        ],
        "correct": 2,
        "explanation": "• Tại sao C đúng: Năng lực pháp luật là tiền đề, xuất hiện từ khi cá nhân sinh ra và chấm dứt khi chết. Năng lực hành vi phát triển dần theo độ tuổi và khả năng nhận thức, điều khiển hành vi nên luôn xuất hiện sau.\n• Tại sao các câu kia sai: A sai (năng lực pháp luật mới có từ khi sinh ra); B sai (chỉ đúng với pháp nhân); D sai (năng lực hành vi phụ thuộc trực tiếp vào độ tuổi và khả năng nhận thức)."
      },
      {
        "id": 2007,
        "hot": false,
        "text": "Cơ quan có chức năng giám sát tối cao đối với toàn bộ hoạt động của Nhà nước Cộng hòa XHCN Việt Nam là:",
        "options": [
          "Tòa án Nhân dân Tối cao.",
          "Viện kiểm sát Nhân dân Tối cao.",
          "Quốc hội.",
          "Chính phủ."
        ],
        "correct": 2,
        "explanation": "• Theo Điều 69 Hiến pháp 2013, Quốc hội thực hiện quyền giám sát tối cao đối với toàn bộ hoạt động của Nhà nước. A xét xử; B công tố và kiểm sát hoạt động tư pháp; D thực hiện quyền hành pháp."
      },
      {
        "id": 2008,
        "hot": false,
        "text": "Theo Luật Hình sự hiện hành, Tội phạm rất nghiêm trọng là tội phạm có mức cao nhất của khung hình phạt do Bộ luật này quy định là:",
        "options": [
          "Từ trên 03 năm tù đến 07 năm tù.",
          "Từ trên 07 năm tù đến 15 năm tù.",
          "Từ trên 15 năm tù đến 20 năm tù.",
          "Phạt tiền hoặc cải tạo không giam giữ."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 9 Bộ luật Hình sự 2015 (sửa đổi 2017):\n• Tội phạm ít nghiêm trọng: Đến 03 năm tù (D và mức đến 3 năm).\n• Tội phạm nghiêm trọng: Từ trên 03 năm đến 07 năm tù (A).\n• Tội phạm rất nghiêm trọng: Từ trên 07 năm đến 15 năm tù (B).\n• Tội phạm đặc biệt nghiêm trọng: Từ trên 15 năm đến 20 năm tù, chung thân hoặc tử hình (C)."
      },
      {
        "id": 2009,
        "hot": false,
        "text": "Nam (19 tuổi) có hành vi đối xử tàn ác với người lệ thuộc mình. Theo Khoản 1 Điều 110 BLHS: \"Người nào đối xử tàn ác với người lệ thuộc mình thì bị phạt cảnh cáo, cải tạo không giam giữ đến một năm hoặc phạt tù từ ba tháng đến hai năm\". Tòa án tuyên phạt Nam 3 tháng cải tạo không giam giữ. Việc Tòa tuyên án như vậy là đúng hay sai?",
        "options": [
          "Sai, vì Nam 19 tuổi nên không được áp dụng hình phạt cải tạo không giam giữ.",
          "Sai, vì điều luật quy định phạt tù từ ba tháng đến hai năm, Tòa không được phạt cải tạo không giam giữ.",
          "Đúng, vì hình phạt cải tạo không giam giữ được áp dụng cho tội phạm ít nghiêm trọng và được quy định trực tiếp tại điều khoản này.",
          "Sai, vì đây là tội phạm đặc biệt nghiêm trọng."
        ],
        "correct": 2,
        "explanation": "• Mức cao nhất của khung hình phạt tại khoản 1 Điều 110 BLHS là 02 năm tù → tội phạm ít nghiêm trọng, và điều luật quy định trực tiếp hình phạt cải tạo không giam giữ nên Tòa tuyên án như vậy là hoàn toàn đúng."
      },
      {
        "id": 2010,
        "hot": false,
        "text": "Lê A (mới 15 tuổi) chủ động rủ rê Nguyễn H (19 tuổi) đi cướp giật tài sản. Tòa án xét xử theo khoản 1 Điều 136 BLHS (khung hình phạt từ 01 năm đến 05 năm tù). Tòa tuyên phạt Lê A 1,5 năm tù và Nguyễn H 2 năm tù. Nhận định nào sau đây là chính xác về bản án của Lê A?",
        "options": [
          "Đúng, vì Lê A là người chủ mưu rủ rê nên phải chịu hình phạt tù.",
          "Sai, vì Lê A mới 15 tuổi, chỉ phải chịu trách nhiệm hình sự đối với tội phạm rất nghiêm trọng và đặc biệt nghiêm trọng, không phải chịu trách nhiệm về tội này.",
          "Sai, vì hai người cùng phạm tội nên mức án phải bằng nhau (2 năm tù).",
          "Đúng, vì người từ đủ 14 tuổi đã phải chịu trách nhiệm hình sự về mọi tội phạm."
        ],
        "correct": 1,
        "explanation": "• Khung hình phạt từ 01 đến 05 năm tù là tội phạm nghiêm trọng. Theo khoản 2 Điều 12 BLHS 2015, người từ đủ 14 tuổi đến dưới 16 tuổi chỉ phải chịu TNHS về tội phạm rất nghiêm trọng và đặc biệt nghiêm trọng (trừ một số tội luật định). Do đó, Lê A mới 15 tuổi không phải chịu TNHS về tội này."
      },
      {
        "id": 2011,
        "hot": false,
        "text": "Năm 2020, anh A đang chấp hành bản án 15 năm tù về tội cướp tài sản (đã chấp hành được 3 năm). Tòa án lại đưa anh A ra xét xử về một tội giết người mà anh A đã thực hiện vào năm 2017 (trước khi nhận bản án 15 năm). Đối với tội giết người này, Tòa kết án A 20 năm tù. Tổng hợp hình phạt đối với A mà Tòa án sẽ tuyên là bao nhiêu?",
        "options": [
          "35 năm tù.",
          "32 năm tù.",
          "30 năm tù.",
          "27 năm tù."
        ],
        "correct": 3,
        "explanation": "• Theo khoản 1 Điều 56 và điểm a khoản 1 Điều 55 BLHS:\n1. Tổng hợp 2 tội: 15 + 20 = 35 năm tù.\n2. Giới hạn trần tù có thời hạn tối đa: 30 năm tù.\n3. Trừ thời gian đã chấp hành: 30 - 3 = 27 năm tù."
      },
      {
        "id": 2012,
        "hot": false,
        "text": "Nhận định nào sau đây ĐÚNG về Pháp nhân thương mại theo pháp luật Hình sự Việt Nam?",
        "options": [
          "Mọi pháp nhân đều có thể bị truy cứu trách nhiệm hình sự.",
          "Chỉ có Pháp nhân thương mại mới có thể bị truy cứu trách nhiệm hình sự.",
          "Doanh nghiệp tư nhân là chủ thể bị truy cứu trách nhiệm hình sự với tư cách pháp nhân thương mại.",
          "Pháp nhân thương mại có thể bị áp dụng hình phạt tù có thời hạn."
        ],
        "correct": 1,
        "explanation": "• Tại sao B đúng: Theo BLHS 2015 (sửa đổi 2017), chỉ có Pháp nhân thương mại mới phải chịu TNHS về một số tội phạm quy định tại Điều 76.\n• Tại sao các câu kia sai: A sai (pháp nhân phi thương mại không chịu TNHS); C sai (Doanh nghiệp tư nhân không có tư cách pháp nhân); D sai (không thể bỏ tù một tổ chức/pháp nhân)."
      },
      {
        "id": 2013,
        "hot": false,
        "text": "Biện pháp xử lý nào sau đây theo pháp luật Hình sự KHÔNG phải là hình phạt?",
        "options": [
          "Cảnh cáo.",
          "Phạt tiền.",
          "Buộc thôi việc.",
          "Cấm đảm nhiệm chức vụ, cấm hành nghề."
        ],
        "correct": 2,
        "explanation": "• Buộc thôi việc là hình thức xử lý kỷ luật hành chính/lao động, không phải hình phạt trong BLHS. A, B là hình phạt chính; D là hình phạt bổ sung."
      },
      {
        "id": 2014,
        "hot": false,
        "text": "Giao dịch dân sự do người chưa đủ 06 tuổi xác lập, thực hiện sẽ:",
        "options": [
          "Luôn luôn có hiệu lực nếu có sự đồng ý bằng văn bản của cha mẹ.",
          "Bị vô hiệu, trừ giao dịch nhằm đáp ứng nhu cầu thiết yếu hàng ngày của người đó.",
          "Có hiệu lực nếu tài sản giao dịch có giá trị nhỏ.",
          "Luôn bị Tòa án tuyên bố vô hiệu trong mọi trường hợp không có ngoại lệ."
        ],
        "correct": 3,
        "explanation": "• Theo Điều 21 và Điều 125 BLDS 2015, giao dịch dân sự của người chưa đủ 06 tuổi phải do người đại diện theo pháp luật xác lập, thực hiện. Nếu tự mình xác lập thì luôn bị vô hiệu (không có ngoại lệ). Ngoại lệ \"đáp ứng nhu cầu thiết yếu hàng ngày\" (B) chỉ áp dụng cho người từ đủ 06 tuổi đến chưa đủ 15 tuổi."
      },
      {
        "id": 2015,
        "hot": false,
        "text": "Theo pháp luật Dân sự Việt Nam, tài sản nào sau đây KHÔNG phải là bất động sản?",
        "options": [
          "Nhà ở, công trình xây dựng gắn liền với đất đai.",
          "Cây lâu năm trồng trên đất.",
          "Xe ô tô, xe gắn máy đã được đăng ký quyền sở hữu.",
          "Đất đai."
        ],
        "correct": 2,
        "explanation": "• Theo Điều 107 BLDS 2015, xe ô tô, xe gắn máy dù phải đăng ký quyền sở hữu nhưng vẫn là động sản (có thể di dời được), không phải bất động sản."
      },
      {
        "id": 2016,
        "hot": false,
        "text": "B lấy cắp xe đạp của A đem cho/tặng bà C (người có hoàn cảnh khó khăn). Bà C hoàn toàn ngay tình, không biết xe này do B ăn cắp mà có. Một năm sau, A phát hiện bà C đang đi xe của mình. A có quyền đòi lại tài sản từ bà C không?",
        "options": [
          "Không được đòi lại, vì C chiếm hữu ngay tình.",
          "Được đòi lại, vì C chiếm hữu bất hợp pháp, ngay tình nhưng thông qua giao dịch KHÔNG có đền bù.",
          "Được đòi lại, vì C chiếm hữu bất hợp pháp, ngay tình và thông qua giao dịch CÓ đền bù.",
          "Không được đòi lại, vì chiếc xe đạp là động sản không phải đăng ký sở hữu."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 167 BLDS 2015, xe đạp là động sản không phải đăng ký quyền sở hữu. Chủ sở hữu (A) được quyền đòi lại từ người chiếm hữu ngay tình (C) vì C nhận tài sản qua hợp đồng không có đền bù (cho/tặng) (và đồng thời xe cũng bị B ăn cắp ngoài ý chí của A)."
      },
      {
        "id": 2017,
        "hot": false,
        "text": "Tín phạm tội \"Hành hạ người khác\" (thuộc loại tội phạm ít nghiêm trọng, thời hiệu 05 năm) vào ngày 01/09/2004 nhưng không bị phát hiện. Ngày 01/04/2007, Tín tiếp tục phạm tội trộm cắp tài sản (tội rất nghiêm trọng). Đến ngày 01/03/2014, Cơ quan chức năng khởi tố Tín về tội Hành hạ người khác. Cơ quan chức năng làm vậy là đúng hay sai?",
        "options": [
          "Đúng, vì thời hiệu truy cứu TNHS của tội này vẫn còn do tính từ ngày phạm tội mới (01/04/2007).",
          "Sai, vì thời hiệu 5 năm tính từ ngày phạm tội ban đầu (01/09/2004) đã hết.",
          "Sai, vì dù tính lại từ ngày phạm tội mới (01/04/2007), thì đến năm 2012 thời hiệu 5 năm cũng đã kết thúc.",
          "Đúng, vì tội phạm không có thời hiệu truy cứu trách nhiệm hình sự."
        ],
        "correct": 2,
        "explanation": "• Theo khoản 3 Điều 27 BLHS 2015, khi phạm tội mới thì thời hiệu truy cứu TNHS đối với tội cũ được tính lại kể từ ngày thực hiện tội phạm mới (01/04/2007). Tuy nhiên, thời hiệu 05 năm tính từ ngày 01/04/2007 đã kết thúc vào ngày 01/04/2012. Do đó, đến năm 2014 khởi tố là Sai."
      },
      {
        "id": 2018,
        "hot": false,
        "text": "Vợ chồng ông Vỹ và bà Vi có ba con là Cao, Nhi và Tiến. Tiến kết hôn với Xuân và có nhận một người con nuôi hợp pháp là Kim. Ngày 05/04/2021, ông Vỹ và anh Tiến đi cùng xe và bị tai nạn giao thông tử vong tại chỗ. Biết rằng tài sản chung của vợ chồng Vỹ - Vi là 300 triệu đồng, không có tài sản riêng. Vỹ chết không để lại di chúc. Hãy xác định phần di sản bà Vi được hưởng từ ông Vỹ?",
        "options": [
          "37,5 triệu đồng.",
          "50 triệu đồng.",
          "75 triệu đồng.",
          "100 triệu đồng."
        ],
        "correct": 0,
        "explanation": "1. Di sản của ông Vỹ: 300/2 = 150 triệu đồng.\n2. Hàng thừa kế thứ nhất gồm 4 suất: bà Vi (vợ), Cao, Nhi, và Tiến (chết cùng lúc với ông Vỹ nên con nuôi hợp pháp Kim hưởng thế vị theo Điều 652 BLDS 2015).\n3. Phần bà Vi hưởng: 150/4 = 37,5 triệu đồng."
      },
      {
        "id": 2019,
        "hot": false,
        "text": "Cụ Xuân có một người con là ông Vinh. Năm 2000, ông Vinh và bà Nguyệt chung sống với nhau như vợ chồng (không có con chung, không đăng ký kết hôn). Biết rằng di sản của ông Vinh để lại là 600 triệu đồng. Ông Vinh lập di chúc để lại TOÀN BỘ di sản cho Lệ (em gái ông Vinh). Khi ông Vinh chết, nếu có tranh chấp thì cụ Xuân (mẹ ông Vinh) sẽ được nhận bao nhiêu tiền?",
        "options": [
          "0 đồng.",
          "200 triệu đồng.",
          "300 triệu đồng.",
          "400 triệu đồng."
        ],
        "correct": 3,
        "explanation": "• Ông Vinh và bà Nguyệt chung sống từ năm 2000 nhưng không đăng ký kết hôn nên bà Nguyệt không phải vợ hợp pháp, không được nằm trong hàng thừa kế thứ nhất.\n• Hàng thừa kế thứ nhất của ông Vinh chỉ có cụ Xuân (1 suất = 600 triệu).\n• Theo Điều 644 BLDS 2015, cụ Xuân được hưởng 2/3 × 600 = 400 triệu đồng."
      },
      {
        "id": 2020,
        "hot": false,
        "text": "Anh A cho anh B mượn chiếc máy ảnh. Sau đó, anh B mang chiếc máy ảnh này đem TẶNG cho chị C (bạn gái của B). Chị C hoàn toàn không biết máy ảnh là của A. Sau một thời gian, chị C lại đem chiếc máy ảnh này TẶNG cho người em trai là X. Nếu anh A phát hiện máy ảnh đang ở chỗ X, anh A có quyền đòi lại không?",
        "options": [
          "Không được đòi lại từ X, chỉ có quyền yêu cầu B bồi thường.",
          "Được đòi lại từ X, vì X chiếm hữu ngay tình nhưng thông qua hợp đồng không đền bù.",
          "Không được đòi lại từ X, vì X nhận từ C là tài sản hợp pháp.",
          "Được đòi lại từ X, vì vật rời khỏi tay A ngoài ý chí."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 167 BLDS 2015, chiếc máy ảnh là động sản không phải đăng ký quyền sở hữu. X có được tài sản thông qua hợp đồng không có đền bù (tặng cho) từ C nên chủ sở hữu (A) vẫn có quyền đòi lại từ X. (D sai vì A tự nguyện cho B mượn nên không phải \"ngoài ý chí\")."
      },
      {
        "id": 2021,
        "hot": false,
        "text": "Vợ chồng X và Y có tài sản chung là 1 tỷ đồng. Chị Y có 400 triệu đồng tiền riêng gửi tiết kiệm từ trước khi kết hôn. Tháng 04/2021, anh X qua đời. Lãi suất tiền gửi tiết kiệm của Y phát sinh TRONG thời kỳ hôn nhân là 200 triệu đồng. Hãy xác định tổng di sản thừa kế của anh X?",
        "options": [
          "500 triệu đồng.",
          "600 triệu đồng.",
          "700 triệu đồng.",
          "800 triệu đồng."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 33 Luật Hôn nhân và Gia đình 2014, hoa lợi/lợi tức phát sinh từ tài sản riêng trong thời kỳ hôn nhân (200 triệu tiền lãi) là tài sản chung của vợ chồng (400 triệu tiền gốc vẫn là tài sản riêng của Y).\n• Tổng tài sản chung: 1 tỷ + 200 triệu = 1,2 tỷ.\n• Di sản của anh X: 1,2 tỷ/2 = 600 triệu đồng."
      },
      {
        "id": 2022,
        "hot": false,
        "text": "Ông Thành có ba người con là Tân, Tốn và Tấn. Ông Thành lập di chúc chia đều 180 triệu đồng di sản cho Tân và Tốn. Tấn có vợ là Ngân và hai con là Hảo, Nhất. Theo quy định, những ai trong gia đình Tấn (gồm Tấn, Ngân, Hảo, Nhất) KHÔNG CÓ QUYỀN làm chứng cho việc lập di chúc của ông Thành?",
        "options": [
          "Tất cả mọi người đều có quyền làm chứng.",
          "Tấn, Ngân, Hảo, Nhất đều KHÔNG có quyền làm chứng.",
          "Chỉ có Tấn không có quyền làm chứng vì là người thừa kế theo pháp luật.",
          "Chỉ Ngân, Hảo, Nhất không có quyền làm chứng."
        ],
        "correct": 2,
        "explanation": "• Theo Điều 632 BLDS 2015, người thừa kế theo di chúc hoặc theo pháp luật của người lập di chúc không được làm chứng. Tấn là con đẻ (hàng thừa kế thứ nhất) nên không được làm chứng. Vợ và các con của Tấn (Ngân, Hảo, Nhất) không thuộc hàng thừa kế của ông Thành nên vẫn có thể làm chứng (nếu đủ 18 tuổi và đủ năng lực hành vi dân sự)."
      },
      {
        "id": 2023,
        "hot": false,
        "text": "Căn cứ nào sau đây KHÔNG PHẢI là điều kiện để hợp đồng lao động chấm dứt?",
        "options": [
          "Người lao động bị kết án phạt tù giam.",
          "Người lao động đơn phương chấm dứt hợp đồng đúng pháp luật.",
          "Người lao động được cử đi học tập nâng cao tay nghề ở nước ngoài.",
          "Người lao động đủ tuổi nghỉ hưu theo quy định."
        ],
        "correct": 2,
        "explanation": "• Các trường hợp A, B, D đều làm chấm dứt HĐLĐ theo Điều 34 Bộ luật Lao động 2019. Việc được cử đi học tập nâng cao tay nghề (C) không làm chấm dứt hợp đồng lao động."
      },
      {
        "id": 2024,
        "hot": false,
        "text": "Bà Hậu có ba con là Hà (15 tuổi), Tú (17 tuổi) và Mỹ (22 tuổi). Biết rằng cả ba đều có khả năng lao động bình thường, và tài sản của bà Hậu là 135 triệu đồng. Bà Hậu lập di chúc cho Hà 20 triệu, Tú 30 triệu và Mỹ 85 triệu. Nếu có tranh chấp, thì phân chia thừa kế như thế nào là đúng pháp luật?",
        "options": [
          "Di chúc giữ nguyên, Hà 20tr, Tú 30tr, Mỹ 85tr.",
          "Hà (chưa thành niên) và Tú (chưa thành niên) phải được bù đủ một suất thừa kế bắt buộc là 30 triệu đồng/người. Mỹ sẽ bị trích tiền để bù cho Hà.",
          "Chia theo pháp luật mỗi người 45 triệu.",
          "Hà và Tú không được thừa kế bắt buộc vì có khả năng lao động."
        ],
        "correct": 1,
        "explanation": "• Hà (15 tuổi) và Tú (17 tuổi) đều là con chưa thành niên nên dù có khả năng lao động vẫn thuộc diện hưởng theo Điều 644 BLDS 2015.\n• 1 suất theo pháp luật: 135/3 = 45 triệu → Suất bắt buộc (2/3): 2/3 × 45 = 30 triệu/người.\n• Tú đã được đúng 30 triệu; Hà mới được 20 triệu (thiếu 10 triệu) nên Mỹ phải trích 10 triệu từ phần 85 triệu của mình để bù cho Hà."
      },
      {
        "id": 2025,
        "hot": false,
        "text": "Ông Long có hai con là Hùng và Dũng. Hùng có hai con là Hương và Hóa. Ông Long có di sản 60 triệu đồng, lập di chúc chia cho Hùng 30 triệu và Dũng 30 triệu. Tuy nhiên, Hùng chết TRƯỚC ông Long. Phương án chia thừa kế di sản của ông Long là:",
        "options": [
          "Dũng 60 triệu đồng.",
          "Dũng 45 triệu, Hương 7,5 triệu, Hóa 7,5 triệu.",
          "Dũng 30 triệu, Hương 15 triệu, Hóa 15 triệu.",
          "Dũng 40 triệu, Hương 10 triệu, Hóa 10 triệu."
        ],
        "correct": 1,
        "explanation": "• Vì Hùng chết trước ông Long nên phần di chúc cho Hùng (30 triệu) bị vô hiệu và phải chia theo pháp luật.\n• Phần di chúc có hiệu lực: Dũng nhận 30 triệu.\n• Phần chia theo pháp luật (30 triệu): chia đều cho 2 suất là Dũng và Hùng (2 con Hương, Hóa hưởng thế vị của Hùng) → Dũng nhận thêm 15 triệu (tổng 45 triệu); Hương và Hóa chia nhau 15 triệu (mỗi người 7,5 triệu)."
      },
      {
        "id": 2026,
        "hot": false,
        "text": "Theo Bộ luật Lao động 2019, người lao động KHÔNG BẮT BUỘC phải báo trước khi đơn phương chấm dứt HĐLĐ trong trường hợp nào?",
        "options": [
          "Chuyển chỗ ở đến thành phố khác.",
          "Tìm được công việc mới có mức lương cao hơn.",
          "Bị người sử dụng lao động quấy rối tình dục tại nơi làm việc.",
          "Không hoàn thành công việc được giao."
        ],
        "correct": 2,
        "explanation": "• Theo điểm c khoản 2 Điều 35 BLLĐ 2019, người lao động bị quấy rối tình dục tại nơi làm việc được quyền đơn phương chấm dứt HĐLĐ không cần báo trước. (A, B vẫn phải báo trước; D là căn cứ của người sử dụng lao động)."
      },
      {
        "id": 2027,
        "hot": false,
        "text": "Mức lương của người lao động trong thời gian thử việc do hai bên thỏa thuận, nhưng ít nhất phải bằng:",
        "options": [
          "70% mức lương của công việc đó.",
          "80% mức lương của công việc đó.",
          "85% mức lương của công việc đó.",
          "100% mức lương của công việc đó."
        ],
        "correct": 2,
        "explanation": "• Theo Điều 26 Bộ luật Lao động 2019, tiền lương thử việc do hai bên thỏa thuận nhưng ít nhất phải bằng 85% mức lương của công việc đó."
      },
      {
        "id": 2028,
        "hot": false,
        "text": "Người sử dụng lao động có quyền ký kết hợp đồng lao động xác định thời hạn tối đa bao nhiêu lần đối với cùng một người lao động bình thường (không thuộc diện lao động cao tuổi hay tổ chức công đoàn)?",
        "options": [
          "Tối đa 1 lần.",
          "Tối đa 2 lần.",
          "Tối đa 3 lần.",
          "Không giới hạn số lần."
        ],
        "correct": 1,
        "explanation": "• Theo điểm c khoản 2 Điều 20 BLLĐ 2019, hai bên được ký thêm 01 lần HĐLĐ xác định thời hạn mới (tổng cộng tối đa 2 lần). Sau đó nếu người lao động vẫn tiếp tục làm việc thì phải ký HĐLĐ không xác định thời hạn."
      },
      {
        "id": 2029,
        "hot": false,
        "text": "Tình huống: Người lao động Thao đập phá tài sản của Công ty X gây thiệt hại 3 triệu đồng. Căn cứ vào Nội quy lao động, Giám đốc Công ty X ra quyết định xử lý kỷ luật anh Thao bằng hình thức: Kéo dài thời hạn nâng lương 6 tháng, ĐỒNG THỜI cách chức Tổ trưởng của anh Thao. Quyết định xử lý này là ĐÚNG hay SAI?",
        "options": [
          "Đúng, vì anh Thao phá hoại tài sản gây thiệt hại thực tế.",
          "Sai, vì pháp luật nghiêm cấm áp dụng nhiều hình thức xử lý kỷ luật lao động đối với một hành vi vi phạm.",
          "Đúng, vì Nội quy lao động của công ty cho phép.",
          "Sai, vì mức bồi thường quá cao."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 2 Điều 122 BLLĐ 2019, không được áp dụng nhiều hình thức xử lý kỷ luật lao động đối với một hành vi vi phạm kỷ luật lao động."
      },
      {
        "id": 2030,
        "hot": false,
        "text": "Khi chấm dứt hợp đồng lao động, người lao động phải HOÀN TRẢ chi phí đào tạo cho người sử dụng lao động trong trường hợp nào?",
        "options": [
          "Hợp đồng lao động hết hạn.",
          "Người lao động đơn phương chấm dứt hợp đồng lao động TRÁI pháp luật.",
          "Người lao động bị ốm đau, tai nạn không thể tiếp tục làm việc.",
          "Trong mọi trường hợp nghỉ việc trước 5 năm."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 40 BLLĐ 2019, người lao động đơn phương chấm dứt HĐLĐ trái pháp luật phải hoàn trả chi phí đào tạo cho người sử dụng lao động."
      },
      {
        "id": 2031,
        "hot": false,
        "text": "Hình thức Hợp đồng lao động đối với người lao động làm nghề \"Giúp việc gia đình\" bắt buộc phải được thể hiện dưới hình thức nào?",
        "options": [
          "Lời nói.",
          "Hành vi.",
          "Thỏa thuận qua email.",
          "Phải giao kết bằng văn bản (bất kể thời hạn dưới 01 tháng)."
        ],
        "correct": 3,
        "explanation": "• Theo khoản 2 Điều 14 và khoản 1 Điều 162 BLLĐ 2019, HĐLĐ đối với người giúp việc gia đình bắt buộc phải giao kết bằng văn bản (kể cả khi thời hạn dưới 01 tháng)."
      },
      {
        "id": 2032,
        "hot": false,
        "text": "Theo quy định của Bộ luật Dân sự, cá nhân có Năng lực hành vi dân sự ĐẦY ĐỦ khi nào?",
        "options": [
          "Từ đủ 16 tuổi trở lên và phát triển bình thường.",
          "Từ đủ 18 tuổi trở lên và không thuộc trường hợp bị mất, bị hạn chế hoặc có khó khăn trong nhận thức, làm chủ hành vi.",
          "Từ khi sinh ra và còn sống.",
          "Khi tự mình kiếm ra tài sản để nuôi sống bản thân."
        ],
        "correct": 1,
        "explanation": "• Đúng theo quy định tại Điều 20 Bộ luật Dân sự 2015. (C là năng lực pháp luật dân sự)."
      },
      {
        "id": 2033,
        "hot": false,
        "text": "Theo BLHS 2015, người từ đủ bao nhiêu tuổi trở lên phải chịu trách nhiệm hình sự về MỌI tội phạm?",
        "options": [
          "Từ đủ 14 tuổi.",
          "Từ đủ 16 tuổi.",
          "Từ đủ 18 tuổi.",
          "Từ đủ 21 tuổi."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 1 Điều 12 BLHS 2015, người từ đủ 16 tuổi trở lên phải chịu TNHS về mọi tội phạm. (A 14 tuổi chỉ chịu TNHS về tội rất nghiêm trọng và đặc biệt nghiêm trọng; C 18 tuổi là mốc áp dụng tù chung thân/tử hình)."
      },
      {
        "id": 2034,
        "hot": false,
        "text": "Sự phân chia quyền lực nhà nước thành 3 quyền: Lập pháp, Hành pháp, và Tư pháp là đặc trưng biểu hiện của nội dung nào?",
        "options": [
          "Chủ quyền quốc gia.",
          "Bản chất giai cấp của Nhà nước.",
          "Hình thức cấu trúc Nhà nước.",
          "Quyền lực công cộng đặc biệt của Nhà nước."
        ],
        "correct": 3,
        "explanation": "• Việc thiết lập các cơ quan thực hiện quyền lập pháp, hành pháp, tư pháp để quản lý xã hội là biểu hiện đặc trưng của quyền lực công cộng đặc biệt của Nhà nước."
      },
      {
        "id": 2035,
        "hot": false,
        "text": "Người bị Tòa án ra quyết định tuyên bố \"Bị hạn chế năng lực hành vi dân sự\" là do nguyên nhân nào?",
        "options": [
          "Bị bệnh tâm thần, mất khả năng nhận thức.",
          "Bị thiểu năng trí tuệ bẩm sinh.",
          "Nghiện ma túy, nghiện các chất kích thích khác dẫn đến phá tán tài sản gia đình.",
          "Người dưới 15 tuổi."
        ],
        "correct": 2,
        "explanation": "• Theo khoản 1 Điều 24 BLDS 2015, căn cứ để Tòa án tuyên bố bị hạn chế năng lực hành vi dân sự là nghiện ma túy, nghiện các chất kích thích khác dẫn đến phá tán tài sản của gia đình. (A là căn cứ tuyên bố mất năng lực hành vi dân sự theo Điều 22)."
      },
      {
        "id": 2036,
        "hot": false,
        "text": "Để có hiệu lực, Nội quy lao động của một Doanh nghiệp sử dụng từ 10 lao động trở lên bắt buộc phải:",
        "options": [
          "Lập thành văn bản và đăng ký tại cơ quan quản lý nhà nước về lao động cấp tỉnh/huyện.",
          "Được Công đoàn cơ sở phê duyệt.",
          "Có chữ ký của tất cả người lao động trong doanh nghiệp.",
          "Gửi bản sao cho Bộ Lao động - Thương binh và Xã hội."
        ],
        "correct": 0,
        "explanation": "• Theo Điều 118 và Điều 119 BLLĐ 2019, người sử dụng lao động sử dụng từ 10 lao động trở lên bắt buộc phải ban hành nội quy lao động bằng văn bản và đăng ký tại cơ quan chuyên môn về lao động thuộc UBND cấp tỉnh (hoặc cấp huyện theo phân cấp)."
      },
      {
        "id": 2037,
        "hot": false,
        "text": "Phương pháp điều chỉnh đặc thù, mang tính chất xương sống của ngành Luật Lao động là:",
        "options": [
          "Phương pháp mệnh lệnh, phục tùng.",
          "Phương pháp quyền uy.",
          "Phương pháp bình đẳng, thỏa thuận.",
          "Phương pháp cưỡng chế."
        ],
        "correct": 2,
        "explanation": "• Luật Lao động điều chỉnh quan hệ lao động dựa trên sự tự nguyện, bình đẳng và thỏa thuận giữa người lao động và người sử dụng lao động. (A, B, D là phương pháp của Luật Hành chính/Hình sự)."
      },
      {
        "id": 2038,
        "hot": false,
        "text": "Ông A và bà B ly thân từ năm 2015. Năm 2019, ông A lập di chúc để lại toàn bộ tài sản cho con trai là C. Tháng 12/2021, ông A qua đời. Di sản của ông A là 1 tỷ đồng. Tại thời điểm này, bà B vẫn là vợ hợp pháp của ông A (chưa có bản án ly hôn). Bà B có quyền đòi chia tài sản không?",
        "options": [
          "Không, vì đã ly thân và ông A đã định đoạt hết trong di chúc.",
          "Không, vì bà B không có tên trong di chúc.",
          "Có, bà B thuộc diện người thừa kế bắt buộc và được hưởng ít nhất 2/3 suất thừa kế theo pháp luật (tương đương 333,3 triệu đồng nếu chỉ có C và B ở hàng 1).",
          "Có, bà B đương nhiên được chia một nửa di sản (500 triệu đồng)."
        ],
        "correct": 2,
        "explanation": "• Pháp luật không công nhận \"ly thân\" là chấm dứt hôn nhân. Bà B vẫn là vợ hợp pháp nên được hưởng suất bắt buộc theo Điều 644 BLDS 2015: 2/3 × 1 tỷ/2 ≈ 333,3 triệu đồng."
      },
      {
        "id": 2039,
        "hot": false,
        "text": "Pháp nhân nào sau đây có quyền để lại di sản bằng di chúc?",
        "options": [
          "Công ty cổ phần.",
          "Doanh nghiệp xã hội.",
          "Tổ chức phi chính phủ.",
          "Pháp nhân không có quyền để lại di chúc (chỉ có cá nhân mới có quyền lập di chúc)."
        ],
        "correct": 3,
        "explanation": "• Theo Điều 624 BLDS 2015, di chúc là sự thể hiện ý chí của cá nhân nhằm chuyển tài sản của mình cho người khác sau khi chết. Pháp nhân không có quyền lập di chúc."
      },
      {
        "id": 2040,
        "hot": false,
        "text": "\"Thời điểm mở thừa kế\" là thời điểm nào?",
        "options": [
          "Khi bản di chúc được công chứng viên công bố.",
          "Khi những người thừa kế họp mặt để phân chia tài sản.",
          "Khi người có tài sản chết (hoặc bị Tòa án tuyên bố là đã chết).",
          "Sau 30 ngày kể từ ngày người để lại di sản chết."
        ],
        "correct": 2,
        "explanation": "• Đúng theo quy định tại khoản 1 Điều 611 Bộ luật Dân sự 2015."
      }
    ]
  },
  ,
  {
    "id": "exam_3",
    "shortTitle": "Đề thi số 3",
    "title": "Đề luyện thi Pháp luật đại cương – Đề 3 (40 câu – Tổng hợp 4 chương)",
    "durationMinutes": 50,
    "description": "Bộ đề thi tổng hợp số 3 gồm 40 câu trắc nghiệm kèm giải thích & căn cứ pháp lý chi tiết (Nhà nước & PL, Hình sự, Dân sự & Thừa kế, Lao động).",
    "questions": [
      {
        "id": 3001,
        "hot": false,
        "text": "Trong Nhà nước CHXHCN Việt Nam, theo nguyên tắc tổ chức bộ máy nhà nước, có sự phân chia quyền lực theo thuyết \"Tam quyền phân lập\" (Lập pháp, Hành pháp, Tư pháp hoàn toàn độc lập và đối trọng nhau) hay không?",
        "options": [
          "Có, đây là nguyên tắc cốt lõi của nhà nước ta.",
          "Không, quyền lực nhà nước là thống nhất, có sự phân công, phối hợp và kiểm soát giữa các cơ quan.",
          "Có, nhưng chỉ áp dụng đối với cấp Trung ương.",
          "Không, toàn bộ quyền lực tập trung tuyệt đối vào tay Chính phủ."
        ],
        "correct": 1,
        "explanation": "• Tại sao B đúng: Theo Điều 2 Hiến pháp 2013, Nhà nước Việt Nam không áp dụng thuyết \"Tam quyền phân lập\" (ba quyền độc lập, đối trọng tuyệt đối) mà tổ chức theo nguyên tắc quyền lực nhà nước là thống nhất, có sự phân công, phối hợp và kiểm soát giữa các cơ quan trong việc thực hiện các quyền lập pháp, hành pháp, tư pháp."
      },
      {
        "id": 3002,
        "hot": false,
        "text": "Một sinh viên Bách Khoa cho rằng: \"Bộ trưởng có quyền ban hành văn bản quy phạm pháp luật dưới hình thức Quyết định, Chỉ thị và Thông tư\". Theo hệ thống pháp luật hiện hành, nhận định này Đúng hay Sai?",
        "options": [
          "Đúng, vì Bộ trưởng là người đứng đầu cơ quan hành chính.",
          "Sai, vì Bộ trưởng chỉ được ban hành Thông tư.",
          "Sai, vì Bộ trưởng chỉ được ban hành Quyết định.",
          "Đúng, vì Bộ trưởng được Chính phủ ủy quyền."
        ],
        "correct": 1,
        "explanation": "• Tại sao B đúng: Theo Điều 4 Luật Ban hành văn bản quy phạm pháp luật, Bộ trưởng, Thủ trưởng cơ quan ngang bộ chỉ có thẩm quyền ban hành văn bản quy phạm pháp luật dưới hình thức Thông tư (ngoài ra còn có Thông tư liên tịch).\n• Tại sao các câu kia sai: Thẩm quyền ban hành Quyết định là của Thủ tướng Chính phủ, Chủ tịch nước, UBND... không phải văn bản QPPL của Bộ trưởng."
      },
      {
        "id": 3003,
        "hot": false,
        "text": "Xét quy phạm pháp luật sau: \"Cấm vượt đèn đỏ\". Hãy xác định cơ cấu của quy phạm pháp luật này.",
        "options": [
          "Có đầy đủ Giả định, Quy định và Chế tài.",
          "Chỉ có Giả định và Quy định.",
          "Chỉ có Quy định.",
          "Chỉ có Chế tài."
        ],
        "correct": 2,
        "explanation": "• Quy phạm \"Cấm vượt đèn đỏ\" chỉ nêu ra quy tắc xử sự bắt buộc không được làm (Quy định), không nêu hoàn cảnh/chủ thể áp dụng (Giả định) và không nêu hậu quả/mức phạt (Chế tài)."
      },
      {
        "id": 3004,
        "hot": false,
        "text": "Theo định hướng tinh gọn bộ máy nhà nước (ghi chú thời sự), dự kiến đến ngày 1/7/2025, cơ cấu hành chính của nước ta sẽ có sự thay đổi lớn nào?",
        "options": [
          "Sáp nhập các bộ, ngành ở cấp Trung ương.",
          "Chuyển đổi thành chính quyền 2 cấp, rút gọn từ 63 tỉnh xuống còn 34 tỉnh.",
          "Bỏ hoàn toàn Hội đồng Nhân dân cấp xã, phường.",
          "Sáp nhập Tòa án và Viện kiểm sát."
        ],
        "correct": 1,
        "explanation": "• Theo định hướng tinh gọn bộ máy hành chính nhà nước trong câu hỏi, mốc dự kiến 1/7/2025 là chuyển đổi thành chính quyền địa phương 2 cấp (bỏ cấp huyện) và sắp xếp, rút gọn từ 63 tỉnh, thành xuống còn 34 tỉnh, thành."
      },
      {
        "id": 3005,
        "hot": false,
        "text": "Biện pháp xử lý nào sau đây KHÔNG PHẢI là một Hình phạt trong hệ thống pháp luật Hình sự Việt Nam?",
        "options": [
          "Cảnh cáo.",
          "Phạt tiền.",
          "Trục xuất.",
          "Án treo."
        ],
        "correct": 3,
        "explanation": "• Tại sao D đúng: Theo Điều 65 Bộ luật Hình sự 2015, Án treo là biện pháp miễn chấp hành hình phạt tù có điều kiện (không phải là một hình phạt).\n• Tại sao các câu kia sai: A (Cảnh cáo) và B (Phạt tiền) là Hình phạt chính; C (Trục xuất) vừa có thể là hình phạt chính, vừa là hình phạt bổ sung (áp dụng cho người nước ngoài)."
      },
      {
        "id": 3006,
        "hot": false,
        "text": "Ông Nhất sử dụng bình ắc quy nối vào hệ thống dây thép đã giăng từ trước ở thửa ruộng để diệt chuột. Thửa ruộng này nằm ở khu vực đông dân cư, gần đường qua lại. Sau khi kích điện, ông Nhất đi về nhà ăn cơm. Hậu quả là cháu Hoàng đi làm đồng vướng vào dây điện và tử vong. Hãy xác định lỗi của ông Nhất?",
        "options": [
          "Lỗi cố ý trực tiếp.",
          "Lỗi cố ý gián tiếp.",
          "Lỗi vô ý vì quá tự tin.",
          "Lỗi vô ý do cẩu thả."
        ],
        "correct": 1,
        "explanation": "• Tại sao B đúng: Theo Điều 10 Bộ luật Hình sự 2015, ông Nhất giăng điện diệt chuột ở khu vực đông dân cư, gần đường qua lại rồi bỏ về nhà ăn cơm (không canh giữ, không gắn biển báo). Ông nhận thức rõ hành vi nguy hiểm, thấy trước hậu quả chết người có thể xảy ra, tuy không mong muốn nhưng có ý thức để mặc cho hậu quả xảy ra → Lỗi cố ý gián tiếp.\n• Tại sao D sai: Lỗi vô ý do cẩu thả là trường hợp người phạm tội không thấy trước hậu quả nguy hiểm dù phải thấy trước."
      },
      {
        "id": 3007,
        "hot": false,
        "text": "Nhận định nào sau đây là ĐÚNG khi nói về Năng lực pháp luật dân sự (NLPLDS) của cá nhân?",
        "options": [
          "NLPLDS của mọi cá nhân là không giống nhau, tùy thuộc vào độ tuổi.",
          "NLPLDS của cá nhân không bao giờ bị hạn chế trong mọi trường hợp.",
          "NLPLDS của cá nhân có thể bị hạn chế, nhưng chỉ bị hạn chế bởi Bộ luật/Luật do Quốc hội ban hành.",
          "Người mắc bệnh tâm thần thì bị mất NLPLDS."
        ],
        "correct": 2,
        "explanation": "• Tại sao C đúng: Theo khoản 1 Điều 16 Bộ luật Dân sự 2015, NLPLDS của cá nhân không bị hạn chế, trừ trường hợp Bộ luật này, luật khác có liên quan quy định khác (do Quốc hội ban hành).\n• Tại sao các câu kia sai: A sai (NLPLDS của mọi cá nhân là như nhau); B sai (vẫn có thể bị hạn chế theo luật định); D sai (người tâm thần chỉ bị mất năng lực hành vi dân sự)."
      },
      {
        "id": 3008,
        "hot": false,
        "text": "Anh A (17 tuổi) đang chấp hành bản án 2 năm tù về tội Cướp tài sản (bản án tuyên năm 2021). Năm 2022, cơ quan chức năng phát hiện trước đó vào năm 2020 (khi A mới 16 tuổi), A đã thực hiện một vụ Trộm cắp tài sản. Đối với tội Trộm cắp này, Tòa án tuyên phạt A 3 năm tù. Tổng hợp hình phạt tại phiên tòa xét xử tội cũ mà A phải chấp hành là bao nhiêu?",
        "options": [
          "5 năm tù.",
          "Không tổng hợp vì A thực hiện tội phạm khi còn là trẻ vị thành niên.",
          "5 năm tù, sau đó thi hành án sẽ trừ đi thời gian đã chấp hành của án cũ.",
          "Tối đa chỉ 3 năm tù."
        ],
        "correct": 2,
        "explanation": "• Theo khoản 1 Điều 56 BLHS 2015, khi xét xử một tội phạm đã thực hiện trước khi có bản án trước đó thì Tòa án quyết định hình phạt đối với tội mới (3 năm tù), sau đó tổng hợp với hình phạt của bản án trước (2 năm tù) thành 5 năm tù. Thời gian đã chấp hành hình phạt của bản án trước sẽ được trừ vào thời hạn chấp hành hình phạt chung."
      },
      {
        "id": 3009,
        "hot": false,
        "text": "Ông A bị Tòa án phạt 2 năm tù nhưng cho hưởng Án treo, thời gian thử thách là 4 năm. Chấp hành thử thách được 3 năm thì ông A phạm tội mới và bị Tòa án xử phạt 5 năm tù giam. Hỏi tổng hợp hình phạt mà ông A phải chấp hành là bao nhiêu?",
        "options": [
          "7 năm tù giam.",
          "5 năm tù giam.",
          "2 năm án treo và 5 năm tù giam.",
          "4 năm tù giam."
        ],
        "correct": 0,
        "explanation": "• Theo khoản 5 Điều 65 và khoản 2 Điều 56 BLHS 2015, khi người đang hưởng án treo phạm tội mới trong thời gian thử thách, Tòa án buộc chấp hành hình phạt của bản án trước (2 năm tù) và tổng hợp với bản án mới (5 năm tù): 2 + 5 = 7 năm tù giam (thời gian thử thách đã qua không được trừ)."
      },
      {
        "id": 3010,
        "hot": false,
        "text": "Chủ thể nào sau đây trong hệ thống pháp luật Dân sự KHÔNG bị truy cứu trách nhiệm hình sự?",
        "options": [
          "Cá nhân đủ 16 tuổi trở lên.",
          "Công ty Cổ phần Đại học Bách Khoa (Pháp nhân thương mại).",
          "Doanh nghiệp tư nhân.",
          "Người nước ngoài phạm tội trên lãnh thổ Việt Nam."
        ],
        "correct": 2,
        "explanation": "• Doanh nghiệp tư nhân không có tư cách pháp nhân nên không phải là Pháp nhân thương mại, do đó không thể bị truy cứu trách nhiệm hình sự với tư cách pháp nhân (chủ doanh nghiệp chịu trách nhiệm với tư cách cá nhân)."
      },
      {
        "id": 3011,
        "hot": false,
        "text": "Cháu B (12 tuổi) lấy trộm tiền của cha mẹ đi mua một chiếc xe đạp địa hình giá 2 triệu đồng từ tiệm của ông Tuấn. Vài ngày sau, cha mẹ B phát hiện và ra tiệm đòi trả xe, lấy tiền. Ông Tuấn không đồng ý vì lý do \"thuận mua vừa bán\" và B hoàn toàn tự nguyện. Theo Bộ luật Dân sự, cha mẹ B có đòi lại được tiền không?",
        "options": [
          "Không, vì giao dịch đã hoàn tất và ông Tuấn ngay tình.",
          "Có, vì B chưa đủ 15 tuổi, giao dịch xe đạp vượt quá nhu cầu thiết yếu hàng ngày nên vô hiệu do không có sự đồng ý của cha mẹ.",
          "Không, vì xe đạp là động sản không đăng ký sở hữu.",
          "Tùy thuộc vào việc ông Tuấn có biết số tiền đó là tiền ăn trộm hay không."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 3 Điều 21 và Điều 125 BLDS 2015, cháu B (12 tuổi) chỉ được tự xác lập giao dịch phục vụ nhu cầu sinh hoạt hàng ngày phù hợp lứa tuổi. Mua xe đạp 2 triệu đồng vượt quá nhu cầu thiết yếu và không có sự đồng ý của cha mẹ nên giao dịch vô hiệu, hai bên hoàn trả cho nhau những gì đã nhận."
      },
      {
        "id": 3012,
        "hot": false,
        "text": "An gửi xe và giấy tờ xe của mình cho Bình giữ hộ vì phải đi công tác xa. Bình đã mang chiếc xe và giấy tờ xe đến bán cho Cảnh với giá 5 triệu và nói dối là xe của bạn mình đang túng thiếu nên nhờ bán hộ. Cảnh tưởng thật nên đồng ý mua. Sau đó Cảnh gây tai nạn bị công an bắt giữ. An đi công tác về, hỏi An có quyền đòi lại chiếc xe từ Cảnh hay không?",
        "options": [
          "An không được đòi lại từ Cảnh, chỉ có quyền yêu cầu Bình bồi thường.",
          "An được đòi lại từ Cảnh vì Cảnh nhận tài sản của người không có quyền bán.",
          "An được đòi lại từ Cảnh vì xe là vật rời khỏi tay chủ sở hữu ngoài ý chí.",
          "An không được đòi lại từ Cảnh nhưng Cảnh phải trả thêm tiền chênh lệch cho An."
        ],
        "correct": 1,
        "explanation": "• Căn cứ Điều 168 BLDS 2015 về quyền đòi lại động sản phải đăng ký quyền sở hữu (xe máy, ô tô): Chủ sở hữu có quyền đòi lại tài sản từ người chiếm hữu ngay tình (dù có đền bù), trừ trường hợp mua qua bán đấu giá hoặc giao dịch với người được cơ quan nhà nước có thẩm quyền xác định là chủ sở hữu. Ở đây Bình không có quyền bán nên An vẫn đòi lại được xe."
      },
      {
        "id": 3013,
        "hot": false,
        "text": "Khoản tiền nào sau đây KHÔNG ĐƯỢC tính vào khối di sản thừa kế của người quá cố để lại?",
        "options": [
          "Tiền trúng thưởng xổ số (vé số mua trước khi chết, xổ sau khi chết).",
          "Tiền phúng điếu đám ma từ bạn bè, người thân.",
          "Tiền bồi thường bảo hiểm nhân thọ (người chết tự mua cho bản thân).",
          "Tiền gửi tiết kiệm ngân hàng phát sinh lãi sau khi chết."
        ],
        "correct": 1,
        "explanation": "• Tiền phúng điếu đám ma là tiền bạn bè, người thân gửi chia sẻ mất mát và hỗ trợ tang lễ sau khi người đó đã qua đời, không phải tài sản do người chết sở hữu khi còn sống nên không được tính vào khối di sản thừa kế (Điều 612 BLDS 2015)."
      },
      {
        "id": 3014,
        "hot": false,
        "text": "Tháng 11/2018, ông A bị bệnh nặng nguy kịch nên đã lập di chúc miệng (hợp pháp, có 2 người làm chứng) để lại toàn bộ 516 triệu đồng cho cháu nội là H. Đến tháng 2/2019, sức khỏe ông A hồi phục hoàn toàn. Tuy nhiên, đến tháng 4/2019, ông A đột ngột qua đời vì tai nạn. Vợ ông A và các con yêu cầu chia thừa kế theo pháp luật, nhưng H không đồng ý vì cho rằng mình có di chúc. Pháp luật sẽ giải quyết thế nào?",
        "options": [
          "H đúng, di chúc miệng được lập khi nguy kịch nên có hiệu lực vĩnh viễn.",
          "Vợ và các con ông A đúng, vì di chúc miệng mặc nhiên bị hủy bỏ sau 03 tháng kể từ lúc lập nếu người lập di chúc còn sống, minh mẫn. Di sản sẽ chia theo pháp luật.",
          "H đúng, nhưng H chỉ được nhận 1 nửa số tiền.",
          "Di chúc miệng luôn vô hiệu tại Việt Nam."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 2 Điều 629 BLDS 2015, sau 03 tháng kể từ thời điểm di chúc miệng mà người lập còn sống, minh mẫn, sáng suốt thì di chúc miệng mặc nhiên bị hủy bỏ. Ông A lập tháng 11/2018, đến tháng 2/2019 (đủ 3 tháng) hồi phục hoàn toàn nên di chúc đã bị hủy bỏ."
      },
      {
        "id": 3015,
        "hot": false,
        "text": "Theo Điều 621 BLDS, người có hành vi lừa dối, cưỡng ép hoặc giả mạo di chúc nhằm hưởng phần di sản trái với ý chí của người để lại di sản thì:",
        "options": [
          "Mặc nhiên bị tước quyền thừa kế trong mọi trường hợp.",
          "Vẫn được hưởng di sản thừa kế theo pháp luật nếu thuộc hàng thừa kế thứ nhất.",
          "Bị tước quyền, TRỪ trường hợp người để lại di sản đã biết hành vi đó nhưng vẫn lập di chúc cho họ hưởng.",
          "Chỉ bị tước quyền nếu hành vi đó cấu thành tội phạm hình sự."
        ],
        "correct": 2,
        "explanation": "• Theo khoản 2 Điều 621 BLDS 2015, người có hành vi lừa dối, cưỡng ép, giả mạo di chúc vẫn được hưởng di sản nếu người để lại di sản đã biết hành vi của người đó, nhưng vẫn cho họ hưởng di sản theo di chúc."
      },
      {
        "id": 3016,
        "hot": false,
        "text": "Vợ chồng ông Minh và bà Ngọc có tài sản chung là 628 triệu. Họ có 2 con chung là Trung và Nhân. Năm 2000, ông Minh và bà Ngọc ly thân. Ông Minh chung sống với bà Lệ. Anh Nhân (con ông Minh) kết hôn với Nhi và có nhận cháu Yến làm con nuôi hợp pháp. Ông Minh lập di chúc: Cho bà Ngọc 170 triệu, cho Nhân 144 triệu. Tháng 12/2020, anh Nhân chết. Tháng 2/2021, ông Minh chết. Nếu có tranh chấp, bà Ngọc được nhận TỔNG CỘNG bao nhiêu tiền từ ông Minh?",
        "options": [
          "170 triệu.",
          "242 triệu.",
          "314 triệu.",
          "218 triệu."
        ],
        "correct": 3,
        "explanation": "• Lưu ý: Đề gốc in nhầm phương án D là 206 triệu; đã hiệu đính thành 218 triệu để khớp đáp án chuẩn theo luật.\n1. Di sản của ông Minh: 628 / 2 = 314 triệu đồng.\n2. Anh Nhân chết trước ông Minh nên phần di chúc 144 triệu cho anh Nhân bị vô hiệu và đem ra chia theo pháp luật.\n3. Hàng thừa kế thứ nhất gồm 3 suất: bà Ngọc (vợ hợp pháp), Trung (con), và Yến (con nuôi hợp pháp của Nhân hưởng thế vị). Mỗi suất là 144 / 3 = 48 triệu đồng.\n4. Tổng cộng bà Ngọc nhận: 170 triệu (di chúc) + 48 triệu (pháp luật) = 218 triệu đồng."
      },
      {
        "id": 3017,
        "hot": false,
        "text": "Vợ chồng ông Vỹ, bà Vi có con là Cao, Nhi và Tiến. Năm 2019, anh Tiến kết hôn với chị Xuân và nhận bé Kim làm con nuôi hợp pháp. Ngày 5/4/2021, ông Vỹ và anh Tiến đi chung xe bị tai nạn giao thông tử vong cùng lúc. Di sản ông Vỹ là 150 triệu. Cháu Kim (con nuôi của Tiến) có được hưởng thừa kế thế vị từ ông Vỹ không?",
        "options": [
          "Có, vì Kim là con hợp pháp của Tiến, được thế vị thay phần Tiến.",
          "Không, vì Tiến chết cùng thời điểm với ông Vỹ nên không phát sinh quyền thế vị.",
          "Không, vì con nuôi của người con đẻ KHÔNG ĐƯỢC quyền thừa kế thế vị từ cha/mẹ của người nhận nuôi (không phải cháu ruột).",
          "Có, nhưng chỉ được hưởng 1/2 suất thế vị."
        ],
        "correct": 0,
        "explanation": "• Theo Điều 652 BLDS 2015, khi con (Tiến) chết cùng thời điểm với cha (ông Vỹ) thì con của Tiến được hưởng thừa kế thế vị. Con nuôi hợp pháp (bé Kim) có quyền và nghĩa vụ như con đẻ nên vẫn được hưởng thừa kế thế vị thay phần anh Tiến."
      },
      {
        "id": 3018,
        "hot": false,
        "text": "Ông Hạnh có 3 người con là Thân (bị kết án về hành vi xâm phạm tính mạng ông Hạnh), Tín (đã thành niên, có khả năng lao động) và Thạch 16 tuổi. Ngoài ra, Hạnh có 1 anh ruột là Sỹ. Hạnh có 900 triệu lập di chúc (hợp pháp) cho Sỹ 450 triệu, Thân 225 triệu và Tín 225 triệu. Nếu có tranh chấp, cháu Thạch (16 tuổi) sẽ nhận được bao nhiêu tiền theo quy định Thừa kế bắt buộc?",
        "options": [
          "150 triệu đồng.",
          "200 triệu đồng.",
          "300 triệu đồng.",
          "450 triệu đồng."
        ],
        "correct": 1,
        "explanation": "• Cháu Thạch (16 tuổi) là con chưa thành niên nên thuộc diện người thừa kế không phụ thuộc vào nội dung di chúc (Điều 644 BLDS 2015).\n• Theo cách tính của đề bài (3 con Thân, Tín, Thạch ở hàng 1): 1 suất thừa kế theo pháp luật = 900 / 3 = 300 triệu đồng.\n• Suất thừa kế bắt buộc của Thạch: 2/3 × 300 = 200 triệu đồng."
      },
      {
        "id": 3019,
        "hot": false,
        "text": "Tiếp nối dữ kiện Câu 18, để bù đủ tiền thừa kế bắt buộc cho Thạch, ông Sỹ (anh ruột, hưởng 450 triệu theo di chúc) sẽ bị trích đi bao nhiêu tiền?",
        "options": [
          "150 triệu đồng.",
          "100 triệu đồng.",
          "75 triệu đồng.",
          "50 triệu đồng."
        ],
        "correct": 1,
        "explanation": "• Những người hưởng di sản theo di chúc bị trích theo tỷ lệ tương ứng với phần di sản họ nhận. Ông Sỹ hưởng 450/900 = 50% di sản nên phải trích: (450/900) × 200 triệu = 100 triệu đồng."
      },
      {
        "id": 3020,
        "hot": false,
        "text": "Ông A có vợ là bà B. Tài sản chung của vợ chồng A và B là 1 tỷ đồng. Ông A sống chung như vợ chồng với chị C và có tài sản chung với chị C là 400 triệu đồng. Ông A bị tai nạn qua đời. Hãy xác định tổng di sản thừa kế của ông A?",
        "options": [
          "1,4 tỷ đồng.",
          "700 triệu đồng.",
          "600 triệu đồng.",
          "500 triệu đồng."
        ],
        "correct": 2,
        "explanation": "• Lưu ý: Đáp án C theo giáo trình áp dụng gộp tài sản chung.\n• Phần tài sản của ông A tạo lập với chị C là 400 / 2 = 200 triệu. Theo mẹo tính trong một số giáo trình (gộp 200 triệu phát sinh trong thời kỳ hôn nhân vào tài sản chung với bà B thành 1,2 tỷ rồi chia đôi): 1,2 tỷ / 2 = 600 triệu đồng. (Nếu tính độc lập 2 khối tài sản thì là 500 + 200 = 700 triệu đồng)."
      },
      {
        "id": 3021,
        "hot": false,
        "text": "A và B là vợ chồng hợp pháp. Ngày 1/2/2013 người chồng (A) bị tai nạn qua đời, trước đó người vợ đã quyết định trữ tinh trùng của chồng. 3 năm sau (2016), vợ thụ tinh trong ống nghiệm và sinh ra bé C. Bé C có được hưởng thừa kế di sản của ông A không?",
        "options": [
          "Có, vì C mang ADN của người cha.",
          "Không, vì luật quy định con sinh ra sau khi cha chết chỉ được hưởng nếu đã THÀNH THAI trước khi cha chết.",
          "Có, C được hưởng quyền thế vị.",
          "Tùy thuộc vào sự cho phép của ông bà nội."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 613 BLDS 2015, người thừa kế là cá nhân phải còn sống vào thời điểm mở thừa kế hoặc sinh ra và còn sống sau thời điểm mở thừa kế nhưng đã thành thai trước khi người để lại di sản chết. Bé C được thụ tinh năm 2016 (sau khi cha mất năm 2013) nên không được hưởng thừa kế."
      },
      {
        "id": 3022,
        "hot": false,
        "text": "Theo quy định của Bộ luật Lao động 2019, người lao động học nghề, tập nghề để làm việc cho người sử dụng lao động phải từ đủ bao nhiêu tuổi trở lên?",
        "options": [
          "Từ đủ 13 tuổi.",
          "Từ đủ 14 tuổi.",
          "Từ đủ 15 tuổi.",
          "Từ đủ 18 tuổi."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 1 Điều 61 Bộ luật Lao động 2019, người học nghề, tập nghề để làm việc cho người sử dụng lao động phải đủ 14 tuổi trở lên và có đủ sức khỏe phù hợp."
      },
      {
        "id": 3023,
        "hot": false,
        "text": "Giao kết hợp đồng lao động đối với người lao động làm công việc \"Giúp việc gia đình\" bắt buộc phải được thực hiện dưới hình thức nào?",
        "options": [
          "Lời nói.",
          "Văn bản (bất kể thời hạn hợp đồng).",
          "Hành vi.",
          "Lời nói nếu dưới 1 tháng, văn bản nếu từ 1 tháng trở lên."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 2 Điều 14 và khoản 1 Điều 162 BLLĐ 2019, hợp đồng lao động đối với người giúp việc gia đình bắt buộc phải giao kết bằng văn bản (bất kể thời hạn)."
      },
      {
        "id": 3024,
        "hot": false,
        "text": "Anh A là Chủ tịch Công đoàn cơ sở của Công ty X (nhiệm kỳ 1/12/2023 - 30/11/2025). Hợp đồng lao động (xác định thời hạn) của anh A với Công ty X hết hạn vào tháng 6/2024. Biết rằng trước đó A đã ký HĐLĐ xác định thời hạn 2 lần liên tiếp rồi. Công ty X yêu cầu A nghỉ việc vì luật cấm ký HĐLĐ xác định thời hạn lần thứ 3. Quyết định của Công ty X đúng hay sai?",
        "options": [
          "Đúng, vì luật lao động quy định chỉ ký tối đa 2 lần xác định thời hạn.",
          "Sai, vì A là thành viên ban lãnh đạo công đoàn trong nhiệm kỳ, công ty bắt buộc phải gia hạn HĐLĐ xác định thời hạn cho A đến hết nhiệm kỳ (30/11/2025).",
          "Đúng, vì HĐLĐ và chức vụ Công đoàn là 2 vấn đề độc lập.",
          "Sai, vì A đương nhiên được biên chế vào biên chế nhà nước."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 4 Điều 177 BLLĐ 2019, người lao động là thành viên ban lãnh đạo của tổ chức đại diện người lao động tại cơ sở đang trong nhiệm kỳ mà hết hạn HĐLĐ thì phải gia hạn hợp đồng lao động đã giao kết đến hết nhiệm kỳ (30/11/2025)."
      },
      {
        "id": 3025,
        "hot": false,
        "text": "Tình huống: NLĐ Thao đập phá tài sản của Công ty X gây thiệt hại 3 triệu đồng. Căn cứ vào Nội quy lao động, Giám đốc Công ty X ra quyết định xử lý kỷ luật anh Thao bằng hình thức: Kéo dài thời hạn nâng lương 6 tháng, ĐỒNG THỜI cách chức Tổ trưởng của anh Thao. Quyết định xử lý này là ĐÚNG hay SAI?",
        "options": [
          "Đúng, vì anh Thao phá hoại tài sản gây thiệt hại thực tế.",
          "Sai, vì pháp luật nghiêm cấm áp dụng NHIỀU hình thức xử lý kỷ luật đối với MỘT hành vi vi phạm.",
          "Đúng, vì Nội quy lao động của công ty cho phép.",
          "Sai, vì mức bồi thường quá cao."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 2 Điều 122 BLLĐ 2019, không được áp dụng nhiều hình thức xử lý kỷ luật lao động đối với một hành vi vi phạm kỷ luật lao động."
      },
      {
        "id": 3026,
        "hot": false,
        "text": "Trong thời gian thử việc, quyền đơn phương chấm dứt quan hệ lao động được pháp luật quy định như thế nào?",
        "options": [
          "Người lao động phải báo trước 3 ngày nếu muốn nghỉ.",
          "Người sử dụng lao động muốn cho nghỉ phải bồi thường nửa tháng lương.",
          "Mỗi bên có quyền hủy bỏ thỏa thuận thử việc mà KHÔNG CẦN báo trước và KHÔNG PHẢI bồi thường.",
          "Cả A và B đều đúng."
        ],
        "correct": 2,
        "explanation": "• Theo khoản 2 Điều 27 BLLĐ 2019, trong thời gian thử việc, mỗi bên có quyền hủy bỏ hợp đồng thử việc hoặc hợp đồng lao động đã giao kết mà không cần báo trước và không phải bồi thường."
      },
      {
        "id": 3027,
        "hot": false,
        "text": "Theo BLLĐ 2019, người lao động học nghề, tập nghề KHÔNG PHẢI hoàn trả chi phí đào tạo nghề cho người sử dụng lao động trong trường hợp nào?",
        "options": [
          "Bị sa thải do vi phạm kỷ luật.",
          "Tự ý bỏ việc không lý do trên 5 ngày.",
          "Đơn phương chấm dứt hợp đồng lao động ĐÚNG pháp luật.",
          "Đơn phương chấm dứt hợp đồng lao động TRÁI pháp luật."
        ],
        "correct": 2,
        "explanation": "• Theo Điều 40 và Điều 62 BLLĐ 2019, người lao động chỉ phải hoàn trả chi phí đào tạo khi đơn phương chấm dứt HĐLĐ trái pháp luật, bị sa thải hoặc tự ý bỏ việc. Nếu đơn phương chấm dứt HĐLĐ đúng pháp luật thì không phải hoàn trả."
      },
      {
        "id": 3028,
        "hot": false,
        "text": "Chị Vân làm nhiệm vụ báo cáo thu chi cho Công ty ABC. Đến nay, công ty đã nợ chị 03 tháng tiền lương không trả. Chị Vân nộp đơn nghỉ việc ngay lập tức không báo trước. Việc chị Vân nghỉ ngang là đúng hay sai pháp luật?",
        "options": [
          "Sai, vì hợp đồng xác định thời hạn bắt buộc phải báo trước 30 ngày.",
          "Sai, vì nghỉ ngang là đơn phương trái pháp luật.",
          "Đúng, vì theo BLLĐ 2019, NLĐ bị nợ lương, không trả lương đúng hạn được quyền đơn phương chấm dứt hợp đồng MÀ KHÔNG CẦN báo trước.",
          "Đúng, nhưng chị Vân sẽ không được chốt sổ BHXH."
        ],
        "correct": 2,
        "explanation": "• Theo điểm b khoản 2 Điều 35 BLLĐ 2019, người lao động có quyền đơn phương chấm dứt HĐLĐ không cần báo trước nếu không được trả đủ lương hoặc trả lương không đúng thời hạn."
      },
      {
        "id": 3029,
        "hot": false,
        "text": "Khi Nội quy lao động của doanh nghiệp (có 50 công nhân) được ban hành, để nội quy có hiệu lực pháp luật thì doanh nghiệp bắt buộc phải làm gì?",
        "options": [
          "Lấy chữ ký của toàn bộ 50 công nhân.",
          "Đăng ký tại Cơ quan quản lý nhà nước về lao động cấp tỉnh/huyện.",
          "Báo cáo với Bộ Lao động - Thương binh và Xã hội.",
          "Dán nội quy ở cổng công ty là đủ."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 118 và Điều 119 BLLĐ 2019, doanh nghiệp sử dụng từ 10 lao động trở lên bắt buộc phải ban hành nội quy lao động bằng văn bản và đăng ký tại cơ quan chuyên môn về lao động thuộc UBND cấp tỉnh (hoặc cấp huyện theo phân cấp)."
      },
      {
        "id": 3030,
        "hot": false,
        "text": "Phương pháp điều chỉnh đặc thù, mang tính chất \"xương sống\" của ngành Luật lao động là gì?",
        "options": [
          "Phương pháp mệnh lệnh - phục tùng.",
          "Phương pháp bình đẳng, thỏa thuận và phương pháp tác động xã hội (vai trò công đoàn).",
          "Phương pháp quyền uy công cộng.",
          "Phương pháp cưỡng chế hành chính."
        ],
        "correct": 1,
        "explanation": "• Ngành Luật Lao động điều chỉnh quan hệ lao động dựa trên bình đẳng, thỏa thuận (khi giao kết HĐLĐ, thương lượng) kết hợp với tác động xã hội (thông qua vai trò đại diện của Công đoàn)."
      },
      {
        "id": 3031,
        "hot": false,
        "text": "Mối quan hệ hôn nhân thực tế (nam và nữ chung sống với nhau như vợ chồng mà KHÔNG ĐĂNG KÝ KẾT HÔN) sẽ được pháp luật công nhận là vợ chồng hợp pháp nếu mối quan hệ đó được xác lập vào thời gian nào?",
        "options": [
          "Từ ngày 03/01/1987 đến 01/01/2001.",
          "Từ 01/01/2001 trở đi.",
          "Trước ngày 03/01/1987.",
          "Trước ngày 01/01/2015."
        ],
        "correct": 2,
        "explanation": "• Theo Nghị quyết 35/2000/QH10, quan hệ chung sống như vợ chồng không đăng ký kết hôn được công nhận là hôn nhân thực tế hợp pháp nếu xác lập trước ngày 03/01/1987."
      },
      {
        "id": 3032,
        "hot": false,
        "text": "Tình huống: A và B ly thân từ năm 2015 do mâu thuẫn. Đến năm 2021, A qua đời. Lúc này, tòa án vẫn chưa có quyết định ly hôn. Hỏi bà B có thuộc hàng thừa kế thứ nhất của ông A không?",
        "options": [
          "Không, vì hai người đã ly thân trên 5 năm.",
          "Có, ly thân chưa chấm dứt quan hệ hôn nhân nên bà B vẫn là vợ hợp pháp và thuộc hàng thừa kế thứ nhất.",
          "Không, bà B đương nhiên bị truất quyền thừa kế.",
          "Có, nhưng bà B chỉ được nhận một nửa suất."
        ],
        "correct": 1,
        "explanation": "• Pháp luật Việt Nam không quy định \"ly thân\" làm chấm dứt quan hệ hôn nhân. Vì chưa có bản án/quyết định ly hôn có hiệu lực nên bà B vẫn là vợ hợp pháp và thuộc hàng thừa kế thứ nhất của ông A."
      },
      {
        "id": 3033,
        "hot": false,
        "text": "Một người bị tạm giam 3 tháng để phục vụ điều tra. Sau đó, Tòa án xét xử và tuyên phạt người này 1 năm tù giam. Theo nguyên tắc thi hành án, người này còn phải chấp hành hình phạt ở trong tù bao lâu nữa?",
        "options": [
          "1 năm.",
          "9 tháng.",
          "15 tháng.",
          "Trả tự do ngay tại tòa."
        ],
        "correct": 1,
        "explanation": "• Theo Điều 38 BLHS 2015, thời gian tạm giữ, tạm giam được trừ vào thời hạn chấp hành hình phạt tù: 12 tháng - 3 tháng = 9 tháng."
      },
      {
        "id": 3034,
        "hot": false,
        "text": "Về nguyên tắc xử lý kỷ luật lao động, nhận định nào sau đây ĐÚNG?",
        "options": [
          "Người sử dụng lao động không cần chứng minh lỗi của người lao động nếu có camera ghi hình.",
          "Người lao động không bắt buộc phải có mặt tại phiên họp xử lý kỷ luật.",
          "Khi một người có nhiều hành vi vi phạm kỷ luật cùng lúc thì chỉ áp dụng hình thức kỷ luật cao nhất tương ứng với hành vi nặng nhất.",
          "Được phép xử lý kỷ luật lao động đối với người lao động nữ đang mang thai."
        ],
        "correct": 2,
        "explanation": "• Đúng theo khoản 3 Điều 122 BLLĐ 2019. (A sai vì phải chứng minh lỗi; B sai vì phải có mặt; D sai vì không được kỷ luật lao động nữ đang mang thai)."
      },
      {
        "id": 3035,
        "hot": false,
        "text": "Cá nhân mất Năng lực hành vi dân sự trong trường hợp nào?",
        "options": [
          "Bị bệnh tâm thần hoặc bệnh khác không thể nhận thức, làm chủ hành vi và bị Tòa án ra quyết định tuyên bố.",
          "Bị nghiện ma túy làm phá tán tài sản gia đình.",
          "Bị phạt tù chung thân.",
          "Trẻ em dưới 6 tuổi."
        ],
        "correct": 0,
        "explanation": "• Đúng theo khoản 1 Điều 22 BLDS 2015. (B là căn cứ hạn chế năng lực hành vi dân sự theo Điều 24)."
      },
      {
        "id": 3036,
        "hot": false,
        "text": "Theo Bộ luật Lao động 2019, người sử dụng lao động trả lương cho người lao động trong thời gian thử việc phải ít nhất bằng:",
        "options": [
          "70% mức lương của công việc đó.",
          "80% mức lương của công việc đó.",
          "85% mức lương của công việc đó.",
          "100% mức lương của công việc đó."
        ],
        "correct": 2,
        "explanation": "• Đúng theo quy định tại Điều 26 Bộ luật Lao động 2019."
      },
      {
        "id": 3037,
        "hot": false,
        "text": "Cơ quan có chức năng thực hành quyền công tố và kiểm sát hoạt động tư pháp ở Việt Nam là:",
        "options": [
          "Tòa án Nhân dân.",
          "Bộ Công an.",
          "Bộ Tư pháp.",
          "Viện kiểm sát Nhân dân."
        ],
        "correct": 3,
        "explanation": "• Đúng theo quy định tại Điều 107 Hiến pháp 2013."
      },
      {
        "id": 3038,
        "hot": false,
        "text": "Ông A và bà B có 3 con là C, D, E. Anh C có vợ là H, có con là X, Y. Năm 2019, anh C chết. Năm 2020, ông A lập di chúc cho bà B 200 triệu, C 100 triệu, D 300 triệu. Tháng 10/2020, ông A và anh D cùng điều khiển xe máy tử vong tại chỗ. Anh D có vợ K và con O. Hãy xác định phần di sản anh C nhận được? (Biết tài sản chung A, B là 1,2 tỷ).",
        "options": [
          "200 triệu đồng.",
          "100 triệu đồng.",
          "0 đồng.",
          "150 triệu đồng."
        ],
        "correct": 2,
        "explanation": "• Vì năm 2019 anh C đã chết trước ông A (tháng 10/2020) nên bản thân anh C không còn sống vào thời điểm mở thừa kế (Điều 613 BLDS 2015) → anh C nhận 0 đồng. (Phần 100 triệu là của 2 con X, Y hưởng thừa kế thế vị thay suất của C)."
      },
      {
        "id": 3039,
        "hot": false,
        "text": "Theo Bộ luật Dân sự 2015, thời hiệu để người thừa kế khởi kiện yêu cầu chia di sản đối với Động sản là:",
        "options": [
          "30 năm kể từ thời điểm mở thừa kế.",
          "10 năm kể từ thời điểm mở thừa kế.",
          "5 năm kể từ thời điểm mở thừa kế.",
          "Không có giới hạn."
        ],
        "correct": 1,
        "explanation": "• Theo khoản 1 Điều 623 BLDS 2015, thời hiệu yêu cầu chia di sản là 30 năm đối với bất động sản và 10 năm đối với động sản, kể từ thời điểm mở thừa kế."
      },
      {
        "id": 3040,
        "hot": false,
        "text": "Người lao động trong thời gian thử việc KHÔNG được hưởng quyền lợi nào sau đây theo Bộ luật Lao động và Luật Bảo hiểm xã hội?",
        "options": [
          "Tiền lương ít nhất 85%.",
          "Tham gia bảo hiểm xã hội bắt buộc.",
          "Hủy hợp đồng không cần báo trước.",
          "Nghỉ lễ, tết hưởng nguyên lương."
        ],
        "correct": 1,
        "explanation": "• Trong thời gian thử việc (khi ký hợp đồng thử việc riêng), người lao động không thuộc đối tượng bắt buộc tham gia bảo hiểm xã hội theo Luật Bảo hiểm xã hội."
      }
    ]
  }
];

// =========================================================================
// 2. TRẠNG THÁI ỨNG DỤNG & LOCALSTORAGE
// =========================================================================
const STORAGE_KEY = 'pldc_quiz_progress_v4';
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

let state = {
  currentView: 'dashboard', // 'dashboard' | 'quiz' | 'review'
  sessionType: 'module',    // 'module' | 'exam'
  quizMode: 'review_end',   // 'review_end' | 'instant'
  activeModuleId: null,
  activeExamId: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  flags: {},
  notes: {},              // Lưu ghi chú theo question.id
  isTimedExam: false,
  remainingSeconds: 0,
  timerInterval: null,
  isRetryWrongSession: false,
  reviewFilter: 'all',      // 'all' | 'wrong' | 'correct' | 'hot' | 'noted'
  progress: loadProgress()
};

let confirmCallback = null;

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch (e) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

// =========================================================================
// 3. TIỆN ÍCH CHUNG & ĐỒNG HỒ ĐẾM NGƯỢC
// =========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  const box = document.getElementById('quiz-timer-box');
  const display = document.getElementById('quiz-timer-display');
  if (!state.isTimedExam) {
    box.classList.add('hidden');
    box.classList.remove('inline-flex');
    return;
  }
  box.classList.remove('hidden');
  box.classList.add('inline-flex');
  display.textContent = formatTime(Math.max(0, state.remainingSeconds));
  if (state.remainingSeconds <= 300) {
    box.className = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-100 border border-red-500 text-red-800 font-mono text-sm font-extrabold animate-pulse';
  } else {
    box.className = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 border border-amber-400 text-red-900 font-mono text-sm font-extrabold';
  }
}

function startTimer(minutes) {
  stopTimer();
  state.isTimedExam = true;
  state.remainingSeconds = minutes * 60;
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.remainingSeconds -= 1;
    updateTimerDisplay();
    if (state.remainingSeconds <= 0) {
      stopTimer();
      alert('⏰ Hết giờ làm bài! Hệ thống sẽ tự động nộp bài và chuyển sang trang Review chi tiết.');
      finishAndReview();
    }
  }, 1000);
}

function switchView(viewName) {
  state.currentView = viewName;
  document.getElementById('view-dashboard').classList.toggle('hidden', viewName !== 'dashboard');
  document.getElementById('view-quiz').classList.toggle('hidden', viewName !== 'quiz');
  document.getElementById('view-review').classList.toggle('hidden', viewName !== 'review');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// 4. DASHBOARD RENDER (4 CHƯƠNG + PHẦN LUYỆN ĐỀ THI)
// =========================================================================
function setQuizMode(mode) {
  state.quizMode = mode;
  const btnEnd = document.getElementById('mode-review-end');
  const btnInst = document.getElementById('mode-instant');

  if (mode === 'review_end') {
    btnEnd.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-red-700 text-amber-50 shadow-sm';
    btnInst.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition text-stone-700 hover:text-red-800';
  } else {
    btnInst.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-red-700 text-amber-50 shadow-sm';
    btnEnd.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition text-stone-700 hover:text-red-800';
  }
}

function showDashboard() {
  stopTimer();
  renderDashboard();
  switchView('dashboard');
}

function handleHeaderHomeClick() {
  if (state.currentView === 'quiz') {
    confirmExitQuiz();
  } else {
    showDashboard();
  }
}

function renderDashboard() {
  const grid = document.getElementById('module-grid');
  grid.innerHTML = '';

  let doneCount = 0;
  let sumBestPercent = 0;

  const badgeColorMap = {
    red: 'bg-red-100 text-red-800 border-red-200',
    amber: 'bg-amber-100 text-amber-900 border-amber-300',
    orange: 'bg-orange-100 text-orange-900 border-orange-300',
    rose: 'bg-rose-100 text-rose-800 border-rose-200'
  };

  MODULES.forEach((mod) => {
    const totalQ = mod.questions.length;
    const hotQ = mod.questions.filter((q) => q.hot).length;
    const prog = state.progress[mod.id];

    if (prog && prog.attempts > 0) {
      doneCount++;
      sumBestPercent += prog.bestPercent;
    }

    const statusHtml = prog
      ? `<div class="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
           <span class="font-semibold text-emerald-800 flex items-center gap-1">
             <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
             </svg>
             Đã làm (${prog.attempts} lần)
           </span>
           <span class="font-bold text-emerald-700">Cao nhất: ${prog.bestPercent}% (${prog.bestCorrect}/${prog.total})</span>
         </div>`
      : `<div class="flex items-center justify-between text-xs bg-amber-50/50 border border-amber-200/80 rounded-lg px-3 py-2 text-stone-500">
           <span>Chưa làm chương này</span>
           <span class="font-semibold">--%</span>
         </div>`;

    const card = document.createElement('div');
    card.className = 'bg-white border border-amber-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-red-400 transition flex flex-col justify-between gap-4';
    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${badgeColorMap[mod.color] || badgeColorMap.red}">
            ${escapeHtml(mod.shortTitle)}
          </span>
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-semibold text-stone-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
              ${totalQ} câu
            </span>
            <span class="text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg">
              🔥 ${hotQ} bẫy đề
            </span>
          </div>
        </div>

        <h3 class="text-base font-bold text-stone-900 leading-snug">
          ${escapeHtml(mod.title)}
        </h3>

        ${statusHtml}
      </div>

      <div class="flex flex-col gap-2 pt-2 border-t border-amber-100">
        <button onclick="openSummaryModal(${mod.id})" class="w-full py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 transition flex items-center justify-center gap-1.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Tóm tắt Trọng tâm & Bẫy đề
        </button>
        <button onclick="startModule(${mod.id})" class="w-full py-2.5 px-4 rounded-xl text-sm font-bold text-amber-50 bg-red-700 hover:bg-red-800 shadow-sm transition active:scale-[0.99]">
          Bắt đầu ôn tập phần này →
        </button>
      </div>
    `;
    grid.appendChild(card);
  });

  document.getElementById('stat-modules-done').textContent = `${doneCount}/${MODULES.length}`;
  document.getElementById('stat-avg-score').textContent =
    doneCount > 0 ? `${Math.round(sumBestPercent / doneCount)}%` : '--%';

  renderExamGrid();
}

function renderExamGrid() {
  const examGrid = document.getElementById('exam-grid');
  if (!examGrid) return;
  examGrid.innerHTML = '';

  EXAMS.forEach((exam) => {
    const prog = state.progress[exam.id];
    const statusHtml = prog
      ? `<div class="flex items-center justify-between text-xs bg-amber-50 border border-amber-300 rounded-lg px-3 py-2">
           <span class="font-semibold text-red-900">Đã thi/luyện (${prog.attempts} lần)</span>
           <span class="font-bold text-red-700">Cao nhất: ${prog.bestPercent}% (${prog.bestCorrect}/${prog.total})</span>
         </div>`
      : `<div class="flex items-center justify-between text-xs bg-amber-50/50 border border-amber-200/80 rounded-lg px-3 py-2 text-stone-500">
           <span>Chưa làm đề này</span>
           <span class="font-semibold">--%</span>
         </div>`;

    const card = document.createElement('div');
    card.className = 'bg-white border-2 border-amber-300/80 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-red-500 transition flex flex-col justify-between gap-4';
    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-red-100 text-red-800 border border-red-200">
            ${escapeHtml(exam.shortTitle)}
          </span>
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-semibold text-stone-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
              ${exam.questions.length} câu
            </span>
            <span class="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-lg">
              ⏱ ${exam.durationMinutes} phút
            </span>
          </div>
        </div>

        <h3 class="text-base font-bold text-stone-900 leading-snug">
          ${escapeHtml(exam.title)}
        </h3>

        <p class="text-xs text-stone-600 leading-relaxed">
          ${escapeHtml(exam.description)}
        </p>

        ${statusHtml}
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-amber-100">
        <button onclick="startExam('${exam.id}', false)" class="w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold text-red-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition">
          📘 Luyện đề (Không giới hạn)
        </button>
        <button onclick="startExam('${exam.id}', true)" class="w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold text-amber-50 bg-red-700 hover:bg-red-800 shadow-sm transition active:scale-[0.99]">
          ⏱ Thi thử (${exam.durationMinutes} phút)
        </button>
      </div>
    `;
    examGrid.appendChild(card);
  });
}

// =========================================================================
// 5. MODAL TÓM TẮT TRỌNG TÂM & BẪY ĐỀ
// =========================================================================
function openSummaryModal(moduleId) {
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return;

  document.getElementById('summary-modal-title').textContent = `${mod.shortTitle}: ${mod.title}`;
  const body = document.getElementById('summary-modal-body');
  body.innerHTML = mod.summary
    .map(
      (item, idx) => `
      <div class="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/60 border border-amber-200">
        <span class="w-6 h-6 rounded-full bg-red-700 text-amber-100 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
        <p class="text-stone-800">${escapeHtml(item)}</p>
      </div>`
    )
    .join('');

  const startBtn = document.getElementById('summary-modal-start-btn');
  startBtn.onclick = () => {
    closeSummaryModal();
    startModule(moduleId);
  };

  document.getElementById('summary-modal').classList.remove('hidden');
}

function closeSummaryModal() {
  document.getElementById('summary-modal').classList.add('hidden');
}

// =========================================================================
// 6. LOGIC LÀM BÀI (ÔN TẬP & LUYỆN ĐỀ / THI THỬ)
// =========================================================================
function startModule(moduleId, customQuestions = null, isRetryWrong = false) {
  stopTimer();
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return;

  const shuffle = document.getElementById('opt-shuffle').checked;
  const hotOnly = document.getElementById('opt-hot-only').checked;

  let qList = customQuestions ? [...customQuestions] : [...mod.questions];
  if (!customQuestions && hotOnly) {
    qList = qList.filter((q) => q.hot);
  }
  if (shuffle) {
    qList = shuffleArray(qList);
  }

  state.sessionType = 'module';
  state.activeModuleId = moduleId;
  state.activeExamId = null;
  state.isTimedExam = false;
  state.questions = qList;
  state.currentIndex = 0;
  state.answers = {};
  state.flags = {};
  if (!isRetryWrong) state.notes = {};
  state.isRetryWrongSession = isRetryWrong;

  const titleSuffix = isRetryWrong
    ? ' (Làm lại các câu sai)'
    : hotOnly && !customQuestions
      ? ' (Chỉ câu Trọng tâm / Bẫy đề)'
      : '';

  document.getElementById('quiz-module-title').textContent = `${mod.shortTitle}: ${mod.title}${titleSuffix}`;
  document.getElementById('quiz-mode-badge').textContent =
    state.quizMode === 'instant' ? 'Chế độ: Xem đáp án ngay' : 'Chế độ: Làm hết rồi Review';

  updateTimerDisplay();
  renderQuizQuestion();
  renderQuestionMap();
  updateQuizProgress();
  switchView('quiz');
}

function startExam(examId, isTimed = false, customQuestions = null, isRetryWrong = false) {
  stopTimer();
  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) return;

  const shuffle = document.getElementById('opt-shuffle').checked;
  let qList = customQuestions ? [...customQuestions] : [...exam.questions];
  if (shuffle && !customQuestions) {
    qList = shuffleArray(qList);
  }

  state.sessionType = 'exam';
  state.activeExamId = examId;
  state.activeModuleId = null;
  state.questions = qList;
  state.currentIndex = 0;
  state.answers = {};
  state.flags = {};
  if (!isRetryWrong) state.notes = {};
  state.isRetryWrongSession = isRetryWrong;

  const titleSuffix = isRetryWrong ? ' (Làm lại câu sai)' : '';
  document.getElementById('quiz-module-title').textContent = `${exam.shortTitle}: ${exam.title}${titleSuffix}`;

  if (isTimed && !isRetryWrong) {
    state.quizMode = 'review_end'; // Thi thử luôn làm hết mới xem đáp án
    document.getElementById('quiz-mode-badge').textContent = `Thi thử: Giới hạn ${exam.durationMinutes} phút`;
    startTimer(exam.durationMinutes);
  } else {
    state.isTimedExam = false;
    document.getElementById('quiz-mode-badge').textContent = 'Luyện đề: Không giới hạn thời gian';
    updateTimerDisplay();
  }

  renderQuizQuestion();
  renderQuestionMap();
  updateQuizProgress();
  switchView('quiz');
}

function renderQuizQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;
  const userAns = state.answers[q.id];
  const isInstantLocked = state.quizMode === 'instant' && userAns !== undefined;

  document.getElementById('q-number-badge').textContent = `Câu ${state.currentIndex + 1} / ${total}`;
  document.getElementById('q-hot-badge').classList.toggle('hidden', !q.hot);
  document.getElementById('q-text').textContent = q.text;

  // Nút đánh dấu xem lại
  const isFlagged = !!state.flags[q.id];
  const flagBtn = document.getElementById('btn-flag-question');
  const flagText = document.getElementById('flag-text');

  if (isFlagged) {
    flagBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition bg-amber-200 text-red-950 border-amber-500';
    flagText.textContent = 'Đã đánh dấu';
  } else {
    flagBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition bg-white text-stone-600 border-amber-200 hover:bg-amber-50';
    flagText.textContent = 'Đánh dấu xem lại';
  }

  // 4 phương án A, B, C, D
  const optionsContainer = document.getElementById('q-options');
  optionsContainer.innerHTML = '';

  q.options.forEach((optText, idx) => {
    const isSelected = userAns === idx;
    let btnClass = 'w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3.5 ';
    let labelClass = 'w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ';

    if (isInstantLocked) {
      if (idx === q.correct) {
        btnClass += 'bg-emerald-50 border-emerald-500 text-emerald-950';
        labelClass += 'bg-emerald-600 text-white';
      } else if (isSelected && idx !== q.correct) {
        btnClass += 'bg-red-50 border-red-500 text-red-950';
        labelClass += 'bg-red-600 text-white';
      } else {
        btnClass += 'bg-stone-50 border-stone-200 text-stone-500 opacity-75';
        labelClass += 'bg-stone-200 text-stone-600';
      }
    } else {
      if (isSelected) {
        btnClass += 'bg-amber-50 border-red-600 text-red-950 shadow-sm';
        labelClass += 'bg-red-700 text-amber-100';
      } else {
        btnClass += 'bg-white border-amber-200/80 hover:border-amber-400 hover:bg-amber-50/40 text-stone-800';
        labelClass += 'bg-amber-100/80 text-red-900';
      }
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = btnClass;
    btn.disabled = isInstantLocked;
    btn.onclick = () => selectOption(q.id, idx);
    btn.innerHTML = `
      <span class="${labelClass}">${OPTION_LABELS[idx]}</span>
      <span class="text-sm sm:text-base leading-relaxed flex-1">${escapeHtml(optText)}</span>
    `;
    optionsContainer.appendChild(btn);
  });

  // Giải thích ngay (nếu đang ở chế độ instant và đã chọn)
  const expBox = document.getElementById('q-instant-explanation');
  if (isInstantLocked) {
    document.getElementById('q-instant-explanation-text').textContent = q.explanation;
    expBox.classList.remove('hidden');
  } else {
    expBox.classList.add('hidden');
  }

  // Hiển thị note đã lưu cho câu này
  const noteInput = document.getElementById('q-note-input');
  if (noteInput) {
    noteInput.value = state.notes[q.id] || '';
    document.getElementById('q-note-saved-badge').classList.toggle('hidden', !state.notes[q.id]);
  }

  document.getElementById('btn-prev-q').disabled = state.currentIndex === 0;
  document.getElementById('btn-next-q').disabled = state.currentIndex === total - 1;
}

function handleNoteInput(value) {
  const q = state.questions[state.currentIndex];
  const trimmed = value.trim();
  if (trimmed) {
    state.notes[q.id] = value;
  } else {
    delete state.notes[q.id];
  }
  document.getElementById('q-note-saved-badge').classList.toggle('hidden', !trimmed);
  renderQuestionMap();
}

function selectOption(questionId, optionIndex) {
  if (state.quizMode === 'instant' && state.answers[questionId] !== undefined) return;
  state.answers[questionId] = optionIndex;
  renderQuizQuestion();
  renderQuestionMap();
  updateQuizProgress();
}

function toggleFlagCurrent() {
  const q = state.questions[state.currentIndex];
  if (state.flags[q.id]) {
    delete state.flags[q.id];
  } else {
    state.flags[q.id] = true;
  }
  renderQuizQuestion();
  renderQuestionMap();
}

function navigateQuestion(delta) {
  const nextIdx = state.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < state.questions.length) {
    state.currentIndex = nextIdx;
    renderQuizQuestion();
    renderQuestionMap();
  }
}

function jumpToQuestion(idx) {
  state.currentIndex = idx;
  renderQuizQuestion();
  renderQuestionMap();
}

function renderQuestionMap() {
  const mapEl = document.getElementById('question-map');
  mapEl.innerHTML = '';

  const flaggedCount = Object.keys(state.flags).length;
  document.getElementById('qmap-flagged-count').textContent = `${flaggedCount} đánh dấu`;

  state.questions.forEach((q, idx) => {
    const userAns = state.answers[q.id];
    const isCurrent = idx === state.currentIndex;
    const isFlagged = !!state.flags[q.id];
    const hasNote = !!(state.notes[q.id] && state.notes[q.id].trim());

    let cls = 'h-10 rounded-lg text-xs font-bold transition flex items-center justify-center relative ';

    if (userAns !== undefined) {
      if (state.quizMode === 'instant') {
        cls += userAns === q.correct
          ? 'bg-emerald-600 text-white hover:bg-emerald-700 '
          : 'bg-red-600 text-white hover:bg-red-700 ';
      } else {
        cls += 'bg-red-700 text-amber-50 hover:bg-red-800 ';
      }
    } else {
      cls += 'bg-amber-50/70 text-stone-700 border border-amber-200 hover:bg-amber-100 ';
    }

    if (isFlagged) {
      cls += 'border-2 border-amber-500 ';
    }
    if (isCurrent) {
      cls += 'ring-2 ring-offset-2 ring-red-950 ';
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cls;
    btn.onclick = () => jumpToQuestion(idx);
    btn.innerHTML = `
      ${idx + 1}
      ${isFlagged ? '<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white"></span>' : ''}
      ${hasNote ? '<span class="absolute -bottom-1 -left-1 w-2.5 h-2.5 rounded-full bg-yellow-400 border border-red-800" title="Có ghi chú"></span>' : ''}
    `;
    mapEl.appendChild(btn);
  });
}

function updateQuizProgress() {
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
  document.getElementById('quiz-progress-text').textContent = `${answered} / ${total} câu`;
  document.getElementById('quiz-progress-bar').style.width = `${pct}%`;
}

function confirmExitQuiz() {
  openConfirmModal(
    'Rời khỏi phần đang làm?',
    'Tiến độ làm bài hiện tại của phiên này sẽ không được lưu nếu bạn chưa nộp bài. Bạn có chắc muốn quay về trang chủ không?',
    () => showDashboard()
  );
}

function attemptSubmitQuiz() {
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const unanswered = total - answered;

  if (unanswered > 0) {
    openConfirmModal(
      'Vẫn còn câu chưa chọn đáp án',
      `Bạn còn ${unanswered} câu chưa chọn đáp án (trong tổng số ${total} câu). Bạn có muốn nộp bài và xem Review chi tiết ngay bây giờ không?`,
      () => finishAndReview()
    );
  } else {
    finishAndReview();
  }
}

// =========================================================================
// 7. MÀN HÌNH REVIEW CHI TIẾT (CÓ HIỂN THỊ & LỌC NOTE)
// =========================================================================
function finishAndReview() {
  stopTimer();
  const isExam = state.sessionType === 'exam';
  const item = isExam
    ? EXAMS.find((e) => e.id === state.activeExamId)
    : MODULES.find((m) => m.id === state.activeModuleId);

  const total = state.questions.length;
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  state.questions.forEach((q) => {
    const ans = state.answers[q.id];
    if (ans === undefined) {
      unanswered++;
    } else if (ans === q.correct) {
      correct++;
    } else {
      wrong++;
    }
  });

  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  if (!state.isRetryWrongSession && total === item.questions.length) {
    const key = item.id;
    const prev = state.progress[key];
    if (!prev) {
      state.progress[key] = { bestPercent: percent, bestCorrect: correct, total, attempts: 1 };
    } else {
      prev.attempts += 1;
      if (percent >= prev.bestPercent) {
        prev.bestPercent = percent;
        prev.bestCorrect = correct;
        prev.total = total;
      }
    }
    saveProgress();
  }

  document.getElementById('review-module-title').textContent = `${item.shortTitle}: ${item.title}`;
  document.getElementById('rev-correct').textContent = correct;
  document.getElementById('rev-wrong').textContent = wrong;
  document.getElementById('rev-unanswered').textContent = unanswered;
  document.getElementById('rev-percent').textContent = `${percent}%`;

  const retryFullBtn = document.getElementById('btn-retry-full');
  if (retryFullBtn) {
    retryFullBtn.textContent = isExam ? 'Làm lại toàn bộ đề' : 'Làm lại toàn bộ chương';
  }

  const fbBox = document.getElementById('rev-feedback-box');
  const fbIcon = document.getElementById('rev-feedback-icon');
  const fbText = document.getElementById('rev-feedback-text');

  if (percent >= 90) {
    fbBox.className = 'rounded-xl p-4 border flex items-start gap-3 bg-emerald-50 border-emerald-200 text-emerald-900';
    fbIcon.textContent = '🏆';
    fbText.textContent = 'Xuất sắc! Bạn đã nắm rất chắc kiến thức và vượt qua hầu hết các bẫy đề.';
  } else if (percent >= 70) {
    fbBox.className = 'rounded-xl p-4 border flex items-start gap-3 bg-amber-50 border-amber-300 text-red-950';
    fbIcon.textContent = '👍';
    fbText.textContent = 'Khá tốt! Hãy lọc xem lại các câu SAI và các câu Có ghi chú bên dưới để ôn chắc hơn.';
  } else if (percent >= 50) {
    fbBox.className = 'rounded-xl p-4 border flex items-start gap-3 bg-amber-100/70 border-amber-400 text-amber-950';
    fbIcon.textContent = '📚';
    fbText.textContent = 'Đạt mức trung bình. Bạn nên đọc kỹ giải thích và bấm "Làm lại chỉ các câu đã sai".';
  } else {
    fbBox.className = 'rounded-xl p-4 border flex items-start gap-3 bg-red-50 border-red-300 text-red-900';
    fbIcon.textContent = '⚠️';
    fbText.textContent = 'Cần ôn tập lại kỹ hơn! Hãy đọc kỹ từng khung giải thích bên dưới rồi làm lại nhé.';
  }

  const wrongOrBlankCount = wrong + unanswered;
  const retryWrongBtn = document.getElementById('btn-retry-wrong');
  if (wrongOrBlankCount > 0) {
    retryWrongBtn.classList.remove('hidden');
    retryWrongBtn.textContent = `Làm lại chỉ các câu đã sai (${wrongOrBlankCount})`;
  } else {
    retryWrongBtn.classList.add('hidden');
  }

  state.reviewFilter = 'all';
  updateReviewFilterButtons();
  renderReviewList();
  switchView('review');
}

function setReviewFilter(filter) {
  state.reviewFilter = filter;
  updateReviewFilterButtons();
  renderReviewList();
}

function updateReviewFilterButtons() {
  document.querySelectorAll('.rev-filter-btn').forEach((btn) => {
    const f = btn.getAttribute('data-filter');
    if (f === state.reviewFilter) {
      btn.className = 'rev-filter-btn px-4 py-2 rounded-xl text-sm font-semibold transition bg-red-800 text-amber-50 shadow-sm';
    } else {
      btn.className = 'rev-filter-btn px-4 py-2 rounded-xl text-sm font-semibold transition bg-white text-stone-700 border border-amber-200 hover:bg-amber-50';
    }
  });
}

function renderReviewList() {
  const container = document.getElementById('review-list');
  container.innerHTML = '';

  const filtered = state.questions.filter((q) => {
    const ans = state.answers[q.id];
    const isCorrect = ans === q.correct;
    const hasNote = !!(state.notes[q.id] && state.notes[q.id].trim());
    if (state.reviewFilter === 'wrong') return !isCorrect;
    if (state.reviewFilter === 'correct') return isCorrect;
    if (state.reviewFilter === 'hot') return q.hot;
    if (state.reviewFilter === 'noted') return hasNote;
    return true;
  });

  document.getElementById('review-showing-count').textContent = `Đang hiển thị ${filtered.length} / ${state.questions.length} câu`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-white border border-amber-200 rounded-2xl p-8 text-center text-stone-500 text-sm">
        Không có câu hỏi nào thuộc bộ lọc này.
      </div>
    `;
    return;
  }

  filtered.forEach((q) => {
    const originalIdx = state.questions.findIndex((item) => item.id === q.id);
    const userAns = state.answers[q.id];
    const isCorrect = userAns === q.correct;
    const isBlank = userAns === undefined;
    const noteText = (state.notes[q.id] || '').trim();

    let statusBadge = '';
    if (isCorrect) {
      statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">✓ ĐÚNG</span>';
    } else if (isBlank) {
      statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-stone-200 text-stone-700 text-xs font-bold">• BỎ TRỐNG</span>';
    } else {
      statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-red-100 text-red-800 text-xs font-bold">✕ SAI</span>';
    }

    const optionsHtml = q.options
      .map((optText, idx) => {
        const isUserChoice = userAns === idx;
        const isRightChoice = idx === q.correct;

        let rowCls = 'p-3.5 rounded-xl border text-sm flex items-start gap-3 ';
        let badgeCls = 'w-6 h-6 rounded-md font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ';
        let rightIcon = '';

        if (isRightChoice) {
          rowCls += 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
          badgeCls += 'bg-emerald-600 text-white';
          rightIcon = '<span class="ml-auto text-emerald-700 font-bold text-xs shrink-0">✓ Đáp án đúng</span>';
        } else if (isUserChoice && !isRightChoice) {
          rowCls += 'bg-red-50 border-red-400 text-red-950 font-medium';
          badgeCls += 'bg-red-600 text-white';
          rightIcon = '<span class="ml-auto text-red-700 font-bold text-xs shrink-0">✕ Bạn chọn</span>';
        } else {
          rowCls += 'bg-stone-50/70 border-stone-200 text-stone-600';
          badgeCls += 'bg-stone-200 text-stone-600';
        }

        return `
          <div class="${rowCls}">
            <span class="${badgeCls}">${OPTION_LABELS[idx]}</span>
            <span class="flex-1 leading-relaxed">${escapeHtml(optText)}</span>
            ${rightIcon}
          </div>
        `;
      })
      .join('');

    const noteHtml = noteText
      ? `<div class="rounded-xl bg-yellow-50 border border-yellow-400 p-4 text-sm space-y-1">
           <div class="font-bold text-amber-950 flex items-center gap-1.5">
             🗒 Ghi chú của bạn khi làm bài
           </div>
           <p class="text-stone-800 whitespace-pre-line">${escapeHtml(noteText)}</p>
         </div>`
      : '';

    const card = document.createElement('div');
    card.className = 'bg-white border border-amber-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4';
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-2.5 py-1 rounded-lg bg-red-800 text-amber-100 text-xs font-bold">Câu ${originalIdx + 1}</span>
          ${statusBadge}
          ${q.hot ? '<span class="px-2.5 py-1 rounded-lg bg-amber-100 text-red-800 border border-amber-400 text-xs font-bold">🔥 TRỌNG TÂM / BẪY ĐỀ</span>' : ''}
          ${noteText ? '<span class="px-2.5 py-1 rounded-lg bg-yellow-100 text-amber-900 border border-yellow-400 text-xs font-bold">🗒 Có ghi chú</span>' : ''}
        </div>
      </div>

      <div class="text-base font-semibold text-stone-900 leading-relaxed">
        ${escapeHtml(q.text)}
      </div>

      <div class="space-y-2.5">
        ${optionsHtml}
      </div>

      ${noteHtml}

      <div class="rounded-xl bg-amber-50/70 border border-amber-300 p-4 text-sm space-y-1.5">
        <div class="font-bold text-red-900 flex items-center gap-1.5">
          <svg class="w-4 h-4 shrink-0 text-red-700" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Giải thích & Căn cứ pháp lý
        </div>
        <p class="text-stone-800 leading-relaxed whitespace-pre-line">${escapeHtml(q.explanation)}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function retryWrongQuestions() {
  const wrongList = state.questions.filter((q) => state.answers[q.id] !== q.correct);
  if (wrongList.length === 0) return;
  if (state.sessionType === 'exam') {
    startExam(state.activeExamId, false, wrongList, true);
  } else {
    startModule(state.activeModuleId, wrongList, true);
  }
}

function retryFullModule() {
  if (state.sessionType === 'exam') {
    startExam(state.activeExamId, state.isTimedExam, null, false);
  } else {
    startModule(state.activeModuleId, null, false);
  }
}

// =========================================================================
// 8. MODAL XÁC NHẬN & ĐẶT LẠI TIẾN ĐỘ
// =========================================================================
function openConfirmModal(title, message, onOk) {
  document.getElementById('confirm-modal-title').textContent = title;
  document.getElementById('confirm-modal-message').textContent = message;
  confirmCallback = onOk;
  document.getElementById('confirm-modal-ok').onclick = () => {
    const cb = confirmCallback;
    closeConfirmModal();
    if (cb) cb();
  };
  document.getElementById('confirm-modal').classList.remove('hidden');
}

function closeConfirmModal() {
  document.getElementById('confirm-modal').classList.add('hidden');
  confirmCallback = null;
}

function openResetModal() {
  openConfirmModal(
    'Đặt lại toàn bộ tiến độ ôn tập & luyện đề?',
    'Hành động này sẽ xóa điểm cao nhất và lịch sử đã làm của cả 4 chương và các đề thi trên trình duyệt này.',
    () => {
      state.progress = {};
      saveProgress();
      renderDashboard();
    }
  );
}

// Đóng modal khi bấm nền tối bên ngoài
document.getElementById('summary-modal').addEventListener('click', (e) => {
  if (e.target.id === 'summary-modal') closeSummaryModal();
});
document.getElementById('confirm-modal').addEventListener('click', (e) => {
  if (e.target.id === 'confirm-modal') closeConfirmModal();
});

// =========================================================================
// 9. CHẾ ĐỘ SÁNG / TỐI (XANH RÊU ĐẬM & VÀNG ĐẤT NHẸ)
// =========================================================================
const THEME_STORAGE_KEY = 'theme';

function applyTheme(theme) {
  const html = document.documentElement;
  const isDark = theme === 'dark';

  if (isDark) {
    html.setAttribute('data-theme', 'dark');
  } else {
    html.removeAttribute('data-theme');
  }

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.innerHTML = isDark ? '☀️ Chế độ sáng' : '🌙 Chế độ tối';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.title = isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
  }
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (e) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

// Áp dụng ngay theme đã lưu để tránh nháy màn hình khi tải trang
(function initTheme() {
  try {
    if (localStorage.getItem(THEME_STORAGE_KEY) === 'dark') {
      applyTheme('dark');
    }
  } catch (e) {}
})();

// Khởi tạo ứng dụng
window.addEventListener('DOMContentLoaded', () => {
  try {
    applyTheme(localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light');
  } catch (e) {
    applyTheme('light');
  }
  renderDashboard();
});