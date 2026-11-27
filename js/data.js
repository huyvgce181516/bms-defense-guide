window.BMS_GUIDE_DATA = {
  "kpis": [
    {
      "value": "127",
      "label": "Use Cases hoàn thành (3 Iteration)"
    },
    {
      "value": "1,086",
      "label": "Test case PASS 100% (1,086/1,086 · Report 5)"
    },
    {
      "value": "400",
      "label": "API Endpoints (69 Controllers)"
    },
    {
      "value": "68 / 40",
      "label": "Trang Web React / Màn Flutter"
    },
    {
      "value": "55",
      "label": "MongoDB Collections (2,219 docs)"
    },
    {
      "value": "6 Roles",
      "label": "Phân quyền RBAC tách biệt tuyệt đối"
    }
  ],
  "architecture": {
    "clients": [
      {
        "title": "Web Portal & Staff Workbench",
        "desc": "React 18.3 + Vite 5 + Bootstrap 5 (68 pages) · Port 3000"
      },
      {
        "title": "Patient Mobile App",
        "desc": "Flutter / Dart (40 screens) · Quét QR, đặt lịch, xem KQ"
      },
      {
        "title": "Thiết bị cảm biến IoT",
        "desc": "Gửi nhiệt độ/độ ẩm tủ bảo quản mẫu qua EMQX MQTT Broker"
      }
    ],
    "backend": [
      {
        "title": "1. BMS.Api (Presentation / Controllers)",
        "desc": "69 Controllers · 400 REST endpoints · JWT Auth & RBAC [Authorize]"
      },
      {
        "title": "2. BMS.Application (Business Logic)",
        "desc": "70 Services · Rule ISO 15189, Westgard IQC, CLSI, Queue 1:1, SePay"
      },
      {
        "title": "3. BMS.Infrastructure (Data & Integrations)",
        "desc": "55 Mongo Repositories · SMTP MailKit · MQTT Bridge · SePay Webhook"
      },
      {
        "title": "4. BMS.Core (Domain Model)",
        "desc": "53 Entities · Enums State Machine · RoleNames 6 vai trò"
      }
    ],
    "infra": [
      {
        "title": "MongoDB (BMS_Database)",
        "desc": "NoSQL linh hoạt · 55 collections · 2,219 documents thật · Unique indexes"
      },
      {
        "title": "SePay VietQR & SMTP Gmail",
        "desc": "Thanh toán QR đối soát webhook tự động + gửi OTP & thông báo email"
      },
      {
        "title": "Automated Test Suites",
        "desc": "33 C# check projects + 23 Web runner tests + Flutter tests"
      }
    ]
  },
  "stackCards": [
    {
      "title": "Backend, .NET 10 (C#) Layered Monolith",
      "tag": "Port 5000",
      "body": "Chạy 1 tiến trình API sạch gọn (KHÔNG dựng Microservices rườm rà), dùng Dependency Injection gọi thẳng giữa các tầng. Mật khẩu mã hóa BCrypt.Net-Next 4.2, xác thực JWT Bearer (HMAC-SHA256) + Google OAuth, có Swagger OpenAPI đầy đủ."
    },
    {
      "title": "Web & Mobile, React 18 (Vite 5) + Flutter",
      "tag": "Port 3000 + App",
      "body": "Web phục vụ cả Bệnh nhân (Cổng Portal) lẫn 5 vai trò nhân viên (Admin, Manager, Doctor, Lab, Lễ tân). Mobile Flutter phục vụ bệnh nhân đặt lịch, quét QR check-in, nhận thông báo và tải phiếu kết quả mọi lúc."
    },
    {
      "title": "Database & IoT, MongoDB + MQTT Bridge",
      "tag": "55 Collections",
      "body": "MongoDB lưu cực mượt các phiếu kết quả có số lượng chỉ số biến thiên theo từng gói xét nghiệm + lịch sử mẫu lồng nhau. Cảm biến tủ bảo quản kết nối thật qua MQTT (broker.emqx.io) ghi log và bắn cảnh báo vượt ngưỡng."
    }
  ],
  "benchmarks": [
    {
      "name": "VNPT LIS (vnlis.vn)",
      "strong": "Mạnh về tích hợp quy mô bệnh viện lớn, kết nối thẳng máy xét nghiệm (HIS/LIS) và hạ tầng y tế quốc gia.",
      "limit": "Cồng kềnh, chi phí & đội ngũ triển khai cao, quá sức với phòng khám xét nghiệm nhỏ độc lập.",
      "bms": "BMS học quy chuẩn luồng chỉ định & trả kết quả, nhưng đóng gói gọn nhẹ cho 1 phòng khám độc lập."
    },
    {
      "name": "EHIS LIS (ehis.vn)",
      "strong": "Giải pháp quản lý xét nghiệm trong hệ sinh thái quản lý bệnh viện tổng thể.",
      "limit": "Phụ thuộc hệ thống HIS đi kèm, khó triển khai tách lẻ với chi phí thấp.",
      "bms": "BMS gom trọn Đặt lịch + Tiếp đón + Khám chỉ định + Lab + Thanh toán trong 1 hệ thống thống nhất."
    },
    {
      "name": "OpenELIS Global",
      "strong": "Mã nguồn mở miễn phí license, rất mạnh về truy vết mẫu, QC và chuẩn ASTM/HL7/FHIR.",
      "limit": "Cần đội IT riêng cấu hình & bảo trì sâu, không có sẵn cổng bệnh nhân đặt lịch & thanh toán Việt Nam.",
      "bms": "BMS kế thừa tư duy chuỗi lưu giữ mẫu (chain-of-custody) & QC Westgard, bổ sung cổng bệnh nhân + VietQR."
    },
    {
      "name": "Diag (diag.vn)",
      "strong": "Trải nghiệm khách hàng xuất sắc: đặt lịch online, thanh toán số, xem kết quả trực tuyến.",
      "limit": "Là nền tảng dịch vụ nội bộ của chuỗi Diag, không bán phần mềm quản trị nội bộ cho phòng khám khác.",
      "bms": "BMS kết hợp cổng bệnh nhân thân thiện kiểu Diag + đầy đủ bàn làm việc nội bộ cho 5 vai trò nhân viên."
    }
  ],
  "scopeCards": [
    {
      "title": "BMS LÀM ĐƯỢC GÌ? (Trong phạm vi, In Scope)",
      "tag": "Đủ & Thật 100%",
      "tagClass": "tag-ok",
      "items": [
        "Kết nối khép kín 6 vai trò (Admin, Manager, Doctor, Lab, Lễ tân, Bệnh nhân) trên 1 cơ sở dữ liệu chung.",
        "Đặt lịch theo ca trực bác sĩ thật (giờ VN UTC+7), thanh toán SePay VietQR, Check-in QR & cấp số thứ tự atomic.",
        "Khám lâm sàng gắn mã ICD-10, tự tách ống máu chuẩn CLSI, truy vết vòng đời mẫu 1 chiều chuẩn ISO 15189.",
        "Nhập kết quả thủ công theo gói y lệnh, tự gắn cờ HIGH/LOW/CRITICAL, nội kiểm Westgard, trừ kho hóa chất, xuất PDF sau khi Bác sĩ ký duyệt.",
        "Thu thập nhiệt độ/độ ẩm tủ mẫu thật qua MQTT IoT, cảnh báo vượt ngưỡng, Audit Log và Backup/Restore."
      ]
    },
    {
      "title": "BMS KHÔNG LÀM GÌ? (Giới hạn trung thực, Out of Scope)",
      "tag": "Bắt buộc nhớ để không nói hớ",
      "tagClass": "tag-warn",
      "items": [
        "KHÔNG kết nối vật lý trực tiếp máy xét nghiệm (ASTM/HL7), KTV nhập kết quả đo thủ công có kiểm tra dải tham chiếu.",
        "KHÔNG tự động chẩn đoán bệnh, kê đơn thuốc hay thay thế quyết định chuyên môn của Bác sĩ.",
        "KHÔNG phải hệ thống Bệnh án điện tử (EMR) đã được Bộ Y tế cấp chứng nhận, chỉ tham khảo Thông tư 13/2025/TT-BYT để thiết kế.",
        "KHÔNG tích hợp cổng giám định BHYT quốc gia thật, tính toán miễn giảm nhóm BHYT dựa trên cấu hình nội bộ phòng khám.",
        "Chưa thực hiện UAT thực tế tại phòng khám thật (mới chạy 1,086 test case trên môi trường kiểm thử nội bộ)."
      ]
    }
  ],
  "mainFlow": [
    {
      "step": "Bước 1",
      "short": "Đặt gói & Thanh toán",
      "role": "Bệnh nhân",
      "account": "patient_tranvanan / Admin@123",
      "routes": [
        "/services",
        "/appointments/book",
        "/payments/checkout",
        "/appointments"
      ],
      "owners": "Phương Gia Lạc (UC37 Đặt lịch) · Võ Gia Huy (UC87 Thanh toán, UC38 Thông báo) · Nguyễn Tấn Phát (UC39 Xem lịch, UC85 Tính phí)",
      "plainStory": "Bệnh nhân vào danh mục gói xét nghiệm, chọn gói mình muốn (ví dụ Tổng phân tích tế bào máu CBC-01 hay Viêm gan B&C HEPA-01). Trang đặt lịch mặc định luôn ngày HÔM NAY theo giờ Việt Nam, tự ẩn mấy khung giờ đã trôi qua và hiện đúng những Bác sĩ đang có lịch trực thật trong ca đó. Đặt xong bấm Thanh toán qua mã SePay VietQR (hoặc thanh toán tại quầy). Lịch hẹn lập tức nhảy lên DÒNG #1 ở trang Lịch Khám Của Tôi kèm mã QR để lát ra quầy quét.",
      "actions": [
        "Vào /services -> bấm \"Đặt lịch\" ở gói xét nghiệm muốn làm.",
        "Chọn ngày (mặc định hôm nay), chọn ca Sáng/Chiều và khung giờ còn trống -> chọn Bác sĩ trực thật -> bấm \"Xác nhận đặt lịch\".",
        "Bấm \"Thanh toán\" để quét mã SePay VietQR -> Webhook tự xác nhận hóa đơn Paid & lịch hẹn chuyển Confirmed."
      ],
      "tech": [
        "API: POST /api/appointments · GET /api/appointments/slots · POST /api/payments/sepay/checkout",
        "DB Collections: appointments, invoices, payments, doctor_shifts, notifications",
        "Quy luật chống lỗi: Múi giờ chuẩn UTC+7, tiền tính 100% ở backend, sắp xếp CreatedAt DESC."
      ]
    },
    {
      "step": "Bước 2",
      "short": "Check-in & Cấp số Q",
      "role": "Lễ tân",
      "account": "recep_lananh / Admin@123",
      "routes": [
        "/receptionist/check-in",
        "/reception/queue",
        "/receptionist/create-patient"
      ],
      "owners": "Nguyễn Tấn Phát (UC46 Tiếp nhận) · Võ Gia Huy (UC45 Cấp số Q) · Lâm Gia Bảo (UC47 Quét QR) · Hứa Khánh Duy (UC43 Vãng lai)",
      "plainStory": "Bệnh nhân đến phòng khám đưa mã QR hoặc đọc tên/SĐT. Lễ tân vào màn Check-in (thấy ngay lịch mới đặt nằm trên cùng) rồi bấm nút \"Check-in\" (hoặc quét QR). Hệ thống tự động cấp 1 số thứ tự duy nhất kiểu Q-001, Q-002... (không bao giờ trùng dù nhiều quầy bấm cùng lúc) và tự đẩy bệnh nhân vào Hàng Đợi Chờ Khám trên màn hình Bác sĩ. Nếu khách vãng lai chưa đặt trước thì Lễ tân qua mục \"Khách vãng lai\" nhập CCCD 12 số để kiểm tra trùng hồ sơ trước khi tạo mới.",
      "actions": [
        "Ở /receptionist/check-in: bấm \"Check-in\" ngay dòng lịch hẹn (hoặc bật camera Quét QR Check-in).",
        "Hệ thống đổi trạng thái lịch sang CheckedIn và sinh phiếu hàng đợi Q-xxx.",
        "Vào /reception/queue để theo dõi danh sách STT (mới nhất lên đầu) hoặc gọi bệnh nhân vào phòng."
      ],
      "tech": [
        "API: POST /api/reception/checkin · POST /api/queue/issue · POST /api/walk-in/register",
        "DB Collections: queue_tickets (unique ux_queue_date_ticket), patients (unique ux_patients_cccd), appointments",
        "Quy luật chống lỗi: Q-001..Q-999 reset mỗi ngày giờ VN; gọi số ưu tiên STAT -> xen kẽ 1:1 Urgent/Routine."
      ]
    },
    {
      "step": "Bước 3",
      "short": "Khám & Chỉ định XN",
      "role": "Bác sĩ",
      "account": "dr_nguyenminh / Admin@123",
      "routes": [
        "/doctor/console",
        "/doctor/orders/create",
        "/doctor/emr"
      ],
      "owners": "Võ Gia Huy (UC53 Tạo chỉ định) · Nguyễn Tấn Phát (UC54-57 EMR) · Hứa Khánh Duy (UC82 Đánh giá lâm sàng)",
      "plainStory": "Bác sĩ ngồi ở Bàn Khám (/doctor/console), bấm \"Gọi Bệnh Nhân Tiếp Theo (F2)\" để mời người tiếp theo vào phòng. Sau khi hỏi bệnh và đo sinh hiệu (mạch, huyết áp, nhiệt độ, SpO2), Bác sĩ mở modal \"Chỉ Định Xét Nghiệm\". Gói bệnh nhân đã đặt/trả tiền trước được hệ thống TỰ ĐỘNG KHÓA sẵn để không bỏ sót; Bác sĩ chọn bắt buộc ít nhất 1 mã bệnh WHO ICD-10, kiểm tra xác nhận nhịn ăn 8h (nếu cần), rồi bấm \"Ký & Chuyển Xuống Phòng Lab\". Hệ thống tự động tách thành đúng các ống máu theo chuẩn CLSI (nắp tím EDTA, nắp đỏ/vàng Serum...) và bắn xuống Phòng Lab.",
      "actions": [
        "Ở /doctor/console: bấm \"Gọi Bệnh Nhân Tiếp Theo (F2)\".",
        "Vào /doctor/orders/create: bấm \"Chỉ định xét nghiệm\" -> nhập sinh hiệu, chọn mã ICD-10, xem trước ống máu tự tách.",
        "Bấm \"Ký & Chuyển Xuống Phòng Lab\" -> sinh TestOrder + các BloodSample trạng thái PendingCollection."
      ],
      "tech": [
        "API: POST /api/reception/call-next · POST /api/testorders · POST /api/medical-records",
        "DB Collections: test_orders, blood_samples, medical_records, audit_logs",
        "Quy luật chống lỗi: Huyết áp tâm thu > tâm trương >= 15 mmHg; đã chuyển Lab sẽ khóa 1 chiều (chỉ hủy được khi chưa lấy máu)."
      ]
    },
    {
      "step": "Bước 4",
      "short": "Lấy mẫu & Tiếp nhận Lab",
      "role": "KTV Lab",
      "account": "tech_quochung / Admin@123",
      "routes": [
        "/lab/queue",
        "/laboratory/checkinsample",
        "/laboratory/sample-list"
      ],
      "owners": "Võ Gia Huy (UC26 Hàng đợi Lab, UC66 Gom đợt) · Hứa Khánh Duy (UC72 Giờ lấy mẫu) · Phương Gia Lạc (UC73 Tiếp nhận mẫu) · Lâm Gia Bảo (UC71 In Barcode, UC76 Đánh giá mẫu)",
      "plainStory": "Ở Phòng Lab, KTV đi đúng menu đánh số 1 → 2 → 3 bên trái, không sợ lạc. Bước 1 vào Hàng Đợi (/lab/queue): ống mẫu Bác sĩ vừa chỉ định nổi ngay DÒNG #1 ở trạng thái \"Chờ lấy mẫu\". KTV lấy máu cho bệnh nhân rồi bấm nút \"Lấy Mẫu\" → hệ thống ghi lại chính xác giờ lấy, tên KTV và sinh mã vạch Barcode Code 128 dán lên ống. Bước 2 qua màn Tiếp Nhận Ống Mẫu (/laboratory/checkinsample): quét barcode, kiểm tra đủ 4 tiêu chí ISO 15189 (đúng tên/ID, ống nguyên vẹn, đúng chất chống đông, nhãn rõ) rồi xác nhận tiếp nhận vào phòng máy.",
      "actions": [
        "Menu 1 (/lab/queue): Dòng đầu tiên bấm \"Lấy Mẫu\" -> xác nhận lấy máu (trạng thái PendingCollection -> Collected).",
        "Menu 2 (/laboratory/checkinsample): Chọn ống mẫu -> bấm \"Đạt đủ cả 4 tiêu chí\" -> \"Xác nhận tiếp nhận\" (Received).",
        "Quay lại /lab/queue bấm \"Đang xét nghiệm\" (Testing) để bắt đầu phân tích mẫu trên máy."
      ],
      "tech": [
        "API: GET /api/lab/queue · PATCH /api/lab/samples/{id}/collect · POST /api/samples/checkin · PATCH /api/lab/samples/{id}/status",
        "DB Collections: blood_samples, specimen_histories, rfid_tracking_logs, sample_collection_lists",
        "Quy luật chống lỗi: Nếu máy đang dính cờ vi phạm nội kiểm Westgard 1:3s -> backend TỪ CHỐI chuyển sang Testing!"
      ]
    },
    {
      "step": "Bước 5",
      "short": "Nhập KQ & Gửi Bác sĩ",
      "role": "KTV Lab",
      "account": "tech_quochung / Admin@123",
      "routes": [
        "/laboratory/enter-test-results",
        "/laboratory/rerun-requests",
        "/laboratory/test-notes"
      ],
      "owners": "Phương Gia Lạc (UC78 Nhập KQ, UC88-91 Kho hóa chất) · Võ Gia Huy (UC79 Chạy lại, UC84 Ghi chú) · Hứa Khánh Duy (UC92 Dải tham chiếu)",
      "plainStory": "Ở /lab/queue, KTV bấm nút cam \"Nhập KQ\" trên ống mẫu đang xét nghiệm. Màn Nhập Kết Quả tự động tải đúng danh sách chỉ số theo gói bệnh nhân đã đặt (ví dụ gói Viêm gan B&C chỉ hiện HBsAg và Anti-HCV, không hiện bậy sang công thức máu). KTV gõ số đo từ máy hoặc chọn Âm tính/Dương tính; hệ thống lập tức đối chiếu với bảng dải tham chiếu sinh học để bật cờ Bình thường / Cao / Thấp / CRITICAL (Nguy hiểm). Nếu có chọn lô hóa chất sử dụng thì kho tự động trừ tồn kho. Xong bấm \"Ký Duyệt Kỹ Thuật & Gửi BS\". Lưu ý cực quan trọng: LÚC NÀY BỆNH NHÂN VẪN CHƯA THẤY KẾT QUẢ!",
      "actions": [
        "Nhập giá trị đo cho từng chỉ số (định lượng nhập số, định tính chọn Âm/Dương tính).",
        "(Tùy chọn) Chọn lô hóa chất sử dụng để hệ thống tự trừ tồn kho.",
        "Bấm \"Xem Trước (Preview)\" kiểm tra -> bấm \"Ký Duyệt Kỹ Thuật & Gửi BS\" (trạng thái WaitingReview)."
      ],
      "tech": [
        "API: POST /TestOrder/TestResult · GET /api/reference-intervals · POST /api/inventory/consume",
        "DB Collections: test_results, reference_intervals, reagents, inventory_transactions",
        "Quy luật chống lỗi: Có chỉ số CRITICAL -> bật còi báo động đỏ + đếm ngược TAT 15 phút + bắt buộc ghi biên bản gọi BS."
      ]
    },
    {
      "step": "Bước 6",
      "short": "Bác sĩ duyệt & Trả PDF",
      "role": "Bác sĩ → Bệnh nhân",
      "account": "dr_nguyenminh → patient_tranvanan",
      "routes": [
        "/doctor/console",
        "/patient/tracking",
        "/patient/test-history",
        "/results/export/:orderId"
      ],
      "owners": "Lâm Gia Bảo (UC81 Duyệt KQ) · Võ Gia Huy (UC74 Báo cáo, UC100 Xuất PDF) · Nguyễn Tấn Phát (UC80 Tiến trình) · Hứa Khánh Duy (UC95 Thông báo KQ, UC120 Lịch sử)",
      "plainStory": "Phiếu kết quả KTV vừa gửi lập tức hiện lên bảng \"Hàng Đợi Kết Quả Xét Nghiệm\" ngay dưới bàn khám của Bác sĩ. Bác sĩ bấm \"Thẩm Định\", đối chiếu tất cả chỉ số bất thường với bệnh cảnh bệnh nhân, nhập kết luận lâm sàng + lời khuyên điều trị + mã ICD-10 rồi bấm \"Ký số & Phát hành kết quả\". Đúng khoảnh khắc đó, hệ thống mở khóa kết quả (Approved), bắn thông báo về cho Bệnh nhân. Bệnh nhân mở Web hoặc App Flutter vào mục \"Tiến Trình & Kết Quả\" sẽ thấy đủ 6/6 bước hoàn tất (hiện đúng tên thật Bác sĩ, Điều dưỡng, KTV phụ trách từ DB) và bấm tải Phiếu Kết Quả PDF.",
      "actions": [
        "Bác sĩ (/doctor/console): Bấm \"Thẩm Định\" -> nhập kết luận lâm sàng & ICD-10 -> \"Ký số & Phát hành\".",
        "Bệnh nhân (/patient/tracking): Xem bảng tiến trình 6/6 bước hoàn tất với tên người phụ trách thật.",
        "Bệnh nhân (/patient/test-history hoặc nút Tải PDF): Xem chi tiết chỉ số & xuất file PDF."
      ],
      "tech": [
        "API: PUT /TestOrder/TestResult/{id}/approve · GET /api/tracking/{code} · GET /api/reports/{orderId}/export-pdf",
        "DB Collections: test_results (status=Approved), test_verifications, test_result_notifications, audit_logs",
        "Quy luật chống lỗi: Chặn IDOR bằng MayAccessPatientAsync, bệnh nhân A gọi API mã đơn bệnh nhân B bị chặn 403/404 ngay lập tức."
      ]
    }
  ],
  "aptStates": [
    {
      "code": "Pending (0)",
      "label": "Mới đặt / Chờ TT"
    },
    {
      "code": "Confirmed (1)",
      "label": "Đã TT / Xác nhận"
    },
    {
      "code": "CheckedIn (2)",
      "label": "Đã tiếp đón & có Q"
    },
    {
      "code": "InProgress (3)",
      "label": "Đang khám / Lấy mẫu"
    },
    {
      "code": "Completed (4)",
      "label": "Hoàn tất ca khám"
    }
  ],
  "sampleStates": [
    {
      "code": "PendingCollection",
      "label": "BS mới chỉ định"
    },
    {
      "code": "Collected",
      "label": "Đã lấy máu & dán mã"
    },
    {
      "code": "InTransit",
      "label": "Đang chuyển Lab"
    },
    {
      "code": "Received",
      "label": "Lab đã nhận (4 tiêu chí)"
    },
    {
      "code": "Processing / Testing",
      "label": "Đang phân tích máy"
    },
    {
      "code": "Completed",
      "label": "Hoàn tất phân tích"
    }
  ],
  "branches": [
    {
      "title": "Nhánh 1: Khách vãng lai chưa đặt trước + Khóa trùng CCCD",
      "tag": "UC43 · UC44 · ISO 15189",
      "tagClass": "tag-blue",
      "when": "Khi khách đi thẳng tới phòng khám mà chưa có tài khoản/lịch hẹn.",
      "how": "Lễ tân vào /receptionist/create-patient. Ngay khi gõ CCCD 12 số (hoặc SĐT/Email), hệ thống gọi API tra cứu DB trực tiếp. Nếu CCCD đã tồn tại -> hiện ngay thông tin bệnh nhân cũ để dùng lại hồ sơ, cấm tạo trùng (trả 409 MSG-ERR-REC-01, che CCCD kiểu ********0003). Mỗi CCCD/SĐT/Email gắn chặt 1-1 với đúng 1 bệnh nhân."
    },
    {
      "title": "Nhánh 2: Điều phối gọi số ưu tiên & Chống cấp trùng khi đông khách",
      "tag": "UC45 · Concurrency 60x",
      "tagClass": "tag-blue",
      "when": "Khi có ca cấp cứu (STAT), ca ưu tiên (người già/thai phụ, Urgent) và khách thường (Routine) cùng đợi.",
      "how": "Trong QueueOrdering.cs: STAT luôn được gọi đầu tiên; sau đó hệ thống xen kẽ đúng tỷ lệ 1:1 giữa Urgent và Routine (trong cùng nhóm ai đến trước gọi trước). Cấp số dùng atomic counter + unique index ux_queue_date_ticket, đã viết bài test bắn 60 request đồng thời ra đúng 60 số riêng biệt từ Q-001..Q-060, chạm Q-999 trả 409 chứ không bao giờ vỡ sang Q-1000."
    },
    {
      "title": "Nhánh 3: Mẫu máu bị lỗi (Tan máu / Đông cục / Thiếu thể tích) → Từ chối hoặc Chạy lại",
      "tag": "UC76 · UC79 · ISO 15189",
      "tagClass": "tag-warn",
      "when": "KTV phát hiện mẫu vỡ hồng cầu, đông dây, đục lipid nặng hoặc nghi ngờ máy chạy lệch.",
      "how": "Nếu lỗi ngay lúc nhận mẫu: KTV từ chối mẫu (Rejected) kèm lý do chuẩn để phòng lấy mẫu lấy lại. Nếu đang/đã chạy máy thấy bất thường: KTV bấm \"Hủy Kết Quả & Yêu Cầu Chạy Lại\" (UC79), chọn phương án chạy lại trên ống cũ (Re-run) hoặc lấy máu mới (Re-draw) -> trạng thái về RerunRequested rồi sang Testing đo lần 2, toàn bộ lịch sử được lưu vết Audit Log."
    },
    {
      "title": "Nhánh 4: Khóa máy xét nghiệm khi vi phạm Nội kiểm Westgard 1:3s",
      "tag": "UC111 tới 118 · Westgard IQC",
      "tagClass": "tag-danger",
      "when": "Đầu ca chạy mẫu nội kiểm IQC mà kết quả văng ra ngoài 3 độ lệch chuẩn (quy tắc từ chối 1:3s).",
      "how": "Hệ thống dựng cờ cảnh báo QC trên biểu đồ Levey-Jennings. Trong SamplesController.cs, khi KTV cố bấm chuyển mẫu sang chạy phân tích trên thiết bị đang bị cờ Westgard 1:3s -> backend CHẶN CỨNG không cho chạy cho tới khi Quản lý Lab (Manager) kiểm tra khắc phục và mở khóa QC."
    },
    {
      "title": "Nhánh 5: Phát hiện chỉ số Nguy hiểm sinh tồn (CRITICAL / Báo động đỏ)",
      "tag": "UC78 · UC92 · TAT < 15p",
      "tagClass": "tag-danger",
      "when": "Giá trị đo vượt ngưỡng sinh tồn (ví dụ Kali quá cao/thấp, đường huyết nguy kịch, tiểu cầu tụt sâu).",
      "how": "Màn Nhập Kết Quả lập tức bật banner đỏ \"BÁO ĐỘNG ĐỎ\", kích hoạt đồng hồ đếm ngược 15 phút (TAT < 15 phút) và KHÓA nút gửi kết quả. KTV bắt buộc phải: (1) tick xác nhận đã kiểm tra mẫu & chạy kiểm chứng lần 2, (2) ghi đầy đủ Biên bản cuộc gọi khẩn cấp cho Bác sĩ điều trị (tên BS, SĐT, giờ báo, nội dung trao đổi) thì mới được gửi."
    },
    {
      "title": "Nhánh 6: Giám sát nhiệt độ tủ lạnh bảo quản mẫu máu qua IoT MQTT",
      "tag": "UC103 tới 107 · EMQX MQTT",
      "tagClass": "tag-ok",
      "when": "Tủ bảo quản mẫu máu (chuẩn 2 tới 8°C) bị mở cửa lâu, mất điện làm nhiệt độ tăng hoặc cảm biến mất tín hiệu.",
      "how": "IotMqttBridgeHostedService chạy ngầm trên backend kết nối broker.emqx.io nhận dữ liệu nhiệt độ/độ ẩm thật, lưu vào iot_temperature_logs và đối chiếu ngưỡng do Manager/Admin cấu hình (UC105). Vượt ngưỡng hoặc mất kết nối -> ghi nhận sự cố iot_connection_outages và hiện cảnh báo gọn góc màn hình cho Lab/Manager xử lý mà không che mất nút thao tác."
    }
  ],
  "roles": [
    {
      "id": "Role 1 · Admin",
      "name": "Quản Trị Hệ Thống",
      "account": "admin_bms / Admin@123",
      "can": "Quản lý tài khoản nhân viên, phân quyền RBAC, danh mục master (gói XN, chỉ số, dải tham chiếu, phòng Lab, BHYT, kho), xem Audit Log, Backup/Restore DB, cấu hình ngưỡng IoT & xem doanh thu.",
      "cannot": "TUYỆT ĐỐI KHÔNG xem bệnh án, không kê chỉ định, không nhập hay duyệt kết quả xét nghiệm (tách bạch IT và Y khoa)."
    },
    {
      "id": "Role 2 · Doctor",
      "name": "Bác Sĩ Lâm Sàng",
      "account": "dr_nguyenminh / Admin@123",
      "can": "Gọi bệnh nhân từ hàng đợi (F2), khám sinh hiệu, lập bệnh án EMR, tạo chỉ định xét nghiệm gắn mã ICD-10, và THẨM ĐỊNH + KÝ DUYỆT PHÁT HÀNH KẾT QUẢ cuối cùng cho bệnh nhân.",
      "cannot": "Không tự lấy mẫu/chạy máy trong phòng Lab, không sửa danh mục giá/tài khoản hệ thống."
    },
    {
      "id": "Role 3 · Lab",
      "name": "Kỹ Thuật Viên Lab",
      "account": "tech_quochung / Admin@123",
      "can": "Xem hàng đợi mẫu, ghi nhận lấy máu, in barcode, gom đợt lấy mẫu, tiếp nhận ống mẫu (4 tiêu chí), đánh giá mẫu, chạy phân tích, nhập kết quả kỹ thuật, yêu cầu chạy lại, ghi chú mẫu, chạy nội kiểm QC.",
      "cannot": "KHÔNG được tự phát hành (publish) kết quả trực tiếp cho bệnh nhân, bắt buộc qua Bác sĩ ký duyệt."
    },
    {
      "id": "Role 4 · Receptionist",
      "name": "Lễ Tân Tiếp Đón",
      "account": "recep_lananh / Admin@123",
      "can": "Check-in lịch hẹn (mã hẹn/QR), tiếp đón & tạo hồ sơ khách vãng lai (kiểm tra trùng CCCD 12 số), cấp số thứ tự Q-001..Q-999, điều phối bảng gọi số, tra cứu danh bạ bệnh nhân.",
      "cannot": "KHÔNG xem được kết quả xét nghiệm hay bệnh án lâm sàng, không can thiệp vận hành phòng Lab."
    },
    {
      "id": "Role 5 · Patient",
      "name": "Bệnh Nhân",
      "account": "patient_tranvanan / Admin@123",
      "can": "Xem danh mục gói xét nghiệm, tự đặt lịch theo bác sĩ trực thật, thanh toán SePay VietQR, theo dõi tiến trình mẫu 6 bước, xem lịch sử xét nghiệm, tải phiếu kết quả PDF sau khi đã duyệt, gửi góp ý đánh giá.",
      "cannot": "CHỈ ĐƯỢC XEM DỮ LIỆU CỦA CHÍNH MÌNH, mọi API đều check MayAccessPatientAsync chống xem trộm (IDOR)."
    },
    {
      "id": "Role 6 · Manager",
      "name": "Quản Lý Phòng Lab",
      "account": "manager_lananh / Admin@123",
      "can": "Xếp lịch ca trực nhân sự, mở khóa cờ vi phạm QC Westgard, thẩm định kỹ thuật bổ sung, theo dõi thống kê TAT & báo cáo doanh thu, phản hồi góp ý bệnh nhân, giám sát kho & IoT.",
      "cannot": "Không thay Admin quản trị phân quyền/backup hệ thống; thẩm định kỹ thuật của Manager không thay thế chữ ký phát hành lâm sàng của Bác sĩ."
    }
  ],
  "members": [
    {
      "name": "Nguyễn Tấn Phát",
      "mssv": "CE171269",
      "email": "phatntce171269@fpt.edu.vn",
      "role": "Nhóm trưởng (Leader)",
      "uniqueUcCount": 31,
      "issueCount": 72,
      "reviewCount": 74,
      "modules": {
        "Backend": 31,
        "Web": 31,
        "Mobile": 8,
        "Other": 2
      },
      "pitch": "Phát là Leader, nắm khung phân quyền RBAC (Role), danh mục chỉ số xét nghiệm, bệnh án EMR, tiếp nhận bệnh nhân tại quầy, tính viện phí BHYT, quản lý lô chạy máy (Batch), cảnh báo vượt ngưỡng IoT, thống kê hiệu suất TAT và hệ thống theo dõi tiến trình 6 bước cho bệnh nhân.",
      "mustKnow": [
        "Giải thích tổng thể bài toán, phân công 5 người qua 3 Iteration và kiểm soát chất lượng chung (review 74 issues).",
        "Luồng Tiếp nhận bệnh nhân (UC46) + Tính phí/BHYT (UC85) + Theo dõi tiến trình 6 bước (UC80), người phụ trách lấy 100% tên thật từ DB.",
        "Quản lý Lô chạy máy (Batch A1/A2 dành cho IQC), hệ thống tạo/sửa QC Westgard (UC112-114), cảnh báo vi phạm ngưỡng IoT (UC106) và thống kê TAT (UC101)."
      ],
      "demoRoutes": [
        "/roles",
        "/criteria",
        "/receptionist/check-in",
        "/doctor/emr",
        "/laboratory/batches",
        "/patient/tracking",
        "/reports/tat",
        "/iot/alerts"
      ],
      "ucs": [
        {
          "uc": "UC03",
          "title": "Send OTP",
          "vi": "Gửi mã OTP xác thực 6 số qua email (MailKit SMTP) khi đăng ký hoặc xác minh danh tính.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-011",
            "I1-012",
            "I1-013"
          ]
        },
        {
          "uc": "UC08",
          "title": "View Account Information",
          "vi": "Xem thông tin cá nhân & hồ sơ bệnh nhân của chính tài khoản đang đăng nhập.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-026",
            "I1-027",
            "I1-028"
          ]
        },
        {
          "uc": "UC13",
          "title": "View Roles",
          "vi": "Admin xem danh sách các vai trò và quyền hạn trong hệ thống.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-041",
            "I1-042"
          ]
        },
        {
          "uc": "UC14",
          "title": "Create Roles",
          "vi": "Admin tạo vai trò mới theo khung RBAC.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-041",
            "I1-042"
          ]
        },
        {
          "uc": "UC15",
          "title": "Update Roles",
          "vi": "Admin chỉnh sửa thông tin/mô tả vai trò.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-041",
            "I1-042"
          ]
        },
        {
          "uc": "UC16",
          "title": "Delete Roles",
          "vi": "Admin xóa vai trò không còn sử dụng (chặn xóa các role hệ thống cốt lõi).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-041",
            "I1-042"
          ]
        },
        {
          "uc": "UC27",
          "title": "View Test Criteria",
          "vi": "Xem danh mục các chỉ số xét nghiệm (RBC, WBC, HGB, GLU, HBsAg, ALT...).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-056",
            "I1-057"
          ]
        },
        {
          "uc": "UC28",
          "title": "Create Test Criteria",
          "vi": "Admin thêm chỉ số xét nghiệm mới (đơn vị đo, loại định lượng/định tính).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-056",
            "I1-057"
          ]
        },
        {
          "uc": "UC29",
          "title": "Update Test Criteria",
          "vi": "Admin sửa thông tin chỉ số xét nghiệm.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-056",
            "I1-057"
          ]
        },
        {
          "uc": "UC30",
          "title": "Delete Test Criteria",
          "vi": "Admin xóa/ngừng dùng chỉ số xét nghiệm.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-056",
            "I1-057"
          ]
        },
        {
          "uc": "UC39",
          "title": "View Appointments",
          "vi": "Xem danh sách lịch hẹn (bệnh nhân chỉ thấy lịch của mình; lễ tân/bác sĩ/quản lý xem lịch phòng khám, mới nhất ở dòng #1).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-010",
            "I2-011",
            "I2-012"
          ]
        },
        {
          "uc": "UC46",
          "title": "Receive Patient",
          "vi": "Lễ tân tiếp nhận bệnh nhân đã đặt lịch tại quầy, chuyển lịch sang CheckedIn và đẩy sang hàng đợi Bác sĩ.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-025",
            "I2-026",
            "I2-027"
          ]
        },
        {
          "uc": "UC54",
          "title": "View Medical Records",
          "vi": "Bác sĩ/Quản lý xem bệnh án điện tử (EMR) lịch sử khám của bệnh nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-040",
            "I2-041"
          ]
        },
        {
          "uc": "UC55",
          "title": "Create Medical Records",
          "vi": "Bác sĩ tạo hồ sơ bệnh án khám lâm sàng mới (sinh hiệu, triệu chứng, chẩn đoán).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-040",
            "I2-041"
          ]
        },
        {
          "uc": "UC56",
          "title": "Update Medical Records",
          "vi": "Bác sĩ cập nhật thông tin chẩn đoán/kế hoạch điều trị trong bệnh án.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-040",
            "I2-041"
          ]
        },
        {
          "uc": "UC57",
          "title": "Delete Medical Records",
          "vi": "Xóa/lưu trữ bản ghi bệnh án theo quy định.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-040",
            "I2-041"
          ]
        },
        {
          "uc": "UC67",
          "title": "View Test Batch",
          "vi": "Xem danh sách lô xét nghiệm (Batch) và vị trí khay mẫu.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-055",
            "I2-056"
          ]
        },
        {
          "uc": "UC68",
          "title": "Create Test Batch",
          "vi": "Tạo lô chạy máy mới (dành sẵn vị trí A1/A2 cho mẫu nội kiểm IQC theo ISO 15189).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-055",
            "I2-056"
          ]
        },
        {
          "uc": "UC69",
          "title": "Update Test Batch",
          "vi": "Cập nhật trạng thái hoặc danh sách mẫu trong lô chạy.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-055",
            "I2-056"
          ]
        },
        {
          "uc": "UC70",
          "title": "Delete Test Batch",
          "vi": "Hủy lô chạy khi chưa hoàn tất.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-055",
            "I2-056",
            "I2-057"
          ]
        },
        {
          "uc": "UC75",
          "title": "Print Receipt",
          "vi": "In phiếu biên lai / hóa đơn xác nhận thanh toán cho bệnh nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-070",
            "I2-071",
            "I2-072"
          ]
        },
        {
          "uc": "UC80",
          "title": "Track Test Progress",
          "vi": "Bệnh nhân theo dõi tiến trình mẫu máu 6 bước theo thời gian thực kèm tên thật người phụ trách từng bước từ DB.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-001",
            "I3-002",
            "I3-003"
          ]
        },
        {
          "uc": "UC85",
          "title": "Calculate Fees",
          "vi": "Tự động tính tổng viện phí, áp dụng miễn giảm nhóm đối tượng BHYT/ưu tiên phía server.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-016",
            "I3-017",
            "I3-018"
          ]
        },
        {
          "uc": "UC93",
          "title": "Send Push Notifications",
          "vi": "Gửi thông báo đẩy/hệ thống tới bệnh nhân hoặc nhân viên theo sự kiện nghiệp vụ.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-031",
            "I3-032"
          ]
        },
        {
          "uc": "UC101",
          "title": "View TAT Statistics",
          "vi": "Quản lý/Admin xem thống kê thời gian trả kết quả (Turnaround Time, TAT) để đo hiệu suất phòng Lab.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-046",
            "I3-047"
          ]
        },
        {
          "uc": "UC106",
          "title": "Alert Threshold Violation",
          "vi": "Tự động phát cảnh báo ngay khi nhiệt độ vượt ngưỡng an toàn hoặc mất kết nối cảm biến.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-061",
            "I3-062"
          ]
        },
        {
          "uc": "UC112",
          "title": "Create QC System",
          "vi": "Tạo lô nội kiểm IQC hoặc nhập lượt chạy QC mới.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-076",
            "I3-077"
          ]
        },
        {
          "uc": "UC113",
          "title": "Update QC System",
          "vi": "Cập nhật thông số lô nội kiểm / xử lý trạng thái QC.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-076",
            "I3-077"
          ]
        },
        {
          "uc": "UC114",
          "title": "Delete QC System",
          "vi": "Xóa/đóng lô nội kiểm cũ.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-076",
            "I3-077"
          ]
        },
        {
          "uc": "UC115",
          "title": "View QC Flags",
          "vi": "Xem danh sách các cờ cảnh báo vi phạm quy tắc Westgard (1:3s, 2:2s...).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-079",
            "I3-080"
          ]
        },
        {
          "uc": "UC123",
          "title": "View Patient Feedback",
          "vi": "Xem đánh giá sao & góp ý của bệnh nhân theo từng gói dịch vụ (hỗ trợ chế độ ẩn danh).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-094",
            "I3-095"
          ]
        }
      ],
      "commits": {
        "total": 383,
        "be": 157,
        "web": 202,
        "mobile": 24
      },
      "raci": "Leader (D/R): Lập kế hoạch, Phân tích yêu cầu, Kiến trúc, DB/ERD, Testing & QA, BE/Web/Mobile (D/R)."
    },
    {
      "name": "Võ Gia Huy",
      "mssv": "CE181516",
      "email": "Huyvgce181516@fpt.edu.vn",
      "role": "Thành viên (Core Clinical & Payment Flow)",
      "uniqueUcCount": 16,
      "issueCount": 38,
      "reviewCount": 50,
      "modules": {
        "Backend": 16,
        "Web": 16,
        "Mobile": 6,
        "Other": 0
      },
      "pitch": "Huy nắm xương sống kết nối giữa 4 vai trò: Đăng ký & Đổi mật khẩu, Dashboard theo role, Thông báo lịch hẹn, Cấp số thứ tự Q-001..Q-999 & điều phối hàng đợi, Thanh toán SePay VietQR, Bác sĩ tạo chỉ định & tách ống CLSI, Hàng đợi Lab + Gom đợt lấy mẫu + Yêu cầu chạy lại + Ghi chú Lab, Sinh báo cáo & Xuất PDF kết quả, Cấu hình ngưỡng IoT, Xem QC Westgard và Báo cáo doanh thu.",
      "mustKnow": [
        "Thuật toán cấp số atomic Q-001..Q-999 (reset ngày giờ VN UTC+7) + luật gọi số STAT trước, sau đó xen kẽ 1:1 Urgent/Routine (đã test 60 request song song không trùng số).",
        "Luồng Bác sĩ tạo chỉ định (UC53): khóa gói bệnh nhân đã đặt, validate huyết áp chênh >= 15 mmHg, bắt buộc mã ICD-10, tự tách ống theo chuẩn CLSI, khóa 1 chiều sau khi chuyển Lab.",
        "Chặn xuất PDF (UC100) khi kết quả chưa được Bác sĩ ký duyệt (Approved) + chặn IDOR bệnh nhân xem trộm kết quả người khác; thanh toán SePay VietQR tự đối soát webhook (UC87)."
      ],
      "demoRoutes": [
        "/register",
        "/dashboard",
        "/reception/queue",
        "/doctor/orders/create",
        "/lab/queue",
        "/laboratory/sample-list",
        "/laboratory/rerun-requests",
        "/payments/checkout",
        "/qc/management",
        "/reports/revenue"
      ],
      "ucs": [
        {
          "uc": "UC02",
          "title": "Register Account",
          "vi": "Đăng ký tài khoản bệnh nhân mới (kiểm tra trùng email/username, mã hóa mật khẩu bằng BCrypt).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-008",
            "I1-009",
            "I1-010"
          ]
        },
        {
          "uc": "UC07",
          "title": "Change Password",
          "vi": "Đổi mật khẩu khi đang đăng nhập (bắt buộc nhập đúng mật khẩu cũ, hash mới bằng BCrypt).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-023",
            "I1-024",
            "I1-025"
          ]
        },
        {
          "uc": "UC12",
          "title": "View Role-Based Dashboard",
          "vi": "Bảng điều khiển tổng quan tự biến hình theo đúng vai trò (Admin / Manager / Doctor / Lab / Lễ tân).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-038",
            "I1-039"
          ]
        },
        {
          "uc": "UC26",
          "title": "View Lab Queue",
          "vi": "KTV Lab xem hàng đợi ống mẫu máu theo thứ tự mới nhất, lọc theo trạng thái & bấm thao tác.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-053",
            "I1-054"
          ]
        },
        {
          "uc": "UC38",
          "title": "Notify Appointment",
          "vi": "Gửi thông báo xác nhận đặt lịch, nhắc lịch hẹn và đồng bộ lên chuông thông báo Web/Mobile.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-007",
            "I2-008",
            "I2-009"
          ]
        },
        {
          "uc": "UC45",
          "title": "Assign Queue Number",
          "vi": "Cấp số thứ tự Q-001..Q-999 atomic (reset mỗi ngày giờ VN) & điều phối gọi số ưu tiên STAT -> xen kẽ 1:1 Urgent/Routine.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-022",
            "I2-023",
            "I2-024"
          ]
        },
        {
          "uc": "UC53",
          "title": "Create Test Order",
          "vi": "Bác sĩ khám sinh hiệu, bắt buộc gắn mã WHO ICD-10, giữ nguyên gói bệnh nhân đã đặt + bổ sung chỉ số -> tự tách ống máu CLSI & đẩy xuống Lab.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-037",
            "I2-038"
          ]
        },
        {
          "uc": "UC66",
          "title": "Create Sample List",
          "vi": "KTV gom danh sách bệnh nhân đã tiếp đón thành đợt lấy mẫu và chuẩn bị mã ống mẫu.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-052",
            "I2-053"
          ]
        },
        {
          "uc": "UC74",
          "title": "Generate Test Report",
          "vi": "Tổng hợp dữ liệu chỉ số đo, dải tham chiếu, cờ bất thường và kết luận bác sĩ thành báo cáo xét nghiệm chuẩn.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-067",
            "I2-068"
          ]
        },
        {
          "uc": "UC79",
          "title": "Request Sample Rerun",
          "vi": "KTV hủy kết quả nghi ngờ/lỗi mẫu và tạo yêu cầu chạy lại (Re-run trên ống cũ hoặc lấy máu mới Re-draw) kèm lý do chuyên môn.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-082",
            "I2-083"
          ]
        },
        {
          "uc": "UC84",
          "title": "Add Test Notes",
          "vi": "KTV ghi chú kỹ thuật trên ống mẫu (độ đục huyết thanh, cảnh báo máy, xử lý ly tâm...).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-013",
            "I3-014"
          ]
        },
        {
          "uc": "UC87",
          "title": "Process Payment",
          "vi": "Thanh toán viện phí qua SePay VietQR (tự động đối soát webhook ngân hàng) hoặc thanh toán tại quầy.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-022",
            "I3-023",
            "I3-024"
          ]
        },
        {
          "uc": "UC100",
          "title": "Export Test Results",
          "vi": "Xuất & tải phiếu kết quả xét nghiệm định dạng PDF (chỉ cho phép khi kết quả đã Approved + chống IDOR).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-043",
            "I3-044",
            "I3-045"
          ]
        },
        {
          "uc": "UC105",
          "title": "Configure Thresholds",
          "vi": "Cấu hình ngưỡng nhiệt độ/độ ẩm an toàn (VD: tủ lạnh máu 2 tới 8°C) cho từng thiết bị IoT.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-058",
            "I3-059"
          ]
        },
        {
          "uc": "UC111",
          "title": "View QC System",
          "vi": "Xem lô nội kiểm IQC, các lượt chạy kiểm chuẩn và biểu đồ Levey-Jennings đánh giá quy tắc Westgard.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-076",
            "I3-077"
          ]
        },
        {
          "uc": "UC122",
          "title": "View Revenue Report",
          "vi": "Admin/Manager xem báo cáo doanh thu thực tế từ các giao dịch đã thanh toán (settled payments).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-091",
            "I3-092"
          ]
        }
      ],
      "commits": {
        "total": 735,
        "be": 183,
        "web": 521,
        "mobile": 31
      },
      "raci": "UI/UX Design chính (D), Testing & QA chính (D), Luồng lõi BE/Web/Mobile (D/R), IoT & Demo (D)."
    },
    {
      "name": "Hứa Khánh Duy",
      "mssv": "CE180230",
      "email": "Duyhkce180230@fpt.edu.vn",
      "role": "Thành viên (Auth, Catalog, Walk-in & Specimen Lifecycle)",
      "uniqueUcCount": 23,
      "issueCount": 50,
      "reviewCount": 70,
      "modules": {
        "Backend": 21,
        "Web": 22,
        "Mobile": 7,
        "Other": 0
      },
      "pitch": "Duy nắm toàn bộ cổng vào & kiểm soát vòng đời mẫu: Đăng nhập/Quên mật khẩu, Trang chủ & tìm kiếm gói bệnh nhân, quản lý gói dịch vụ, tạo hồ sơ khách vãng lai (khóa CCCD 12 số), xếp lịch ca trực toàn viện, ghi nhận giờ lấy mẫu, cập nhật trạng thái mẫu 1 chiều (có chốt khóa Westgard 1:3s), đánh giá lâm sàng ICD-10, cấu hình dải tham chiếu sinh học, thu thập nhiệt độ IoT và truy vết lịch sử mẫu.",
      "mustKnow": [
        "Luồng Login JWT + Google OAuth (UC05) & Quên mật khẩu (UC10).",
        "Tạo hồ sơ khách vãng lai (UC43): chuẩn ISO 15189 không dùng họ tên làm khóa duy nhất, gắn unique index CCCD 12 số (trùng trả 409 MSG-ERR-REC-01, che CCCD ********xxxx).",
        "State machine chuyển trạng thái mẫu (UC77): chặn quay lùi và khóa chuyển sang Testing nếu máy đang vi phạm Westgard 1:3s; dải tham chiếu sinh học + ngưỡng Critical (UC92) & nhận nhiệt độ IoT qua MQTT (UC103)."
      ],
      "demoRoutes": [
        "/login",
        "/services",
        "/admin/packages",
        "/receptionist/create-patient",
        "/manage/schedule",
        "/lab/queue",
        "/laboratory/reference-intervals",
        "/iot/monitor",
        "/laboratory/specimens/history"
      ],
      "ucs": [
        {
          "uc": "UC05",
          "title": "Log In",
          "vi": "Đăng nhập bằng username/email + mật khẩu hoặc Google OAuth, cấp JWT Bearer + Refresh Token.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-017",
            "I1-018",
            "I1-019"
          ]
        },
        {
          "uc": "UC10",
          "title": "Forgot Password",
          "vi": "Gửi yêu cầu quên mật khẩu để nhận mã/link khôi phục qua email.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-032",
            "I1-033",
            "I1-034"
          ]
        },
        {
          "uc": "UC21",
          "title": "View Service Packages",
          "vi": "Xem danh mục gói dịch vụ xét nghiệm (giá, mã gói, chỉ số bên trong).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-047",
            "I1-048"
          ]
        },
        {
          "uc": "UC22",
          "title": "Create Service Packages",
          "vi": "Admin tạo gói dịch vụ xét nghiệm mới kèm danh sách chỉ số.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-047",
            "I1-048"
          ]
        },
        {
          "uc": "UC23",
          "title": "Update Service Packages",
          "vi": "Admin cập nhật giá, mô tả, chuẩn bị lấy mẫu của gói dịch vụ.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-047",
            "I1-048"
          ]
        },
        {
          "uc": "UC24",
          "title": "Delete Service Packages",
          "vi": "Admin ngừng kinh doanh / ẩn gói dịch vụ.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-047",
            "I1-048"
          ]
        },
        {
          "uc": "UC35",
          "title": "View Patient Homepage",
          "vi": "Trang chủ riêng cho bệnh nhân (xem nhanh gói phổ biến, lịch sắp tới, nút đặt lịch & tra KQ).",
          "iteration": "Iteration 1",
          "platforms": [
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-003",
            "I1-004"
          ]
        },
        {
          "uc": "UC36",
          "title": "Search Test Packages",
          "vi": "Tìm kiếm và lọc gói xét nghiệm theo từ khóa, chuyên khoa, khoảng giá.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-001",
            "I2-002",
            "I2-003"
          ]
        },
        {
          "uc": "UC43",
          "title": "Create Guest Profile",
          "vi": "Tạo hồ sơ bệnh nhân khách vãng lai (khóa unique CCCD 12 số, không dùng tên làm khóa, cấp mã PAT-yyMMdd-xxxx).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-016",
            "I2-017",
            "I2-018"
          ]
        },
        {
          "uc": "UC48",
          "title": "View Patient Information",
          "vi": "Tra cứu hồ sơ bệnh nhân theo mã PAT, CCCD, SĐT hoặc họ tên (có phân quyền, Admin không xem lâm sàng).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-031",
            "I2-032"
          ]
        },
        {
          "uc": "UC62",
          "title": "Create Shifts",
          "vi": "Quản lý xếp ca trực (Sáng/Chiều/Tối) gán Bác sĩ, KTV, Lễ tân vào phòng cụ thể.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-046",
            "I2-047"
          ]
        },
        {
          "uc": "UC63",
          "title": "Update Shifts",
          "vi": "Quản lý điều chỉnh ca trực nhân sự.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-046",
            "I2-047"
          ]
        },
        {
          "uc": "UC64",
          "title": "Delete Shifts",
          "vi": "Quản lý hủy ca trực.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-046",
            "I2-047"
          ]
        },
        {
          "uc": "UC72",
          "title": "Record Sample Time",
          "vi": "KTV bấm \"Lấy Mẫu\" ghi nhận thời điểm lấy máu chính xác, người lấy mẫu và chuyển trạng thái Collected.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-061",
            "I2-062"
          ]
        },
        {
          "uc": "UC77",
          "title": "Update Sample Status",
          "vi": "Chuyển trạng thái vòng đời mẫu theo State Machine 1 chiều (có chốt chặn khóa nếu máy đang vi phạm Westgard 1:3s).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-076",
            "I2-077"
          ]
        },
        {
          "uc": "UC82",
          "title": "Add Medical Assessment",
          "vi": "Bác sĩ ghi nhận đánh giá lâm sàng chuyên sâu gắn mã bệnh ICD-10 cho bệnh nhân.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-007",
            "I3-008"
          ]
        },
        {
          "uc": "UC92",
          "title": "Configure Reference Intervals",
          "vi": "Cấu hình dải tham chiếu sinh học (min/max theo giới tính, độ tuổi) và ngưỡng báo động đỏ Critical.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-028",
            "I3-029"
          ]
        },
        {
          "uc": "UC95",
          "title": "Notify Test Results",
          "vi": "Tự động thông báo ngay cho bệnh nhân khi Bác sĩ vừa ký duyệt kết quả xét nghiệm.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-037",
            "I3-038",
            "I3-039"
          ]
        },
        {
          "uc": "UC103",
          "title": "Collect Temperature",
          "vi": "Thu thập dữ liệu nhiệt độ tủ bảo quản mẫu máu realtime từ thiết bị cảm biến IoT qua MQTT.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-052",
            "I3-053"
          ]
        },
        {
          "uc": "UC108",
          "title": "Retrieve Specimen History",
          "vi": "Truy xuất toàn bộ lịch sử thao tác và người đụng vào từng ống mẫu máu.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-067",
            "I3-068"
          ]
        },
        {
          "uc": "UC109",
          "title": "View Sample Timeline",
          "vi": "Xem dòng thời gian trực quan từng mốc từ lúc chỉ định đến khi trả kết quả của mẫu máu.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-070",
            "I3-071"
          ]
        },
        {
          "uc": "UC119",
          "title": "View Biochemical Results",
          "vi": "Tra cứu nhanh kết quả sinh hóa/huyết học đã thực hiện cho Bác sĩ, KTV và Quản lý.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-084",
            "I3-085"
          ]
        },
        {
          "uc": "UC120",
          "title": "View Test History",
          "vi": "Bệnh nhân xem toàn bộ lịch sử các lần xét nghiệm trước đây để theo dõi bệnh mạn tính.",
          "iteration": "Iteration 3",
          "platforms": [
            "Mobile"
          ],
          "issues": [
            "I3-086"
          ]
        }
      ],
      "commits": {
        "total": 367,
        "be": 176,
        "web": 164,
        "mobile": 27
      },
      "raci": "Phân tích yêu cầu & Use Case (D), BE/Web/Mobile (D/R), IoT (D), Review kiến trúc & luồng (R)."
    },
    {
      "name": "Phương Gia Lạc",
      "mssv": "CE191059",
      "email": "lacpgce191059@gmail.com",
      "role": "Thành viên (Booking, Lab Bench, Inventory & Traceability)",
      "uniqueUcCount": 26,
      "issueCount": 57,
      "reviewCount": 40,
      "modules": {
        "Backend": 25,
        "Web": 25,
        "Mobile": 7,
        "Other": 0
      },
      "pitch": "Lạc nắm luồng đặt lịch & thao tác trực tiếp tại bàn Lab: Danh mục dịch vụ công khai, Đặt lịch khám theo ca trực bác sĩ thật, đăng ký khách vãng lai, xem/quản lý lịch trực, Tiếp nhận ống mẫu vào Lab (kiểm chuẩn 4 tiêu chí tiền phân tích), Nhập kết quả xét nghiệm (tự tính cờ HIGH/LOW/CRITICAL & trừ kho hóa chất), Quản lý kho hóa chất/vật tư, Hồ sơ chuyên môn KTV, Thẩm định kỹ thuật, Thu thập độ ẩm IoT và Truy vết nguồn gốc ống mẫu.",
      "mustKnow": [
        "Luồng Đặt lịch (UC37): giờ địa phương Việt Nam (UTC+7), khóa khung giờ đã trôi qua hôm nay, nạp bác sĩ trực thật từ bảng doctor_shifts.",
        "Tiếp nhận ống mẫu (UC73): bắt buộc kiểm chuẩn 4 tiêu chí (khớp ID, ống nguyên vẹn, đúng loại ống, đủ nhãn barcode) trước khi cho vào chạy máy.",
        "Nhập kết quả xét nghiệm (UC78): nạp đúng chỉ số theo gói/y lệnh từ DB (không hardcode CBC), tự gắn cờ báo động đỏ Critical + đếm ngược 15 phút + tự động trừ tồn kho lô hóa chất (UC88-91)."
      ],
      "demoRoutes": [
        "/services",
        "/appointments/book",
        "/laboratory/checkinsample",
        "/laboratory/enter-test-results",
        "/inventory",
        "/laboratory/lab-profiles",
        "/laboratory/verify-results",
        "/laboratory/trace"
      ],
      "ucs": [
        {
          "uc": "UC01",
          "title": "View Service Catalog",
          "vi": "Xem danh mục dịch vụ & gói xét nghiệm công khai (khách chưa đăng nhập cũng xem được giá, ống mẫu, thời gian trả KQ).",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-005",
            "I1-006",
            "I1-007"
          ]
        },
        {
          "uc": "UC06",
          "title": "Log Out",
          "vi": "Đăng xuất an toàn, thu hồi Refresh Token phía server và xóa token phía trình duyệt/app.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-020",
            "I1-021",
            "I1-022"
          ]
        },
        {
          "uc": "UC11",
          "title": "Reset Password",
          "vi": "Đặt lại mật khẩu mới sau khi xác thực OTP/token khôi phục hợp lệ.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-035",
            "I1-036",
            "I1-037"
          ]
        },
        {
          "uc": "UC25",
          "title": "View Doctor Schedule",
          "vi": "Xem lịch làm việc & ca trực của bác sĩ để bệnh nhân biết ai trực ca nào khi đặt lịch.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-050",
            "I1-051"
          ]
        },
        {
          "uc": "UC37",
          "title": "Book Appointment",
          "vi": "Bệnh nhân chọn gói -> chọn ngày (mặc định hôm nay theo giờ VN UTC+7), ca trực & bác sĩ thật trong DB -> đặt lịch.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-004",
            "I2-005",
            "I2-006"
          ]
        },
        {
          "uc": "UC44",
          "title": "Register Walk-in Patient",
          "vi": "Lễ tân tiếp đón khách tới trực tiếp không đặt trước: kiểm tra trùng CCCD/SĐT/Email theo thời gian thực -> tạo hồ sơ & cấp STT.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-019",
            "I2-020",
            "I2-021"
          ]
        },
        {
          "uc": "UC49",
          "title": "View Personal Schedule",
          "vi": "Nhân viên (Bác sĩ/KTV/Lễ tân) xem lịch ca trực cá nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-034",
            "I2-035"
          ]
        },
        {
          "uc": "UC50",
          "title": "Create Personal Schedule",
          "vi": "Đăng ký / thêm lịch làm việc cá nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-034",
            "I2-035"
          ]
        },
        {
          "uc": "UC51",
          "title": "Update Personal Schedule",
          "vi": "Cập nhật lịch làm việc cá nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-034",
            "I2-035"
          ]
        },
        {
          "uc": "UC52",
          "title": "Delete Personal Schedule",
          "vi": "Xóa lịch làm việc cá nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-034",
            "I2-035"
          ]
        },
        {
          "uc": "UC65",
          "title": "View Shifts",
          "vi": "Xem bảng phân công ca trực toàn viện hoặc cá nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-049",
            "I2-050"
          ]
        },
        {
          "uc": "UC73",
          "title": "Check In Sample",
          "vi": "KTV quét ống mẫu vào phòng Lab và tích xác nhận đủ 4 tiêu chí tiền phân tích (khớp ID, nguyên vẹn, đúng ống, đủ nhãn).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-064",
            "I2-065"
          ]
        },
        {
          "uc": "UC78",
          "title": "Enter Test Results",
          "vi": "KTV nhập kết quả đo định lượng/định tính theo đúng gói y lệnh, tự gắn cờ HIGH/LOW/CRITICAL, trừ kho hóa chất và gửi lên Bác sĩ.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-079",
            "I2-080"
          ]
        },
        {
          "uc": "UC83",
          "title": "Add Medical Notes",
          "vi": "Bác sĩ bổ sung ghi chú lâm sàng / dặn dò điều trị vào hồ sơ.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-010",
            "I3-011"
          ]
        },
        {
          "uc": "UC88",
          "title": "View Inventory",
          "vi": "Xem tồn kho hóa chất, vật tư y tế, số lô và hạn sử dụng.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-025",
            "I3-026"
          ]
        },
        {
          "uc": "UC89",
          "title": "Create Inventory",
          "vi": "Nhập lô hóa chất / vật tư mới vào kho.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-025",
            "I3-026"
          ]
        },
        {
          "uc": "UC90",
          "title": "Update Inventory",
          "vi": "Cập nhật tồn kho (và tự động trừ kho khi KTV chọn lô hóa chất lúc nhập kết quả).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-025",
            "I3-026"
          ]
        },
        {
          "uc": "UC91",
          "title": "Delete Inventory",
          "vi": "Xóa/thanh lý lô vật tư hết hạn.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-025",
            "I3-026"
          ]
        },
        {
          "uc": "UC96",
          "title": "View Lab Profiles",
          "vi": "Xem hồ sơ chuyên môn, chứng chỉ hành nghề của đội ngũ KTV phòng Lab.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-040",
            "I3-041"
          ]
        },
        {
          "uc": "UC97",
          "title": "Create Lab Profiles",
          "vi": "Tạo hồ sơ chuyên môn KTV mới.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-040",
            "I3-041"
          ]
        },
        {
          "uc": "UC98",
          "title": "Update Lab Profiles",
          "vi": "Cập nhật hồ sơ chuyên môn KTV.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-040",
            "I3-041"
          ]
        },
        {
          "uc": "UC99",
          "title": "Delete Lab Profiles",
          "vi": "Xóa hồ sơ chuyên môn KTV.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-040",
            "I3-041"
          ]
        },
        {
          "uc": "UC104",
          "title": "Collect Humidity",
          "vi": "Thu thập dữ liệu độ ẩm phòng Lab / kho hóa chất realtime qua MQTT.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-055",
            "I3-056"
          ]
        },
        {
          "uc": "UC110",
          "title": "Verify Test Results",
          "vi": "Quản lý Lab thực hiện thẩm định kỹ thuật bổ sung (kiểm tra tính hợp lý chỉ số/QC).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-073",
            "I3-074"
          ]
        },
        {
          "uc": "UC120",
          "title": "View Test History",
          "vi": "Bệnh nhân xem toàn bộ lịch sử các lần xét nghiệm trước đây để theo dõi bệnh mạn tính.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend"
          ],
          "issues": [
            "I3-087"
          ]
        },
        {
          "uc": "UC121",
          "title": "Trace Sample Origin",
          "vi": "Truy vết nguồn gốc ống mẫu (từ lịch hẹn nào, bác sĩ nào chỉ định, ai lấy mẫu, chạy lô nào, máy nào).",
          "iteration": "Iteration 3",
          "platforms": [
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-088",
            "I3-089"
          ]
        }
      ],
      "commits": {
        "total": 176,
        "be": 81,
        "web": 76,
        "mobile": 19
      },
      "raci": "Thiết kế Workflow chính (D), BE/Web/Mobile (D/R), IoT (D), Review yêu cầu, kiến trúc & DB (R)."
    },
    {
      "name": "Lâm Gia Bảo",
      "mssv": "CE180780",
      "email": "baolgce180780@fpt.edu.vn",
      "role": "Thành viên (Admin IAM, QR Check-in, Approval, Audit & Backup)",
      "uniqueUcCount": 33,
      "issueCount": 74,
      "reviewCount": 57,
      "modules": {
        "Backend": 33,
        "Web": 33,
        "Mobile": 8,
        "Other": 0
      },
      "pitch": "Bảo nắm nhóm quản trị, phê duyệt cuối & an toàn dữ liệu: Xác thực OTP, Cập nhật hồ sơ, Quản lý tài khoản nhân viên & gói XN & phòng Lab, Quản lý lịch hẹn + Quét QR Check-in, Đánh giá chất lượng mẫu (Validate Sample), Bác sĩ phê duyệt kết quả xét nghiệm cuối cùng, Sinh biên lai thanh toán, Nhật ký kiểm toán Audit Log, Nhật ký nhiệt độ IoT, Cờ vi phạm Westgard, Phản hồi/đánh giá của bệnh nhân và Sao lưu/Khôi phục MongoDB.",
      "mustKnow": [
        "Chốt chặn quan trọng nhất của bệnh viện, Phê duyệt kết quả (UC81): KTV nhập xong mới chỉ ở trạng thái chờ duyệt; chỉ khi Bác sĩ thẩm định lâm sàng & ký duyệt (Approved) thì bệnh nhân mới nhìn thấy KQ.",
        "Quét QR Check-in (UC47) & Đánh giá chất lượng mẫu tiền phân tích (UC76: loại mẫu vỡ hồng cầu, đông cục, đục lipid).",
        "Audit Log (UC102) ghi vết mọi hành động từ JWT thật, Feedback bệnh nhân có cơ chế ẩn danh + Admin muốn ẩn phải có sự đồng ý của bệnh nhân (UC124-126), và Backup/Restore dữ liệu (UC127)."
      ],
      "demoRoutes": [
        "/admin/user-management",
        "/admin/lab-rooms",
        "/receptionist/check-in",
        "/lab-user/validate-sample",
        "/doctor/console",
        "/laboratory/qc-flags",
        "/admin/audit-logs",
        "/feedback",
        "/admin/backup"
      ],
      "ucs": [
        {
          "uc": "UC04",
          "title": "Verify OTP",
          "vi": "Kiểm tra mã OTP người dùng nhập, giới hạn thời hạn và số lần thử sai.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-014",
            "I1-015",
            "I1-016"
          ]
        },
        {
          "uc": "UC09",
          "title": "Update Account Information",
          "vi": "Cập nhật họ tên, số điện thoại, ngày sinh, địa chỉ, nhóm máu cho tài khoản của mình.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I1-029",
            "I1-030",
            "I1-031"
          ]
        },
        {
          "uc": "UC17",
          "title": "View Employee Accounts",
          "vi": "Admin xem danh sách tài khoản nhân viên toàn phòng khám.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-044",
            "I1-045"
          ]
        },
        {
          "uc": "UC18",
          "title": "Create Employee Accounts",
          "vi": "Admin tạo tài khoản cho Bác sĩ, KTV Lab, Lễ tân, Quản lý.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-044",
            "I1-045"
          ]
        },
        {
          "uc": "UC19",
          "title": "Update Employee Accounts",
          "vi": "Admin cập nhật thông tin, phòng làm việc hoặc khóa/mở tài khoản nhân viên.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-044",
            "I1-045"
          ]
        },
        {
          "uc": "UC20",
          "title": "Delete Employee Accounts",
          "vi": "Admin vô hiệu hóa / xóa tài khoản nhân viên.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-044",
            "I1-045"
          ]
        },
        {
          "uc": "UC31",
          "title": "View Test Packages",
          "vi": "Xem cấu hình gói xét nghiệm gắn với bộ chỉ số và loại ống máu.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-059",
            "I1-060"
          ]
        },
        {
          "uc": "UC32",
          "title": "Create Test Packages",
          "vi": "Tạo gói xét nghiệm mới liên kết với bảng test_package_criteria.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-059",
            "I1-060"
          ]
        },
        {
          "uc": "UC33",
          "title": "Update Test Packages",
          "vi": "Cập nhật danh sách chỉ số hoặc thông số gói xét nghiệm.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-059",
            "I1-060"
          ]
        },
        {
          "uc": "UC34",
          "title": "Delete Test Packages",
          "vi": "Xóa/ẩn gói xét nghiệm.",
          "iteration": "Iteration 1",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I1-059",
            "I1-060"
          ]
        },
        {
          "uc": "UC40",
          "title": "Create Appointments",
          "vi": "Tạo lịch hẹn khám mới (bệnh nhân tự đặt hoặc lễ tân đặt hộ tại quầy).",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-013",
            "I2-014",
            "I2-015"
          ]
        },
        {
          "uc": "UC41",
          "title": "Update Appointments",
          "vi": "Đổi giờ / cập nhật trạng thái lịch hẹn.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-013",
            "I2-014",
            "I2-015"
          ]
        },
        {
          "uc": "UC42",
          "title": "Delete Appointments",
          "vi": "Hủy lịch hẹn khi chưa thực hiện khám/lấy mẫu.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-013",
            "I2-014",
            "I2-015"
          ]
        },
        {
          "uc": "UC47",
          "title": "Scan QR Check-in",
          "vi": "Quét mã QR trên phiếu hẹn (Web/Mobile) để Check-in tức thì không cần gõ mã tay.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I2-028",
            "I2-029",
            "I2-030"
          ]
        },
        {
          "uc": "UC58",
          "title": "View Lab Rooms",
          "vi": "Xem danh sách phòng xét nghiệm & phòng lấy mẫu.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-043",
            "I2-044"
          ]
        },
        {
          "uc": "UC59",
          "title": "Create Lab Rooms",
          "vi": "Admin thêm phòng xét nghiệm mới.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-043",
            "I2-044"
          ]
        },
        {
          "uc": "UC60",
          "title": "Update Lab Rooms",
          "vi": "Admin sửa thông tin/trạng thái phòng xét nghiệm.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-043",
            "I2-044"
          ]
        },
        {
          "uc": "UC61",
          "title": "Delete Lab Rooms",
          "vi": "Admin xóa/đóng phòng xét nghiệm.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-043",
            "I2-044"
          ]
        },
        {
          "uc": "UC71",
          "title": "Print Barcodes",
          "vi": "In nhãn mã vạch Barcode Code 128 dán lên từng ống máu để tránh nhầm bệnh nhân.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-058",
            "I2-059"
          ]
        },
        {
          "uc": "UC76",
          "title": "Validate Sample",
          "vi": "Đánh giá chất lượng mẫu tiền phân tích (tan máu, đông cục, đục lipid, thiếu thể tích) -> Chấp nhận hoặc Từ chối mẫu.",
          "iteration": "Iteration 2",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I2-073",
            "I2-074"
          ]
        },
        {
          "uc": "UC81",
          "title": "Approve Test Results",
          "vi": "Bác sĩ thẩm định lâm sàng, nhập kết luận + mã ICD-10 và ký số duyệt kết quả, lúc này bệnh nhân mới xem được KQ.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-004",
            "I3-005"
          ]
        },
        {
          "uc": "UC86",
          "title": "Generate Receipt",
          "vi": "Sinh mã hóa đơn & biên lai điện tử lưu vào collection invoices / payments.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-019",
            "I3-020",
            "I3-021"
          ]
        },
        {
          "uc": "UC94",
          "title": "View Notifications History",
          "vi": "Xem lịch sử thông báo đã nhận và đánh dấu đã đọc trên Web & Mobile.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web",
            "Mobile"
          ],
          "issues": [
            "I3-034",
            "I3-035",
            "I3-036"
          ]
        },
        {
          "uc": "UC102",
          "title": "View Audit Log",
          "vi": "Admin xem nhật ký kiểm toán không thể sửa xóa (ai, làm gì, lúc nào, đối tượng nào theo JWT thật).",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-049",
            "I3-050"
          ]
        },
        {
          "uc": "UC107",
          "title": "View Temperature Logs",
          "vi": "Tra cứu lịch sử biểu đồ nhiệt độ/độ ẩm phục vụ kiểm tra chất lượng ISO 15189.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-064",
            "I3-065"
          ]
        },
        {
          "uc": "UC116",
          "title": "Create QC Flags",
          "vi": "Ghi nhận cờ cảnh báo vi phạm QC.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-079",
            "I3-080"
          ]
        },
        {
          "uc": "UC117",
          "title": "Update QC Flags",
          "vi": "Quản lý xử lý khắc phục và mở khóa cờ vi phạm QC.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-079",
            "I3-080"
          ]
        },
        {
          "uc": "UC118",
          "title": "Delete QC Flags",
          "vi": "Đóng/xóa cờ cảnh báo QC sau khi hoàn tất khắc phục.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-079",
            "I3-080",
            "I3-082"
          ]
        },
        {
          "uc": "UC119",
          "title": "View Biochemical Results",
          "vi": "Tra cứu nhanh kết quả sinh hóa/huyết học đã thực hiện cho Bác sĩ, KTV và Quản lý.",
          "iteration": "Iteration 3",
          "platforms": [
            "Web"
          ],
          "issues": [
            "I3-083"
          ]
        },
        {
          "uc": "UC124",
          "title": "Create Patient Feedback",
          "vi": "Bệnh nhân đã hoàn tất xét nghiệm gửi đánh giá sao và góp ý dịch vụ.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-094",
            "I3-095"
          ]
        },
        {
          "uc": "UC125",
          "title": "Update Patient Feedback",
          "vi": "Bệnh nhân sửa góp ý của mình hoặc Quản lý gửi phản hồi chính thức.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-094",
            "I3-095"
          ]
        },
        {
          "uc": "UC126",
          "title": "Delete Patient Feedback",
          "vi": "Bệnh nhân tự xóa góp ý của mình; Admin muốn ẩn phải gửi yêu cầu và được bệnh nhân đồng ý.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-094",
            "I3-095"
          ]
        },
        {
          "uc": "UC127",
          "title": "Backup and Restore Data",
          "vi": "Admin tạo bản sao lưu dữ liệu MongoDB có kiểm tra toàn vẹn và khôi phục khi cần.",
          "iteration": "Iteration 3",
          "platforms": [
            "Backend",
            "Web"
          ],
          "issues": [
            "I3-097",
            "I3-098"
          ]
        }
      ],
      "commits": {
        "total": 141,
        "be": 58,
        "web": 70,
        "mobile": 13
      },
      "raci": "Thiết kế Kiến trúc (D), Review DB/ERD (R), BE/Web/Mobile (D/R), IoT & Deployment (D)."
    }
  ],
  "standards": [
    {
      "code": "ISO 15189:2022 & TCVN ISO 15189:2025",
      "group": "Chất lượng Phòng xét nghiệm Y khoa",
      "applied": "Áp dụng xuyên suốt vòng đời mẫu: mã định danh duy nhất (không dùng họ tên làm khóa), tem Barcode Code 128, kiểm chuẩn 4 tiêu chí tiếp nhận ống mẫu, khay Batch dành sẵn A1/A2 cho nội kiểm IQC, khóa máy khi vi phạm Westgard 1:3s, ghi nhận đầy đủ tên người phụ trách & Audit Log từ JWT."
    },
    {
      "code": "CLSI Order of Draw & WHO ICD-10",
      "group": "Nghiệp vụ Lâm sàng & Lấy mẫu",
      "applied": "Tự động gom các xét nghiệm trong phiếu chỉ định theo đúng loại ống/chất chống đông (Nắp tím K2-EDTA, Nắp đỏ/vàng Serum, Nắp xanh dương Citrate). Bắt buộc Bác sĩ gắn tối thiểu 1 mã bệnh chuẩn quốc tế WHO ICD-10 khi tạo chỉ định và khi kết luận kết quả."
    },
    {
      "code": "OWASP ASVS 5.0.0",
      "group": "An toàn & Bảo mật Ứng dụng",
      "applied": "Mật khẩu hash BCrypt (không lưu plaintext), JWT Bearer + Refresh Token có thu hồi khi logout, phân quyền chặt 6 role bằng hằng số RoleNames, chặn IDOR ở toàn bộ API bệnh nhân, ẩn CCCD trong thông báo lỗi (********xxxx), không tin userId/giá tiền do client gửi lên."
    },
    {
      "code": "ISO/IEC 25010:2023 · 29148:2018 · UML 2.5.1 · Scrum",
      "group": "Quy chuẩn Kỹ thuật Phần mềm",
      "applied": "Đánh giá chất lượng theo 25010, truy vết 127 Use Cases qua 291 backlog items & 3 Iteration Scrum (có PR + Reviewer bắt buộc cho từng chức năng), vẽ đủ sơ đồ Use Case, Sequence, Activity, Class, State và Deployment chuẩn UML 2.5.1."
    },
    {
      "code": "Luật KCB 15/2023/QH15 & NĐ 96/2023/ND-CP",
      "group": "Pháp lý Y tế Việt Nam",
      "applied": "Phân rõ trách nhiệm chuyên môn giữa KTV Lab (nhập kỹ thuật) và Bác sĩ (thẩm định & ký phát hành kết quả). Hệ thống chỉ hỗ trợ điều phối quy trình, không tự động chẩn đoán hay kê đơn thay Bác sĩ."
    },
    {
      "code": "Luật BVDLCN 91/2025 · NĐ 102/2025 · TT 13/2025/TT-BYT",
      "group": "Bảo vệ Dữ liệu Cá nhân & Y tế",
      "applied": "Dữ liệu y tế nhạy cảm chỉ hiển thị đúng chủ sở hữu hoặc nhân viên đúng vai trò. Góp ý bệnh nhân hỗ trợ ẩn danh (che tên/SĐT/email với người ngoài); Admin muốn ẩn góp ý phải có sự đồng ý của bệnh nhân. Tham khảo TT 13/2025/TT-BYT làm định hướng EMR."
    }
  ],
  "testKpis": [
    {
      "value": "1,086",
      "label": "Tổng Test Case đã chạy (Report 5)"
    },
    {
      "value": "100%",
      "label": "Tỷ lệ PASS (0 lỗi, 0 bỏ sót)"
    },
    {
      "value": "920",
      "label": "Unit & Validation Cases"
    },
    {
      "value": "99",
      "label": "Component, HTTP & Browser"
    },
    {
      "value": "67",
      "label": "MongoDB Integration thật"
    },
    {
      "value": "18 + 23",
      "label": "BE Regression Suites + Web Tests"
    }
  ],
  "qas": [
    {
      "topic": "Kiến trúc & DB",
      "q": "1. Hệ thống các em dùng Microservices hay Monolith? Tại sao chọn kiến trúc này?",
      "a": [
        "Hệ thống dùng kiến trúc MVC 4 tầng (Layered Monolith): BMS.Api -> BMS.Application -> BMS.Infrastructure -> BMS.Core, KHÔNG dùng Microservices.",
        "Lý do thực tế: BMS phục vụ một phòng khám xét nghiệm quy mô vừa & nhỏ. Monolith phân tầng sạch giúp triển khai nhẹ, debug nhanh, tránh độ trễ mạng & phức tạp vận hành của Gateway/Kafka/Consul, nhưng nhờ tách Interface rõ ràng ở Application/Infrastructure nên sau này cần tách module thanh toán hay IoT ra service riêng vẫn tách được ngay."
      ],
      "proof": "Bằng chứng: bms-backend/src/ gồm đúng 4 project BMS.Api, BMS.Application, BMS.Infrastructure, BMS.Core; giao tiếp bằng DI."
    },
    {
      "topic": "Kiến trúc & DB",
      "q": "2. Tại sao chọn MongoDB (NoSQL) thay vì SQL Server cho hệ thống y tế?",
      "a": [
        "Trong xét nghiệm máu, mỗi gói xét nghiệm có số lượng và kiểu chỉ số khác nhau hoàn toàn (công thức máu có 24 chỉ số số thực, viêm gan B/C lại là định tính Âm tính/Dương tính), kèm theo mảng lịch sử mẫu (timeline) tăng dần theo từng bước.",
        "Lưu dạng document trong MongoDB giúp đọc/ghi nguyên phiếu kết quả cực nhanh mà không cần JOIN hàng loạt bảng EAV phức tạp. Để đảm bảo toàn vẹn dữ liệu như SQL, nhóm đã khóa bằng Unique Index (ux_patients_cccd, ux_queue_date_ticket) và Atomic Counter cho mã số thứ tự."
      ],
      "proof": "Bằng chứng: BMS_Database có 55 collections, 2,219 documents thật; QueueRepository.cs & PatientRepository.cs tạo Unique Index lúc khởi chạy."
    },
    {
      "topic": "Kiến trúc & DB",
      "q": "3. Sao trong tài liệu cũ có chỗ nhắc SQL Server / Microservices / Android native, còn code lại là .NET 10, MongoDB và Flutter?",
      "a": [
        "Bản khung ban đầu nhóm có tham khảo một prototype cũ dùng SQL Server, sau khi đánh giá thực tế phạm vi 1 phòng khám độc lập và nhu cầu chạy đa nền tảng iOS/Android, cả nhóm đã thống nhất chốt stack chính thức: .NET 10 + MongoDB + React 18 (Vite 5) + Flutter và đã cập nhật đồng bộ toàn bộ trong Report 1, Report 5 và Report 7."
      ],
      "proof": "Bằng chứng: BMS.Api.csproj (net10.0), package.json (react 18.3 + vite 5.4), pubspec.yaml (flutter SDK), Report 5 mục 2."
    },
    {
      "topic": "Nghiệp vụ & Luồng",
      "q": "4. Nếu 2 Lễ tân bấm cấp số thứ tự cùng 1 mili-giây hoặc 2 Bác sĩ bấm Gọi số cùng lúc thì có bị trùng số hay gọi trùng bệnh nhân không?",
      "a": [
        "KHÔNG. Hệ thống dùng thao tác tăng bộ đếm nguyên tử (atomic FindOneAndUpdate) kết hợp Unique Index (QueueDate, TicketNumber) trong MongoDB, nên không thể sinh trùng số Q.",
        "Khi Bác sĩ bấm Gọi tiếp theo, backend dùng atomic update đổi trạng thái phiếu ngay trên DB để đảm bảo 1 bệnh nhân chỉ được gọi vào đúng 1 phòng khám duy nhất."
      ],
      "proof": "Bằng chứng: tests/BMS.UC27.Checks đã chạy thật 60 request cấp số song song -> ra đúng 60 số riêng biệt; 30 quầy gọi song song -> 0 ca bị gọi trùng (18/18 PASS)."
    },
    {
      "topic": "Nghiệp vụ & Luồng",
      "q": "5. Luật gọi số thứ tự ở quầy lễ tân hoạt động thế nào? Có ưu tiên người già, cấp cứu không?",
      "a": [
        "Có. Trong QueueOrdering.cs quy định 3 mức ưu tiên: STAT (Cấp cứu) luôn được gọi trước tiên.",
        "Khi không còn ca STAT, hệ thống tự động gọi xen kẽ tỷ lệ 1:1 giữa nhóm Ưu tiên (Urgent) và Thường quy (Routine) để khách thường không bị chờ vô hạn. Trong cùng một nhóm thì ai lấy số trước gọi trước (FCFS). Số thứ tự chạy từ Q-001 đến Q-999 và tự động reset về Q-001 vào 00:00 mỗi ngày theo giờ Việt Nam (UTC+7)."
      ],
      "proof": "Bằng chứng: BMS.Application/Services/QueueOrdering.cs + test case SMK-LT-03 trong BMS.UC27.Checks."
    },
    {
      "topic": "Nghiệp vụ & Luồng",
      "q": "6. Nếu hai bệnh nhân trùng y chang Họ tên (VD: cùng tên Nguyễn Văn A) tới khám thì hệ thống có nhầm hồ sơ không?",
      "a": [
        "Không bao giờ nhầm. Theo chuẩn ISO 15189:2022, hệ thống tuyệt đối KHÔNG dùng họ tên làm khóa duy nhất. Mỗi bệnh nhân được cấp mã định danh riêng PAT-yyMMdd-xxxx và ràng buộc Unique Index trên số CCCD 12 chữ số (kèm kiểm tra trùng SĐT và Email 1-1).",
        "Khi Lễ tân nhập khách vãng lai, gõ tới đâu hệ thống kiểm tra DB tới đó: trùng CCCD sẽ hiện ngay thông tin hồ sơ cũ và chặn tạo trùng bằng mã lỗi 409 MSG-ERR-REC-01."
      ],
      "proof": "Bằng chứng: tests/BMS.UC25.Checks case SEC-GUEST-02 & SEC-GUEST-07 (13/13 PASS)."
    },
    {
      "topic": "Nghiệp vụ & Luồng",
      "q": "7. Bệnh nhân đặt lịch hôm nay lúc 10h30 thì có đặt nhầm được khung giờ 08h00 đã trôi qua không? Bác sĩ hiển thị lúc đặt lịch lấy từ đâu?",
      "a": [
        "Không đặt được giờ quá khứ. Cả backend (AppointmentService.cs) lẫn frontend (BookAppointmentPage.jsx) đều tính theo giờ địa phương Việt Nam (UTC+7), tự động vô hiệu hóa toàn bộ khung giờ đã qua trong ngày hôm nay.",
        "Danh sách Bác sĩ hiển thị ở từng ca (Sáng/Chiều) được truy vấn 100% từ bảng lịch phân công ca trực thật (doctor_shifts) do Quản lý xếp, không hề hardcode tên bác sĩ."
      ],
      "proof": "Bằng chứng: AppointmentService.cs (BookAsync & GetAvailableSlotsAsync) + BookAppointmentPage.jsx."
    },
    {
      "topic": "Nghiệp vụ & Luồng",
      "q": "8. Bệnh nhân đã đặt và trả tiền gói A ở nhà, tới phòng khám Bác sĩ có vô tình xóa mất gói A hoặc thu tiền lại không?",
      "a": [
        "Không. Khi Bác sĩ mở modal Chỉ Định Xét Nghiệm, gói bệnh nhân đã đặt và thanh toán trước được hệ thống tự động nạp vào và KHÓA (không cho bỏ tick) để tránh thiếu xét nghiệm. Bác sĩ chỉ có thể chỉ định bổ sung thêm chỉ số/gói phát sinh nếu cần.",
        "Sau khi bấm \"Ký & Chuyển Xuống Phòng Lab\", phiếu chỉ định chuyển khóa 1 chiều; chỉ được phép hủy nếu Phòng Lab chưa lấy máu."
      ],
      "proof": "Bằng chứng: CreateTestOrderPage.jsx (lockedCodes) + TestOrderService.cs."
    },
    {
      "topic": "Phòng Lab & Y khoa",
      "q": "9. Tại sao KTV Lab nhập kết quả xong mà Bệnh nhân chưa thấy ngay trên cổng? Như vậy có chậm không?",
      "a": [
        "Đây là chốt chặn an toàn y khoa bắt buộc (Separation of Duties theo ISO 15189 & Luật KCB 15/2023). KTV Lab chỉ chịu trách nhiệm độ chính xác kỹ thuật của mẫu đo (trạng thái WaitingReview), KHÔNG có thẩm quyền kết luận bệnh.",
        "Kết quả bắt buộc phải qua Bác sĩ lâm sàng thẩm định đối chiếu triệu chứng, ghi kết luận + mã bệnh ICD-10 và bấm Ký duyệt (Approved) thì hệ thống mới mở khóa cho Bệnh nhân xem và xuất PDF."
      ],
      "proof": "Bằng chứng: ExportTestResultPdf / TestHistory chỉ trả kết quả trạng thái Approved; RoleNames.cs quy định rõ quyền Doctor vs Lab."
    },
    {
      "topic": "Phòng Lab & Y khoa",
      "q": "10. KTV Lab thao tác nhầm, muốn bấm lùi trạng thái ống mẫu từ Đã hoàn thành về Chờ lấy mẫu có được không?",
      "a": [
        "KHÔNG. Vòng đời mẫu máu được kiểm soát bằng State Machine 1 chiều trong LabQueueService.cs: PendingCollection -> Collected -> InTransit -> Received -> Processing/Testing -> Completed.",
        "Các trạng thái cuối (Completed, Rejected) bị khóa không cho quay ngược. Nếu phát hiện lỗi kỹ thuật cần chạy lại, KTV phải đi đúng luồng Yêu cầu chạy lại (UC79, RerunRequested) có ghi rõ lý do y khoa và lưu vết Audit Log."
      ],
      "proof": "Bằng chứng: AllowedTransitions trong LabQueueService.cs + Sample.cs."
    },
    {
      "topic": "Phòng Lab & Y khoa",
      "q": "11. Khi KTV nhập ra một chỉ số cực kỳ nguy hiểm đến tính mạng (Critical / Panic Value) thì hệ thống xử lý thế nào?",
      "a": [
        "Hệ thống tự so sánh giá trị nhập với bảng dải tham chiếu & ngưỡng nguy hiểm (reference_intervals). Ngay khi chạm ngưỡng CRITICAL, màn hình bật cảnh báo Báo Động Đỏ kèm đồng hồ đếm ngược TAT 15 phút và KHÓA nút gửi.",
        "KTV bắt buộc phải tick xác nhận đã kiểm tra mẫu + chạy lại lần 2, đồng thời điền đầy đủ Biên bản cuộc gọi khẩn cấp báo cho Bác sĩ điều trị (tên BS, SĐT, kênh liên hệ, giờ báo, ghi chú trao đổi) thì hệ thống mới cho phép gửi duyệt."
      ],
      "proof": "Bằng chứng: EnterTestResultsPage.jsx (hasCritical, countdownSeconds, Biên Bản Log Cuộc Gọi Khẩn Cấp)."
    },
    {
      "topic": "Phòng Lab & Y khoa",
      "q": "12. Quy tắc Westgard là gì và hệ thống áp dụng vào đâu chứ có phải vẽ biểu đồ cho đẹp không?",
      "a": [
        "Westgard Multi-Rules là bộ quy tắc thống kê kiểm soát chất lượng nội kiểm (IQC) của phòng xét nghiệm (như 1:3s, 2:2s, R:4s, 4:1s) để phát hiện máy xét nghiệm đang bị sai số hệ thống hoặc sai số ngẫu nhiên.",
        "Trong BMS không chỉ vẽ biểu đồ Levey-Jennings mà còn áp dụng CHỐT CHẶN THẬT ở backend: nếu thiết bị đang có cờ vi phạm từ chối Westgard 1:3s chưa được xử lý, SamplesController sẽ chặn cứng không cho KTV chuyển mẫu bệnh nhân vào chạy máy cho đến khi Manager xử lý & mở khóa."
      ],
      "proof": "Bằng chứng: SamplesController.cs (dòng 295 tới 315), QualityControlController.cs, QcService.cs."
    },
    {
      "topic": "Phòng Lab & Y khoa",
      "q": "13. Tách ống máu tự động theo chuẩn CLSI hoạt động ra sao?",
      "a": [
        "Một bệnh nhân có thể làm nhiều xét nghiệm cùng lúc (ví dụ Công thức máu + Sinh hóa gan thận + Đông máu), mỗi nhóm cần loại ống chứa chất chống đông khác nhau để không hỏng mẫu.",
        "Khi Bác sĩ chọn các gói/chỉ số trong UC53, hệ thống tự động gom nhóm theo loại ống chuẩn CLSI (Nắp tím K2-EDTA cho Huyết học, Nắp đỏ/vàng Serum cho Sinh hóa/Miễn dịch, Nắp xanh dương Citrate cho Đông máu) để tự sinh đúng số ống mẫu và thứ tự lấy máu chuẩn cho KTV."
      ],
      "proof": "Bằng chứng: SpecimenCollectionService.cs (OrderBy DrawOrder) & CreateTestOrderPage.jsx (autoTubeGroups)."
    },
    {
      "topic": "Phòng Lab & Y khoa",
      "q": "14. Phần IoT nhiệt độ/độ ẩm là dữ liệu giả lập (random) hay kết nối thiết bị thật?",
      "a": [
        "Backend chạy dịch vụ nền thật IotMqttBridgeHostedService kết nối tới MQTT Broker (broker.emqx.io:1883), subscribe topic bms/sep490/iot/hkd-lab01/+/telemetry và +/status.",
        "Mọi gói tin telemetry gửi lên đều được lưu vào iot_temperature_logs, kiểm tra với ngưỡng an toàn do Quản lý cấu hình (UC105), nếu vượt ngưỡng hoặc thiết bị mất tín hiệu quá thời gian quy định sẽ tự tạo sự cố iot_connection_outages và bắn cảnh báo lên giao diện."
      ],
      "proof": "Bằng chứng: IotMqttBridgeHostedService.cs, IotTelemetryService.cs, GlobalIotAlertPopup.jsx."
    },
    {
      "topic": "Bảo mật & Phân quyền",
      "q": "15. Nếu Bệnh nhân A đổi URL sang mã đơn hoặc mã bệnh nhân của Bệnh nhân B (lỗi IDOR) thì có xem trộm được kết quả xét nghiệm không?",
      "a": [
        "TUYỆT ĐỐI KHÔNG. Ở tầng backend, toàn bộ controller trả dữ liệu bệnh nhân (lịch hẹn, hồ sơ, kết quả, xuất PDF, góp ý, hóa đơn) đều không tin patientId gửi từ client mà lấy AccountId trực tiếp từ JWT Token đã ký, rồi kiểm tra quyền sở hữu qua hàm MayAccessPatientAsync.",
        "Nếu Bệnh nhân A cố truy cập mã của Bệnh nhân B, server lập tức trả về 403 Forbidden hoặc 404 Not Found."
      ],
      "proof": "Bằng chứng: Authorization helpers (MayAccessPatientAsync), PatientFeedbackController.cs, Report 5 bảng Retest Ownership & Privacy."
    },
    {
      "topic": "Bảo mật & Phân quyền",
      "q": "16. Tại sao Admin là quyền cao nhất mà lại KHÔNG được xem kết quả xét nghiệm hay bệnh án?",
      "a": [
        "Theo nguyên tắc Separation of Duties (Tách biệt nhiệm vụ) của OWASP ASVS và Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15: Admin là quản trị kỹ thuật/hệ thống (tạo tài khoản, phân quyền, danh mục, xem Audit Log, Backup DB), không có chứng chỉ hành nghề y nên không được truy cập dữ liệu sức khỏe nhạy cảm của bệnh nhân.",
        "Ngược lại, Bác sĩ/KTV làm chuyên môn y khoa nhưng không thể tự sửa Audit Log hay xóa tài khoản hệ thống."
      ],
      "proof": "Bằng chứng: RoleNames.cs (mô tả 6 roles), App.jsx ProtectedRoute guards (Admin bị chặn khỏi /doctor/emr, /patients, /patient/test-history)."
    },
    {
      "topic": "Bảo mật & Phân quyền",
      "q": "17. Thanh toán online SePay VietQR lỡ client tự sửa số tiền thành 1.000đ rồi bấm thanh toán thì sao?",
      "a": [
        "Không sửa được. Giá gói xét nghiệm, chiết khấu nhóm đối tượng BHYT và tổng tiền hóa đơn được tính toán hoàn toàn phía server từ bảng service_packages & bhyt_group_codes trong DB.",
        "Khi bệnh nhân quét VietQR chuyển khoản, trạng thái Paid chỉ được chốt khi nhận đúng Webhook đối soát từ SePay khớp mã giao dịch và số tiền (hoặc nhân viên xác nhận thu tiền mặt tại quầy); có ghi Audit Log ai là người xác nhận."
      ],
      "proof": "Bằng chứng: SePayController.cs, SePayPaymentService.cs, PaymentsController.cs."
    },
    {
      "topic": "Bảo mật & Phân quyền",
      "q": "18. Nếu bệnh nhân đánh giá 1 sao nói xấu phòng khám thì Admin có tự tay xóa bịt miệng được không?",
      "a": [
        "Không tự ý xóa được. Để đảm bảo minh bạch, chỉ chính bệnh nhân viết góp ý mới có quyền tự sửa/xóa bài của mình. Nếu Admin phát hiện nội dung không phù hợp muốn ẩn đi, Admin chỉ được bấm \"Gửi yêu cầu ẩn/xóa\" kèm lý do -> hệ thống gửi thông báo cho bệnh nhân; bài chỉ chuyển sang trạng thái ẩn (HIDDEN_BY_ADMIN) khi bệnh nhân bấm Đồng ý."
      ],
      "proof": "Bằng chứng: PatientFeedbackService.cs (RequestAdminDeleteAsync & RespondAdminDeleteConsentAsync)."
    },
    {
      "topic": "Kiểm thử & Giới hạn",
      "q": "19. Nhóm đã test hệ thống bằng cách nào? Số liệu test lấy từ đâu hay chém gió?",
      "a": [
        "Toàn bộ số liệu nằm trong Report 5 (chốt 17/11/2026) và chạy kiểm chứng thật bằng code: 1,086 / 1,086 test case PASS (100%) trải đều cả 127 Use Cases và 25 nhóm chức năng.",
        "Cụ thể gồm: 920 Unit & Validation cases, 99 Component/HTTP/Browser cases và 67 MongoDB Integration cases thật (dùng 33 project test C# trên .NET 10, 23 test Web trên Node test runner và Flutter test runner). Khi demo có thể chạy trực tiếp lệnh dotnet run --project tests/BMS.UC27.Checks trước mặt hội đồng."
      ],
      "proof": "Bằng chứng: Report5_Test Documentation.docx, Report5_Test_Report.xlsx, thư mục bms-backend/tests/."
    },
    {
      "topic": "Kiểm thử & Giới hạn",
      "q": "20. Hệ thống hiện tại còn điểm yếu / hạn chế nào nếu đem ra phòng khám thật vận hành ngày mai?",
      "a": [
        "Nhóm nhìn thẳng 4 giới hạn trung thực đã ghi trong Report 1 & Report 5: (1) Chưa tích hợp giao thức máy xét nghiệm tự động ASTM/HL7 (hiện KTV nhập tay); (2) Chưa kết nối cổng giám định BHYT quốc gia; (3) Chưa chạy UAT thực địa với nhân viên y tế thật; (4) Chưa đo line/branch code coverage.",
        "Hướng phát triển tiếp theo là viết adapter LIS chuẩn HL7/ASTM đọc trực tiếp từ máy Cobas/Sysmex và bổ sung chữ ký số chứng thư công cộng (CA/USB Token) cho phiếu PDF."
      ],
      "proof": "Bằng chứng: Report 1 mục 6.2 (Limitations & Exclusions) & Report 5 mục 6.4 (Testing Limitations)."
    }
  ]
};
