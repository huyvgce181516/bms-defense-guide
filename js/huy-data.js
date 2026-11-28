window.HUY_MASTERY_DATA = {
  "profile": {
    "name": "Võ Gia Huy",
    "mssv": "CE181516",
    "email": "Huyvgce181516@fpt.edu.vn",
    "project": "SEP490_20 · BMS (Blood Laboratory Management System)",
    "supervisor": "GVHD: Phạm Tiến Phúc",
    "summary": "Bạn nắm 16 Use Cases chính (38 Backlog Issues: 16 Backend, 16 Web, 6 Mobile), làm Reviewer kiểm duyệt 50 Issues (23 Use Cases của Hứa Khánh Duy), giữ vai trò Làm chính (D) cho UI/UX Design và Testing & QA trong Report 2, đồng thời dẫn đầu toàn nhóm với 735 Git Commits trên cả 3 repo.",
    "kpis": [
      {
        "value": "16 UC",
        "label": "Chức năng chính (38 Issues: 16 BE / 16 Web / 6 Mobile)"
      },
      {
        "value": "50 Issues",
        "label": "Kiểm duyệt code chéo (Reviewer cho 23 UC của Duy)"
      },
      {
        "value": "735",
        "label": "Git Commits thật (183 BE / 521 Web / 31 Mobile · #1 nhóm)"
      },
      {
        "value": "5 Cụm",
        "label": "Trục xương sống nối 5 vai trò từ Đặt lịch tới Xuất PDF"
      },
      {
        "value": "UI/UX & QA",
        "label": "Phụ trách chính (Role D) trong Ma trận RACI Report 2"
      },
      {
        "value": "100% PASS",
        "label": "Suite test tự động UC45 (12/12), LegacySafety (262/262)"
      }
    ]
  },
  "architecture5Steps": [
    {
      "step": "Tầng 1 · Giao diện (Web React .jsx / Mobile Flutter .dart)",
      "what": "Nơi người dùng nhìn thấy màn hình, điền ô nhập liệu (input/select) và bấm nút.",
      "example": "Ví dụ: Bác sĩ mở modal CreateTestOrderPage.jsx, điền huyết áp 120/80, chọn mã bệnh ICD-10 E11.9 rồi bấm nút 'Ký & Chuyển Xuống Phòng Lab'."
    },
    {
      "step": "Tầng 2 · Gọi API (axios trên Web / http trên Mobile)",
      "what": "Gom dữ liệu trên form thành cục JSON, tự động đính kèm thẻ bài đăng nhập JWT (Authorization: Bearer <token>) qua interceptor trong src/config/api.js rồi bắn HTTP request xuống Backend cổng 5000.",
      "example": "Ví dụ: POST http://localhost:5000/api/testorders kèm body JSON { appointmentId, icd10Code,vitalSigns, selectedPackages }."
    },
    {
      "step": "Tầng 3 · Cổng tiếp nhận Backend (Controller.cs trong BMS.Api)",
      "what": "Các file *Controller.cs nhận request, kiểm tra thẻ bài JWT xem tài khoản đã đăng nhập chưa ([Authorize]) và đúng vai trò được phép bấm nút đó chưa ([Authorize(Roles = ...)]). Nếu hợp lệ thì gọi xuống tầng Service.",
      "example": "Ví dụ: TestOrdersController.cs -> hàm CreateOrder([FromBody] CreateTestOrderDto dto) kiểm tra quyền Doctor rồi gọi _testOrderService.CreateTestOrderAsync()."
    },
    {
      "step": "Tầng 4 · Bộ não xử lý nghiệp vụ & Tiêu chuẩn (Service.cs trong BMS.Application)",
      "what": "Nơi chứa 100% luật y khoa, công thức tính toán, kiểm tra điều kiện tiên quyết, khóa trạng thái 1 chiều và gọi tạo dữ liệu liên đới.",
      "example": "Ví dụ: TestOrderService.cs kiểm tra huyết áp tâm thu hơn tâm trương >= 15 mmHg, gọi TubeRules.For() tự tách ra các ống máu nắp tím/đỏ/xanh theo chuẩn CLSI, rồi gọi Repository lưu."
    },
    {
      "step": "Tầng 5 · Lưu trữ Database (Repository.cs trong BMS.Infrastructure & MongoDB)",
      "what": "Dùng MongoDB.Driver ghi hoặc đọc trực tiếp từ 55 bảng (collections) trong cơ sở dữ liệu BMS_Database.",
      "example": "Ví dụ: Ghi phiếu chỉ định vào bảng test_orders và tự động sinh ống mẫu SPC-xxx vào bảng blood_samples."
    }
  ],
  "clusters": [
    {
      "id": "cum-1",
      "name": "Cụm 1 · Tài khoản & Bảo mật",
      "ucs": [
        "UC02",
        "UC07"
      ],
      "desc": "Cửa ngõ đầu tiên của hệ thống: Bệnh nhân tự tạo tài khoản mới (kiểm tra trùng CCCD/SĐT/Email, băm mật khẩu BCrypt) và Đổi mật khẩu an toàn (lấy định danh từ JWT, thu hồi toàn bộ phiên cũ)."
    },
    {
      "id": "cum-2",
      "name": "Cụm 2 · Điều phối Lễ tân & Hàng đợi",
      "ucs": [
        "UC38",
        "UC45"
      ],
      "desc": "Nhắc lịch hẹn cho bệnh nhân (kèm dặn nhịn ăn 8 tiếng, chống xem trộm IDOR) và Cấp số thứ tự Q-001..Q-999 bằng toán tử nguyên tử $inc của MongoDB + thuật toán gọi số ưu tiên STAT / xen kẽ 1:1 Urgent và Routine."
    },
    {
      "id": "cum-3",
      "name": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "ucs": [
        "UC53",
        "UC26",
        "UC66",
        "UC79",
        "UC84",
        "UC111"
      ],
      "desc": "Trái tim chuyên môn y khoa: Bác sĩ khám sinh hiệu, gắn mã ICD-10, tự động tách ống máu CLSI đẩy xuống Hàng đợi Lab; KTV Lab gom đợt lấy mẫu in Barcode, ghi chú kỹ thuật, yêu cầu chạy lại mẫu (Rerun) và kiểm tra biểu đồ nội kiểm QC Westgard."
    },
    {
      "id": "cum-4",
      "name": "Cụm 4 · Báo cáo Kết quả, Xuất PDF & Thanh toán",
      "ucs": [
        "UC74",
        "UC100",
        "UC87"
      ],
      "desc": "Đầu ra tài chính & lâm sàng: Thu tiền mặt hoặc quét mã VietQR tự động gạch nợ qua SePay Webhook; Tổng hợp phiếu báo cáo kết quả và Xuất file PDF A4 tiếng Việt (chặn cứng nếu Bác sĩ chưa ký duyệt hoặc không phải chính chủ)."
    },
    {
      "id": "cum-5",
      "name": "Cụm 5 · Giám sát IoT & Báo cáo Quản lý",
      "ucs": [
        "UC12",
        "UC105",
        "UC122"
      ],
      "desc": "Tầm nhìn quản trị: Dashboard tổng hợp số liệu thật từ DB cho 6 vai trò; Cấu hình ngưỡng nhiệt độ/độ ẩm chuẩn 2 tới 8 độ C cho cảm biến MQTT IoT tủ máu; Báo cáo thống kê doanh thu toàn phòng khám."
    }
  ],
  "ucs": [
    {
      "uc": "UC02",
      "clusterId": "cum-1",
      "clusterName": "Cụm 1 · Tài khoản & Bảo mật",
      "title": "Register Account (Đăng ký tài khoản Bệnh nhân)",
      "iteration": "Iteration 1",
      "issues": "I1-008 (Backend · BR-008), I1-009 (Web · BR-009), I1-010 (Mobile · BR-010)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Khách vãng lai / Bệnh nhân mới (tạo xong mang RoleId = 5 · Patient)",
      "routes": "Web: /register · Mobile: RegisterScreen",
      "plainMeaning": "Giúp một người dân lần đầu biết tới phòng khám tự mở tài khoản trên Web hoặc App Mobile bằng Email, Số điện thoại và CCCD 12 số để đặt lịch xét nghiệm máu và tra cứu kết quả về sau.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/auth/Register.jsx",
          "detail": "Form đăng ký, kiểm tra trùng realtime (check-availability), validate mật khẩu và ngày sinh."
        },
        {
          "layer": "Mobile Flutter",
          "path": "bms-mobile-app/lib/features/auth/presentation/screens/register_screen.dart",
          "detail": "Màn hình đăng ký trên di động, gọi API /api/auth/register."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Auth/AuthController.cs",
          "detail": "Hàm CheckRegistrationAvailability() [GET /api/auth/check-availability] và Register() [POST /api/auth/register]."
        },
        {
          "layer": "BE Service",
          "path": "bms-backend/src/BMS.Application/Services/AuthService.cs",
          "detail": "Hàm CheckRegistrationAvailabilityAsync() và RegisterAsync()."
        },
        {
          "layer": "BE Repository & DB",
          "path": "bms-backend/src/BMS.Infrastructure/Repositories/UserRepository.cs",
          "detail": "Truy vấn kiểm tra trùng và lưu vào 3 bảng MongoDB: accounts, patients, otp_codes."
        }
      ],
      "flow5Steps": [
        "1. Bấm nút & Nhập liệu: Trên Register.jsx, ngay khi người dùng gõ xong Email, SĐT hoặc CCCD và chuyển ô (onBlur/debounce), giao diện gọi GET /api/auth/check-availability để báo đỏ tức thì nếu thông tin đã tồn tại.",
        "2. Gửi Request: Khi bấm nút 'Đăng ký tài khoản', FE kiểm tra mật khẩu khớp nhau rồi bắn POST /api/auth/register kèm JSON { fullName, email, phone, identityCard, dateOfBirth, gender, address, password }.",
        "3. Controller đón nhận: AuthController.Register() kiểm tra ModelState và truyền DTO xuống _authService.RegisterAsync(request).",
        "4. Service xử lý luật: AuthService chuẩn hóa chữ thường cho Email, kiểm tra ngày sinh không ở tương lai (BR-17), CCCD đúng 12 số (BR-16), kiểm tra không trùng Email/SĐT/CCCD trong DB, rồi băm mật khẩu bằng BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12).",
        "5. Lưu DB & Gửi OTP: Lưu tài khoản mới vào bảng accounts (RoleId = 5 Patient, trạng thái chờ xác thực OTP), tạo hồ sơ bệnh nhân PAT-xxx trong bảng patients và gọi OtpService sinh mã OTP 6 số gửi qua Email."
      ],
      "codeSnippet": "// Trích logic cốt lõi trong AuthService.cs -> RegisterAsync()\nvar availability = await CheckRegistrationAvailabilityAsync(dto.Email, dto.Phone, dto.IdentityCard);\nif (!availability.IsAvailable)\n    throw new ConflictException(availability.Message); // Chặn trùng Email / SĐT / CCCD\n\nstring passwordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password, workFactor: 12);\nvar newUser = new User {\n    Email = dto.Email.Trim().ToLowerInvariant(),\n    Phone = dto.Phone.Trim(),\n    IdentityCard = dto.IdentityCard?.Trim(),\n    PasswordHash = passwordHash,\n    RoleId = 5, // Role Patient\n    IsActive = true\n};\nawait _userRepository.CreateAsync(newUser);",
      "codeExplain": [
        "Dòng 1 tới 3: Gọi CheckRegistrationAvailabilityAsync() quét cả bảng accounts lẫn bảng patients xem Email, Số điện thoại hoặc CCCD 12 số đã có ai dùng chưa. Nếu trùng bất kỳ trường nào thì ném lỗi 409 Conflict ngay.",
        "Dòng 5: Tuyệt đối không bao giờ lưu mật khẩu chữ thường (plain text). Hàm BCrypt.HashPassword với độ khó workFactor = 12 trộn thêm muối ngẫu nhiên (salt) biến mật khẩu thành chuỗi băm 60 ký tự không thể dịch ngược.",
        "Dòng 6 tới 14: Gán cứng RoleId = 5 (Patient) ở phía Server để kẻ xấu không thể sửa gói tin JSON tự nâng quyền lên Admin hay Doctor khi đăng ký."
      ],
      "standards": [
        "OWASP ASVS 5.0.0 (V2 Authentication): Mật khẩu bắt buộc băm bằng BCrypt cost 12, kiểm tra độ phức tạp mật khẩu, gán RoleId cố định từ phía server.",
        "BR-02, BR-16, BR-17 (Report 3 & Report 7): CCCD đúng 12 chữ số, SĐT định dạng Việt Nam 10 số, ngày sinh không được ở tương lai.",
        "Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & NĐ 13/2023/NĐ-CP: Bảo vệ định danh cá nhân và thông tin y tế ngay từ khâu mở hồ sơ."
      ],
      "qa": {
        "q": "Nếu một người cố tình dùng F12 sửa JSON lúc đăng ký, chèn thêm trường \"roleId\": 1 để tự biến mình thành Admin thì hệ thống của em có bị lủng không?",
        "a": "Dạ hoàn toàn không! Vì trong RegisterDto và hàm AuthService.RegisterAsync(), hệ thống không nhận trường roleId từ client gửi lên mà gán cứng RoleId = 5 (Patient) trong code C#. Mọi tài khoản nhân viên y tế (Admin, Doctor, Lab, Receptionist, Manager) đều phải do Admin cấp từ màn hình Quản lý nhân sự."
      }
    },
    {
      "uc": "UC07",
      "clusterId": "cum-1",
      "clusterName": "Cụm 1 · Tài khoản & Bảo mật",
      "title": "Change Password (Đổi mật khẩu khi đang đăng nhập)",
      "iteration": "Iteration 1",
      "issues": "I1-023 (Backend · BR-023), I1-024 (Web · BR-024), I1-025 (Mobile · BR-025)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Tất cả 6 vai trò (đã đăng nhập có JWT hợp lệ)",
      "routes": "Web: /change-password · Mobile: ChangePasswordScreen",
      "plainMeaning": "Khi bệnh nhân hoặc nhân viên đang đăng nhập muốn đổi mật khẩu cũ sang mật khẩu mới để bảo mật tài khoản.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/auth/ChangePassword.jsx",
          "detail": "Form 3 ô: Mật khẩu hiện tại, Mật khẩu mới, Xác nhận mật khẩu mới."
        },
        {
          "layer": "Mobile Flutter",
          "path": "bms-mobile-app/lib/features/auth/presentation/screens/change_password_screen.dart",
          "detail": "Màn hình đổi mật khẩu trên app Flutter."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Auth/PasswordsController.cs",
          "detail": "Hàm ChangePassword() [POST /api/auth/passwords/change] có gắn [Authorize]."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/PasswordResetService.cs",
          "detail": "Xác minh mật khẩu cũ bằng BCrypt.Verify, lưu hash mới vào bảng accounts và xóa refresh_tokens cũ."
        }
      ],
      "flow5Steps": [
        "1. Bấm nút: Người dùng nhập mật khẩu hiện tại + mật khẩu mới trên ChangePassword.jsx (hoặc change_password_screen.dart) rồi bấm 'Đổi mật khẩu'.",
        "2. Gửi Request: FE gọi POST /api/auth/passwords/change kèm header Authorization: Bearer <JWT>.",
        "3. Controller lấy định danh thật từ JWT: PasswordsController.ChangePassword() đọc thẳng userId từ ClaimTypes.NameIdentifier (hoặc claim 'sub') bên trong chữ ký JWT Token, tuyệt đối không nhận userId từ body JSON.",
        "4. Service kiểm tra 3 tầng: (a) Tìm user trong bảng accounts; (b) Dùng BCrypt.Verify(currentPassword, user.PasswordHash) xem mật khẩu hiện tại có đúng không; (c) Kiểm tra mật khẩu mới không được giống hệt mật khẩu cũ.",
        "5. Lưu DB & Thu hồi phiên: Băm mật khẩu mới bằng BCrypt, cập nhật trường PasswordHash trong bảng accounts (BR-03) và thu hồi các refresh_tokens cũ để thiết bị khác không dùng lại được phiên cũ."
      ],
      "codeSnippet": "// Trích PasswordsController.cs -> ChangePassword()\n[HttpPost(\"change\")]\n[Authorize]\npublic async Task<IActionResult> ChangePassword([FromBody] ChangePasswordDto request)\n{\n    var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value\n                 ?? User.FindFirst(\"sub\")?.Value;\n    if (string.IsNullOrWhiteSpace(userId))\n        return Unauthorized(new { success = false, message = \"Phiên đăng nhập không hợp lệ.\" });\n\n    await _passwords.ChangePasswordAsync(userId, request);\n    return Ok(new { success = true, message = \"Đổi mật khẩu thành công.\" });\n}",
      "codeExplain": [
        "Dòng 2: Thuộc tính [Authorize] bắt buộc request phải có JWT Token còn hạn mới cho vào hàm.",
        "Dòng 5 tới 6: Lấy userId trực tiếp từ ruột JWT Token đã được server ký số. Nhờ vậy User A không bao giờ gửi request đổi trộm mật khẩu của User B được.",
        "Dòng 10: Gọi xuống _passwords.ChangePasswordAsync() để verify mật khẩu cũ bằng BCrypt và lưu mật khẩu mới."
      ],
      "standards": [
        "OWASP ASVS 5.0.0 (V2.1 Password Security): Bắt buộc xác thực lại mật khẩu hiện tại trước khi cho đổi mật khẩu mới; chống tái sử dụng mật khẩu cũ.",
        "BR-03 & BR-05 (Report 7): Mật khẩu mới phải ghi nhận bền vững vào bảng accounts và vô hiệu hóa các phiên refresh token cũ."
      ],
      "qa": {
        "q": "Tại sao lúc đổi mật khẩu em không truyền luôn userId trong body JSON từ giao diện xuống cho tiện mà phải móc từ JWT Claims?",
        "a": "Dạ nếu nhận userId từ body JSON thì kẻ tấn công đăng nhập tài khoản của họ rồi dùng Postman sửa userId trong JSON thành ID của Admin để đổi mất mật khẩu Admin (lỗi Broken Access Control / IDOR). Lấy userId từ ClaimTypes.NameIdentifier trong JWT đã được ký HMAC-SHA256 tại server thì không ai giả mạo được."
      }
    },
    {
      "uc": "UC12",
      "clusterId": "cum-5",
      "clusterName": "Cụm 5 · Giám sát IoT & Báo cáo Quản lý",
      "title": "View Role-Based Dashboard (Bảng điều khiển tổng quan theo vai trò)",
      "iteration": "Iteration 1",
      "issues": "I1-038 (Backend · BR-038), I1-039 (Web · BR-039)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Admin, Manager, Doctor, Lab, Receptionist, Patient",
      "routes": "Web: /dashboard",
      "plainMeaning": "Màn hình trang chủ nội bộ ngay sau khi đăng nhập. Ai thuộc vai trò nào sẽ thấy đúng con số thống kê và lối tắt công việc của vai trò đó theo thời gian thực.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/manager-dashboard/pages/RoleDashboard.jsx",
          "detail": "Giao diện Dashboard tự động đổi bố cục KPI, biểu đồ và bảng công việc theo role của user đang đăng nhập."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Reports/DashboardController.cs",
          "detail": "Hàm GetDashboardStats() [GET /api/dashboard/stats] và GetAdminOps() [GET /api/dashboard/admin-ops]."
        },
        {
          "layer": "BE Service",
          "path": "bms-backend/src/BMS.Application/Services/DashboardService.cs",
          "detail": "Hàm GetDashboardStatsAsync() và GetAdminOpsAsync() truy vấn tổng hợp trực tiếp từ MongoDB."
        }
      ],
      "flow5Steps": [
        "1. Mở màn hình: Khi đăng nhập xong và nhảy vào /dashboard, RoleDashboard.jsx đọc role hiện tại từ AuthContext.",
        "2. Gọi API: RoleDashboard.jsx gọi GET /api/dashboard/stats (và nếu là Admin thì gọi thêm GET /api/dashboard/admin-ops).",
        "3. Controller phân luồng: DashboardController nhận request, đọc role từ JWT và gọi _dashboardService.GetDashboardStatsAsync().",
        "4. Service đếm dữ liệu thật từ DB: DashboardService chạy các truy vấn đếm trực tiếp trên các bảng appointments (lịch hẹn hôm nay), queue_tickets (đang chờ gọi số), blood_samples (mẫu chờ lấy / đang xét nghiệm / hoàn thành), test_results (chờ bác sĩ duyệt), payments (doanh thu), iot_devices (cảm biến online/cảnh báo).",
        "5. Hiển thị KPI & Điều hướng nhanh: Trả JSON về cho RoleDashboard.jsx vẽ các thẻ KPI và danh sách việc cần xử lý ngay."
      ],
      "codeSnippet": "// Trích DashboardController.cs\n[HttpGet(\"stats\")]\n[Authorize]\npublic async Task<IActionResult> GetDashboardStats([FromQuery] string? period = \"month\")\n{\n    var stats = await _dashboardService.GetDashboardStatsAsync(period);\n    return Ok(new { success = true, data = stats });\n}",
      "codeExplain": [
        "Mọi con số trên Dashboard đều tính toán động từ MongoDB tại thời điểm gọi API (zero hardcode). Khi lễ tân vừa cấp 1 số mới hoặc bác sĩ vừa tạo 1 chỉ định mới, bấm làm mới Dashboard là con số nhảy ngay theo DB."
      ],
      "standards": [
        "BR-01 (Role Boundary): Phân tách tầm nhìn dữ liệu theo đúng 6 vai trò chuẩn trong RoleNames.cs.",
        "ISO/IEC 25010:2023 (Usability & Operability): Giúp nhân viên y tế nắm ngay số lượng ca tồn đọng trong ca trực chỉ trong 1 màn hình."
      ],
      "qa": {
        "q": "Các con số thống kê trên màn hình Dashboard là em gõ cứng (hardcode) trên giao diện hay lấy từ đâu?",
        "a": "Dạ 100% truy vấn động từ MongoDB qua DashboardService.GetDashboardStatsAsync(). Hôm trước khi tụi em dọn sạch dữ liệu giao dịch trong DB về 0 thì toàn bộ số ca khám, hàng đợi, mẫu máu trên Dashboard cũng về 0 ngay lập tức, tạo tới đâu tăng tới đó."
      }
    },
    {
      "uc": "UC26",
      "clusterId": "cum-3",
      "clusterName": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "title": "View Lab Queue (Xem hàng đợi mẫu bệnh phẩm tại Phòng Lab)",
      "iteration": "Iteration 1",
      "issues": "I1-053 (Backend · BR-053), I1-054 (Web · BR-054)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Kỹ thuật viên xét nghiệm (Lab), Quản lý (Manager), Bác sĩ (Doctor)",
      "routes": "Web: /lab/queue",
      "plainMeaning": "Màn hình làm việc đầu tiên của Kỹ thuật viên Phòng Lab. Ngay khi Bác sĩ khám xong và bấm chỉ định xét nghiệm, các ống máu cần lấy của bệnh nhân sẽ nổi lên ngay dòng đầu tiên của bảng này để KTV gọi bệnh nhân lấy máu và in mã vạch Barcode.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/laboratory/pages/SampleQueuePage.jsx",
          "detail": "Bảng hàng đợi mẫu Phòng Lab, lọc theo trạng thái, độ ưu tiên STAT/Urgent/Routine, nút Lấy Mẫu & In Barcode."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/SamplesController.cs",
          "detail": "Hàm GetLabQueue() [GET /api/laboratory/samples] và GetSampleDetails() [GET /api/laboratory/samples/{id}]."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/LabQueueService.cs",
          "detail": "Truy vấn bảng blood_samples, kết nối thông tin bệnh nhân và gói xét nghiệm, sắp xếp mới nhất lên trên."
        }
      ],
      "flow5Steps": [
        "1. Mở màn hình: KTV Lab vào menu bước 1 'Hàng đợi lấy mẫu' (/lab/queue) trên SampleQueuePage.jsx.",
        "2. Gọi API: Giao diện gọi GET /api/laboratory/samples?status=...&priority=...&search=...",
        "3. Controller kiểm quyền: SamplesController.GetLabQueue() kiểm tra quyền truy cập khối Lab và gọi _labQueueService.",
        "4. Service truy vấn & sắp xếp: LabQueueService đọc bảng blood_samples, ghép thông tin bệnh nhân, tên gói/chỉ số xét nghiệm, loại ống máu (nắp tím EDTA / nắp đỏ Serum), tính thời gian chờ (TAT) và sắp xếp bản ghi vừa cập nhật/tạo mới nhất lên dòng số 1 (UpdatedAt / CreatedAt DESC).",
        "5. Thao tác nối tiếp: Từ dòng số 1 trên bảng, KTV bấm nút 'Lấy Mẫu' để ghi nhận giờ lấy máu thật và in tem Barcode Code 128 dán lên ống."
      ],
      "codeSnippet": "// Trích quy tắc sắp xếp hàng đợi Lab trong SamplesController.cs / LabQueueService.cs\nvar orderedSamples = samples\n    .OrderByDescending(s => s.UpdatedAt ?? s.CreatedAt)\n    .ThenByDescending(s => s.Priority == \"STAT\")\n    .ToList();",
      "codeExplain": [
        "Sắp xếp theo UpdatedAt ?? CreatedAt giảm dần giúp ca Bác sĩ vừa đẩy xuống Phòng Lab luôn nằm ngay dòng đầu tiên của bảng, KTV không bao giờ phải lật sang trang cuối để tìm bệnh nhân vừa khám xong."
      ],
      "standards": [
        "ISO 15189:2022 (Pre-examination processes): Quản lý chặt chẽ giai đoạn trước xét nghiệm, theo dõi thời gian chờ lấy mẫu và phân biệt rõ loại ống chống đông.",
        "BR-11 & BR-19: Đồng bộ tức thì từ phiếu chỉ định của Bác sĩ sang hàng đợi ống mẫu Phòng Lab."
      ],
      "qa": {
        "q": "Làm sao Kỹ thuật viên Lab biết bệnh nhân đó phải rút máu vào ống nắp màu gì và lấy bao nhiêu ml?",
        "a": "Dạ ngay trên từng dòng của bảng Hàng Đợi Lab (SampleQueuePage.jsx), hệ thống đã hiển thị sẵn loại ống và thể tích chuẩn do hệ thống tự tách từ lúc Bác sĩ chỉ định (ví dụ: Ống nắp tím K2-EDTA 2.0 mL cho công thức máu CBC, hoặc Ống nắp đỏ Serum 3.0 mL cho sinh hóa gan thận)."
      }
    },
    {
      "uc": "UC38",
      "clusterId": "cum-2",
      "clusterName": "Cụm 2 · Điều phối Lễ tân & Hàng đợi",
      "title": "Notify Appointment (Thông báo xác nhận & nhắc lịch hẹn)",
      "iteration": "Iteration 2",
      "issues": "I2-007 (Backend · BR-068), I2-008 (Web · BR-069), I2-009 (Mobile · BR-070)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Bệnh nhân (Patient), Lễ tân (Receptionist)",
      "routes": "Web: Chuông thông báo & /patient/appointments · Mobile: UnifiedNotificationsScreen",
      "plainMeaning": "Gửi thông báo xác nhận lịch hẹn và lời nhắc trước khi đến khám (ví dụ: nhắc bệnh nhân nhịn ăn 8 tới 12 tiếng trước giờ lấy máu xét nghiệm đường huyết/mỡ máu, kèm mã lịch hẹn APT-xxx để tới quầy quét QR).",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/shared/contexts/NotificationContext.jsx",
          "detail": "Quản lý chuông thông báo trên thanh navbar, đếm số thông báo chưa đọc và đánh dấu đã đọc."
        },
        {
          "layer": "Mobile Flutter",
          "path": "bms-mobile-app/lib/features/notification/presentation/screens/unified_notifications_screen.dart",
          "detail": "Màn hình danh sách thông báo trên di động."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Clinic/AppointmentNotificationsController.cs",
          "detail": "4 endpoints: GET /api/appointments/{id}/confirmation, POST /api/appointments/{id}/notify, GET /api/notifications/appointments, PUT /api/notifications/{id}/read."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/AppointmentNotificationService.cs",
          "detail": "Sinh nội dung thông báo chuẩn y khoa và lưu vào bảng appointment_notifications & notifications."
        }
      ],
      "flow5Steps": [
        "1. Kích hoạt: Khi lịch hẹn được đặt/xác nhận hoặc khi Lễ tân bấm gửi nhắc lịch, gọi POST /api/appointments/{id}/notify.",
        "2. Kiểm tra quyền sở hữu (Chống IDOR): AppointmentNotificationsController gọi OwnershipExtensions.MayAccessPatientAsync() để chắc chắn người gọi là nhân viên phòng khám hoặc đúng là chính bệnh nhân chủ của lịch hẹn đó.",
        "3. Sinh nội dung nhắc lịch: AppointmentNotificationService đọc thông tin gói xét nghiệm trong lịch hẹn, đính kèm hướng dẫn chuẩn bị lấy mẫu (nhịn ăn, giờ có mặt, phòng khám) và lưu vào DB.",
        "4. Bệnh nhân xem trên Web/Mobile: Giao diện gọi GET /api/notifications/appointments?patientId=... hiển thị lên chuông thông báo.",
        "5. Đánh dấu đã đọc: Khi bệnh nhân bấm vào thông báo, gọi PUT /api/notifications/{id}/read cập nhật IsRead = true."
      ],
      "codeSnippet": "// Trích chốt chặn chống xem trộm (IDOR) trong AppointmentNotificationsController.cs\nvar confirmation = await _service.GetConfirmationAsync(id, cancellationToken);\nif (!await User.MayAccessPatientAsync(confirmation.PatientId, _userRepository))\n{\n    return Forbid(); // Chặn 403 nếu Bệnh nhân A cố xem lịch hẹn của Bệnh nhân B\n}",
      "codeExplain": [
        "Hàm User.MayAccessPatientAsync kiểm tra nếu người đang đăng nhập có Role là Patient thì PatientId trong hồ sơ của họ bắt buộc phải trùng khớp với PatientId của lịch hẹn. Nếu không trùng thì trả 403 Forbidden ngay lập tức."
      ],
      "standards": [
        "OWASP ASVS 5.0.0 (V4 Access Control): Chống lỗi IDOR (Insecure Direct Object Reference) trên toàn bộ API đọc/gửi thông báo lịch hẹn.",
        "BR-04 (Patient Ownership): Bệnh nhân chỉ được phép đọc dữ liệu thuộc sở hữu của chính mình."
      ],
      "qa": {
        "q": "Nếu Bệnh nhân A biết mã lịch hẹn APT-261128-0002 của Bệnh nhân B rồi gọi API xem thông báo xác nhận lịch hẹn của B thì sao?",
        "a": "Dạ sẽ bị chặn 403 Forbidden ngay tại AppointmentNotificationsController nhờ hàm User.MayAccessPatientAsync(). Hệ thống đối chiếu AccountId trong JWT Token với hồ sơ bệnh nhân của lịch hẹn đó, không khớp chính chủ là từ chối ngay."
      }
    },
    {
      "uc": "UC45",
      "clusterId": "cum-2",
      "clusterName": "Cụm 2 · Điều phối Lễ tân & Hàng đợi",
      "title": "Assign Queue Number (Cấp số thứ tự Q-001..Q-999 & Điều phối gọi số)",
      "iteration": "Iteration 2",
      "issues": "I2-022 (Backend · BR-083), I2-023 (Web · BR-084), I2-024 (Mobile · BR-085)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Lễ tân (Receptionist), Bác sĩ (Doctor), Quản lý (Manager)",
      "routes": "Web: /reception/queue & /queue-display · Mobile: ReceptionQueueTab & QueueTicketScreen",
      "plainMeaning": "Khi bệnh nhân tới quầy Lễ tân check-in, hệ thống cấp cho họ 1 con số thứ tự duy nhất trong ngày (Q-001, Q-002...) và điều phối gọi loa mời bệnh nhân vào phòng theo đúng thứ tự ưu tiên y tế.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/reception/pages/QueueBoardPage.jsx",
          "detail": "Màn hình điều phối hàng đợi của Lễ tân: nút Gọi số tiếp theo, Gọi lại, Đã vào khám, Bỏ qua (No-Show)."
        },
        {
          "layer": "Mobile Flutter",
          "path": "bms-mobile-app/lib/features/reception_portal/presentation/tabs/reception_queue_tab.dart",
          "detail": "Tab quản lý hàng đợi và cấp số trên Mobile."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Reception/QueueController.cs",
          "detail": "GET /api/reception/queue, POST /api/reception/queue/issue, POST /api/reception/queue/call-next, PUT /api/reception/queue/{id}/call, PUT /api/reception/queue/{id}/status."
        },
        {
          "layer": "BE Service & Thuật toán",
          "path": "bms-backend/src/BMS.Application/Services/QueueService.cs",
          "detail": "Cấp số atomic Q-001..Q-999 qua bảng counters và lưu phiếu vào bảng queue_tickets."
        },
        {
          "layer": "Thuật toán ưu tiên",
          "path": "bms-backend/src/BMS.Application/Services/QueueOrdering.cs",
          "detail": "Hàm PickNext() điều phối gọi STAT trước, sau đó xen kẽ 1:1 giữa Urgent và Routine."
        }
      ],
      "flow5Steps": [
        "1. Bấm nút Cấp số: Lễ tân bấm 'Check-in & Cấp số' (hoặc đăng ký khách vãng lai xong) -> gọi POST /api/reception/queue/issue.",
        "2. Sinh số nguyên tử (Atomic Increment): QueueService lấy ngày hiện tại theo múi giờ Việt Nam UTC+7 (ví dụ queue:2026-11-28), chạy lệnh nguyên tử FindOneAndUpdate với $inc: { seq: 1 } trên bảng counters của MongoDB để lấy số tiếp theo và format thành Q-001.",
        "3. Lưu phiếu hàng đợi: Ghi bản ghi mới vào bảng queue_tickets với trạng thái Waiting và mức độ ưu tiên (Routine / Urgent / STAT).",
        "4. Bấm nút Gọi số: Khi Lễ tân hoặc Bác sĩ bấm 'Gọi số' (POST /api/reception/queue/call-next), QueueService lấy danh sách các phiếu đang Waiting trong ngày và đưa vào thuật toán QueueOrdering.PickNext().",
        "5. Cập nhật trạng thái & Hiển thị: Phiếu được chọn chuyển sang trạng thái Called (ghi nhận giờ gọi CalledAt, số quầy/phòng) và nổi lên đầu bảng hàng đợi."
      ],
      "codeSnippet": "// Trích thuật toán chọn bệnh nhân tiếp theo trong QueueOrdering.cs -> PickNext()\nvar stat = waiting.Where(IsStat).OrderBy(t => t.IssuedAt).FirstOrDefault();\nif (stat != null) return (stat, false); // 1. Cấp cứu (STAT) luôn được gọi ngay lập tức!\n\nvar urgent = waiting.Where(IsUrgent).OrderBy(t => t.IssuedAt).FirstOrDefault();\nvar routine = waiting.Where(IsRoutine).OrderBy(t => t.IssuedAt).FirstOrDefault();\nif (urgent != null && routine != null)\n{\n    // 2. Xen kẽ 1:1 giữa Urgent (Ưu tiên) và Routine (Thường quy) dựa vào bộ đếm callSeq\n    bool pickUrgent = (nonStatCallSequence % 2 == 1);\n    return (pickUrgent ? urgent : routine, true);\n}",
      "codeExplain": [
        "Dòng 1 tới 2: Nếu trong phòng chờ có bất kỳ ca Cấp cứu (STAT) nào, hệ thống bốc ca STAT đó vào ngay lập tức bất kể thứ tự.",
        "Dòng 4 tới 11: Nếu vừa có khách Ưu tiên (Urgent: người cao tuổi, phụ nữ mang thai) vừa có khách Thường quy (Routine), hệ thống dùng số thứ tự lần gọi (nonStatCallSequence % 2) để gọi xen kẽ cứ 1 người Urgent thì tới 1 người Routine. Cách này vừa ưu tiên người yếu thế vừa không làm khách thường quy bị kẹt chờ vô thời hạn."
      ],
      "standards": [
        "BR-11 (Daily Queue Identity): Số thứ tự Q-001..Q-999 sinh bằng bộ đếm nguyên tử theo ngày giờ Việt Nam (UTC+7), cam kết 0% trùng số khi nhiều quầy bấm cùng lúc (đã kiểm chứng bằng test 60 request song song).",
        "ISO 15189:2022: Phân tầng ưu tiên lâm sàng (STAT / Urgent / Routine) ngay từ khâu tiếp đón."
      ],
      "qa": {
        "q": "Nếu phòng khám có 3 quầy Lễ tân cùng bấm nút Cấp số ở đúng cùng 1 mili-giây thì sao? Và tại sao em không cho Urgent vào hết rồi mới tới Routine?",
        "a": "Dạ thứ nhất, về chống trùng số: em dùng lệnh nguyên tử FindOneAndUpdate kết hợp $inc: { seq: 1 } của MongoDB trên bảng counters nên MongoDB tự khóa tuần tự ở tầng engine, 3 quầy bấm cùng lúc sẽ nhận đúng Q-001, Q-002, Q-003 không bao giờ trùng. Thứ hai, nếu cho Urgent vào hết 100% mới tới Routine thì vào giờ cao điểm đông người già, khách thường quy sẽ bị 'đói lượt' (starvation) chờ cả buổi sáng; nên thuật toán PickNext() gọi STAT tuyệt đối trước, còn Urgent và Routine đi xen kẽ 1:1 rất công bằng."
      }
    },
    {
      "uc": "UC53",
      "clusterId": "cum-3",
      "clusterName": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "title": "Create Test Order (Bác sĩ khám lâm sàng, chỉ định XN & tự tách ống máu CLSI)",
      "iteration": "Iteration 2",
      "issues": "I2-037 (Backend · BR-098), I2-038 (Web · BR-099)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Bác sĩ (Doctor)",
      "routes": "Web: /doctor/orders & /doctor/console (Modal Chỉ Định Xét Nghiệm)",
      "plainMeaning": "Sau khi bệnh nhân được gọi vào phòng khám, Bác sĩ đo sinh hiệu, chẩn đoán mã bệnh quốc tế ICD-10, chốt danh sách gói/chỉ số xét nghiệm cần làm. Hệ thống tự động tính tổng tiền, tự động tách ra các ống máu tương ứng (nắp tím, nắp đỏ, nắp xanh) và đẩy thẳng xuống Phòng Lab.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/doctor/pages/CreateTestOrderPage.jsx",
          "detail": "Màn hình & Modal Chỉ Định Xét Nghiệm 3 vùng: (1) Sinh hiệu & ICD-10, (2) Gói đã đặt & Chỉ định bổ sung, (3) Ống bệnh phẩm tự sinh cho Lab."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/TestOrdersController.cs",
          "detail": "GET /api/testorders/catalog, POST /api/testorders (CreateOrder), POST /api/testorders/{id}/submit (SubmitDraft)."
        },
        {
          "layer": "BE Service",
          "path": "bms-backend/src/BMS.Application/Services/TestOrderService.cs",
          "detail": "Hàm CreateTestOrderAsync(), NormalizeIcd10Codes(), validate sinh hiệu, tạo phiếu test_orders và sinh ống máu blood_samples."
        },
        {
          "layer": "Luật tách ống CLSI",
          "path": "bms-backend/src/BMS.Core/Constants/TubeRules.cs",
          "detail": "Hàm TubeRules.For(category/code) ánh xạ từng nhóm xét nghiệm sang đúng loại ống chống đông và thể tích máu."
        }
      ],
      "flow5Steps": [
        "1. Mở Modal khám: Bác sĩ bấm nút 'Khám & Chỉ Định' trên dòng bệnh nhân -> mở modal trong CreateTestOrderPage.jsx. Gói xét nghiệm mà bệnh nhân đã đặt trước tự động được tick sẵn và gắn nhãn 'Đã đặt' (khóa không cho bỏ tick nhầm).",
        "2. Nhập sinh hiệu & ICD-10: Bác sĩ nhập Mạch, Huyết áp (Tâm thu / Tâm trương), Nhiệt độ, SpO2, chọn mã bệnh WHO ICD-10 (bắt buộc có dấu *) và tick xác nhận bệnh nhân đã nhịn ăn đủ 8h.",
        "3. Xem trước ống máu tự sinh: Ngay trên cột phải của Modal, giao diện tự động gom các gói/chỉ số đã chọn để hiển thị danh sách ống máu sẽ sinh ra (ví dụ: Ống #1 Nắp Tím K2-EDTA 2.0 mL, Ống #2 Nắp Đỏ Serum 3.0 mL).",
        "4. Bấm 'Ký & Chuyển Xuống Phòng Lab': FE gửi POST /api/testorders xuống TestOrdersController.CreateOrder().",
        "5. Service lưu DB & Sinh ống mẫu cho Lab: TestOrderService kiểm tra sinh hiệu hợp lệ, chuẩn hóa mã ICD-10, lưu phiếu vào bảng test_orders, lưu bệnh án vào medical_records, đồng thời tự động sinh các ống mẫu SPC-xxx vào bảng blood_samples đẩy thẳng sang Hàng đợi Phòng Lab (UC26)."
      ],
      "codeSnippet": "// Trích luật tách ống máu theo chuẩn CLSI trong TubeRules.cs\npublic static (string TubeType, stringSpecimenType, double VolumeMl) For(string? category, string? code)\n{\n    if (IsCoagulation(category, code))\n        return (\"Citrate Blue Top (3.2% Sodium Citrate)\", \"Huyết tương Citrate\", 2.7);\n    if (IsHematology(category, code))\n        return (\"EDTA Purple Top (K2-EDTA)\", \"Máu toàn phần\", 2.0);\n    return (\"Serum Red/Gold Top (SST Gel)\", \"Huyết thanh (Serum)\", 3.5);\n}",
      "codeExplain": [
        "Nếu chỉ định thuộc nhóm Đông máu (Coagulation: PT, INR, APTT) -> tự tách ra ống nắp xanh dương chứa chất chống đông Sodium Citrate 3.2% (2.7 mL).",
        "Nếu chỉ định thuộc nhóm Huyết học (Hematology: Tổng phân tích tế bào máu CBC) -> tự tách ra ống nắp tím K2-EDTA chống đông máu toàn phần (2.0 mL).",
        "Nếu chỉ định thuộc nhóm Sinh hóa / Miễn dịch (Glucose, Gan, Thận, Mỡ máu, Viêm gan B/C) -> tự tách ra ống nắp đỏ/vàng tách huyết thanh Serum (3.5 mL)."
      ],
      "standards": [
        "CLSI GP41 / H3-A6 & ISO 15189:2022: Quy chuẩn chọn ống chứa chất chống đông và thứ tự lấy máu để không làm hỏng mẫu (ví dụ lấy công thức máu vào ống không có EDTA máu sẽ đông cục ngay).",
        "WHO ICD-10 & Thông tư Bộ Y tế: Bắt buộc gắn mã bệnh quốc tế ICD-10 và kiểm tra sinh hiệu hợp lệ (Huyết áp tâm thu - tâm trương >= 15 mmHg) trước khi ra y lệnh xét nghiệm."
      ],
      "qa": {
        "q": "Nếu một bệnh nhân vừa làm Công thức máu (Huyết học) vừa làm Đường huyết & Mỡ máu (Sinh hóa) trong cùng 1 lần khám thì hệ thống của em sinh ra mấy ống máu? Tại sao không đựng chung 1 ống?",
        "a": "Dạ hệ thống sẽ tự động tách ra 2 ống máu riêng biệt nhờ hàm TubeRules.For(): Ống số 1 là Ống Nắp Tím (K2-EDTA, máu toàn phần 2.0 mL) cho Huyết học, và Ống số 2 là Ống Nắp Đỏ/Vàng (Serum, huyết thanh 3.5 mL) cho Sinh hóa. Không thể đựng chung 1 ống vì Huyết học cần máu toàn phần không đông, còn Sinh hóa cần ly tâm tách lấy huyết thanh; nếu bỏ chung chất chống đông EDTA sẽ làm sai lệch các chỉ số điện giải và men sinh hóa."
      }
    },
    {
      "uc": "UC66",
      "clusterId": "cum-3",
      "clusterName": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "title": "Create Sample List (Gom đợt danh sách ống mẫu cần lấy máu)",
      "iteration": "Iteration 2",
      "issues": "I2-052 (Backend · BR-113), I2-053 (Web · BR-114)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Kỹ thuật viên Phòng Lab (Lab)",
      "routes": "Web: /laboratory/sample-list",
      "plainMeaning": "Giúp KTV Lab gom nhiều ca bệnh nhân đã có chỉ định trong cùng khung giờ thành một 'Danh sách / Đợt lấy mẫu' (Sample Collection List) để chuẩn bị khay ống nghiệm, in tem mã vạch hàng loạt và bàn giao theo lô.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/laboratory/pages/SampleListPage.jsx",
          "detail": "Màn hình lập danh sách đợt lấy mẫu, chọn phòng Lab, chọn KTV từ DB thật và xuất danh sách tem Barcode."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/SampleListController.cs",
          "detail": "GET /api/samplelist/appointments, GET /api/samplelist/batches, POST /api/samplelist/batches, GET /api/samplelist/batches/{batchCode}/barcodes."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/SampleListService.cs",
          "detail": "Hàm CreateCollectionListAsync() và GenerateBatchBarcodesAsync(), lưu vào bảng sample_collection_lists."
        }
      ],
      "flow5Steps": [
        "1. Xem danh sách chờ gom: KTV mở /laboratory/sample-list -> FE gọi GET /api/samplelist/appointments lấy danh sách các ca đã check-in/có chỉ định.",
        "2. Chọn mẫu & Nhân sự: KTV tick chọn các ca cần gom vào 1 khay, chọn Phòng lấy mẫu và KTV phụ trách (lấy từ danh sách nhân sự thật trong DB) rồi bấm 'Tạo Đợt Lấy Mẫu'.",
        "3. Gọi API tạo đợt: FE bắn POST /api/samplelist/batches xuống SampleListController.CreateBatch().",
        "4. Service sinh mã đợt & ống mẫu: SampleListService.CreateCollectionListAsync() sinh mã đợt (BatchCode), liên kết các mã ống mẫu SPC-xxx và lưu vào bảng sample_collection_lists.",
        "5. In Barcode theo đợt: KTV bấm xem/in Barcode của cả đợt qua GET /api/samplelist/batches/{batchCode}/barcodes."
      ],
      "codeSnippet": "// Trích SampleListController.cs -> CreateBatch()\n[HttpPost(\"batches\")]\npublic async Task<IActionResult> CreateBatch([FromBody] CreateSampleCollectionListDto dto)\n{\n    var operatorName = User.Identity?.Name ?? \"Lab Technician\";\n    var result = await _sampleListService.CreateCollectionListAsync(dto, operatorName);\n    return CreatedAtAction(nameof(GetBatchByCode), new { batchCode = result.BatchCode }, new { success = true, data = result });\n}",
      "codeExplain": [
        "Gom nhiều ống mẫu vào một đợt (BatchCode) giúp phòng Lab truy vết được khay mẫu đó do KTV nào gom, ở phòng nào, vào lúc mấy giờ và in tem Barcode Code 128 đồng loạt không bị sót ống."
      ],
      "standards": [
        "ISO 15189:2022 & ISO/TS 20658:2023: Quy chuẩn quản lý danh sách thu thập mẫu bệnh phẩm và định danh mã vạch theo lô."
      ],
      "qa": {
        "q": "Khác biệt giữa Hàng đợi Lab từng ống (UC26) và Tạo danh sách đợt lấy mẫu (UC66) là gì?",
        "a": "Dạ UC26 là màn hình xử lý từng ống mẫu đơn lẻ (từng bệnh nhân vào ghế lấy máu), còn UC66 dùng khi giờ cao điểm có hàng chục bệnh nhân cùng chờ: KTV gom một lượt 10 tới 20 ống mẫu cùng ca thành 1 Đợt (BatchCode) để in một dải tem Barcode dán lên khay ống nghiệm (rack) chuẩn bị sẵn trước khi gọi lần lượt bệnh nhân vào rút máu."
      }
    },
    {
      "uc": "UC74",
      "clusterId": "cum-4",
      "clusterName": "Cụm 4 · Báo cáo Kết quả, Xuất PDF & Thanh toán",
      "title": "Generate Test Report (Tổng hợp & Sinh phiếu báo cáo kết quả xét nghiệm)",
      "iteration": "Iteration 2",
      "issues": "I2-067 (Backend · BR-128), I2-068 (Web · BR-129)",
      "reviewer": "Phương Gia Lạc",
      "roles": "KTV Lab, Bác sĩ (Doctor), Bệnh nhân (Patient)",
      "routes": "Web: /patient/test-report",
      "plainMeaning": "Gom toàn bộ kết quả đo của từng chỉ số xét nghiệm, đối chiếu với khoảng tham chiếu bình thường (theo tuổi và giới tính Nam/Nữ), gắn cờ cảnh báo Cao/Thấp/Nguy kịch và ghép với nhận xét lâm sàng của Bác sĩ thành một tờ Phiếu Báo Cáo Kết Quả hoàn chỉnh.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/patient/pages/TestReportPage.jsx",
          "detail": "Màn hình hiển thị phiếu báo cáo kết quả xét nghiệm chuẩn y khoa trên Web."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/TestReportsController.cs",
          "detail": "GET /api/testreports/order/{orderId}, POST /api/testreports/order/{orderId}/generate, GET /api/testreports/patient/{patientId}."
        },
        {
          "layer": "BE Service",
          "path": "bms-backend/src/BMS.Application/Services/TestReportService.cs",
          "detail": "Hàm GenerateReportAsync() và GetReportByOrderIdAsync()."
        }
      ],
      "flow5Steps": [
        "1. Yêu cầu sinh/xem báo cáo: Sau khi kết quả xét nghiệm được nhập và duyệt, hệ thống gọi POST /api/testreports/order/{orderId}/generate (hoặc GET /api/testreports/order/{orderId}).",
        "2. Kiểm tra quyền truy cập: TestReportsController kiểm tra nếu người gọi là Patient thì chỉ được xem phiếu của chính mình (OwnershipExtensions.MayAccessPatientAsync).",
        "3. Ghép dữ liệu đa bảng: TestReportService đọc phiếu chỉ định từ test_orders, hồ sơ bệnh nhân từ patients, thông tin mẫu từ blood_samples, các chỉ số đo từ test_results và nhận xét bác sĩ từ medical_records.",
        "4. Ánh xạ khoảng tham chiếu & cờ cảnh báo: Đối chiếu từng chỉ số (ví dụ Glucose, WBC, HGB, HBsAg) với bảng reference_intervals theo giới tính/độ tuổi để hiển thị rõ chỉ số nào Bình thường, Cao (HIGH), Thấp (LOW) hay Nguy kịch (CRITICAL).",
        "5. Trả dữ liệu hiển thị: Trả cấu trúc báo cáo hoàn chỉnh về TestReportPage.jsx để hiển thị hoặc chuyển sang bước xuất PDF (UC100)."
      ],
      "codeSnippet": "// Trích kiểm tra quyền chính chủ trong TestReportsController.cs\nvar report = await _testReportService.GetReportByOrderIdAsync(orderId);\nif (!await User.MayAccessPatientAsync(report.PatientId, _userRepository))\n{\n    return Forbid();\n}",
      "codeExplain": [
        "Đảm bảo tính bảo mật hồ sơ bệnh án: nhân viên y tế có chuyên môn mới xem được báo cáo phục vụ khám chữa bệnh, còn bệnh nhân chỉ xem được đúng phiếu báo cáo của bản thân."
      ],
      "standards": [
        "ISO 15189:2022 (Mục 7.4 Post-examination processes - Reporting of results): Phiếu trả kết quả bắt buộc có đầy đủ định danh bệnh nhân, loại mẫu, giờ lấy mẫu, đơn vị đo, khoảng tham chiếu sinh học và chữ ký người duyệt.",
        "BR-15 (Reference Intervals): Khoảng tham chiếu tự động áp dụng theo giới tính và nhóm tuổi."
      ],
      "qa": {
        "q": "Trên phiếu báo cáo kết quả xét nghiệm, làm sao hệ thống biết chỉ số Hồng cầu (RBC) hay Huyết sắc tố (HGB) của Nam và Nữ có ngưỡng bình thường khác nhau?",
        "a": "Dạ theo quy tắc BR-15, khi sinh báo cáo trong TestReportService, hệ thống lấy giới tính (Nam/Nữ) và năm sinh của bệnh nhân đối chiếu với bảng reference_intervals trong MongoDB để lấy đúng ngưỡng Min - Max của giới tính đó rồi mới gắn cờ HIGH/LOW."
      }
    },
    {
      "uc": "UC79",
      "clusterId": "cum-3",
      "clusterName": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "title": "Request Sample Rerun (Yêu cầu chạy lại mẫu xét nghiệm khi nghi ngờ sai số)",
      "iteration": "Iteration 2",
      "issues": "I2-082 (Backend · BR-143), I2-083 (Web · BR-144)",
      "reviewer": "Phương Gia Lạc",
      "roles": "KTV Phòng Lab (Lab), Bác sĩ thẩm định (Doctor), Quản lý Lab (Manager)",
      "routes": "Web: /laboratory/sample-rerun & nút 'Hủy Kết Quả & Yêu Cầu Chạy Lại' trên bàn nhập KQ",
      "plainMeaning": "Khi kết quả chạy máy lần 1 ra con số quá vô lý, nghi ngờ bọt khí, nhiễu quang học hoặc Bác sĩ khi duyệt thấy không khớp lâm sàng, KTV/Bác sĩ bấm 'Yêu cầu chạy lại mẫu' để đưa ống máu đó quay lại trạng thái Testing đo kiểm chứng lần 2 mà vẫn giữ nguyên lịch sử lần đo 1.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/laboratory/pages/SampleRerunPage.jsx",
          "detail": "Màn hình quản lý danh sách mẫu yêu cầu chạy lại và modal nhập lý do chạy lại."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/SamplesController.cs",
          "detail": "POST /api/laboratory/samples/{id}/rerun (RequestSampleRerun) và GET /api/laboratory/samples/reruns."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/LabQueueService.cs",
          "detail": "Hàm RequestRerunAsync() kiểm tra State Machine, tăng biến đếm RerunCount, ghi Audit Trail vào bảng blood_samples và specimen_histories."
        }
      ],
      "flow5Steps": [
        "1. Bấm nút Yêu cầu chạy lại: Trên SampleRerunPage.jsx (hoặc màn nhập/duyệt kết quả), KTV/Bác sĩ bấm nút 'Yêu cầu chạy lại', chọn lý do bắt buộc (ví dụ: 'Kết quả vượt ngưỡng nguy kịch cần đo kiểm chứng lần 2') và ghi chú kỹ thuật.",
        "2. Gửi Request: FE gọi POST /api/laboratory/samples/{id}/rerun kèm JSON { reason, notes, requestedBy }.",
        "3. Kiểm tra luật chuyển trạng thái (State Machine): LabQueueService.RequestRerunAsync() kiểm tra mẫu không được ở trạng thái Rejected (đã hủy bỏ ống máu) và bắt buộc phải có lý do rõ ràng (rỗng lý do -> trả 400 Bad Request).",
        "4. Bảo toàn lịch sử lần đo cũ: Tăng RerunCount lên +1, lưu kết quả cũ vào lịch sử để đối chiếu, chuyển trạng thái mẫu sang RerunRequested -> Testing.",
        "5. Ghi vết Audit Trail: Lưu người yêu cầu, thời gian, trạng thái cũ -> mới và lý do vào StatusHistory của bảng blood_samples và bảng specimen_histories."
      ],
      "codeSnippet": "// Trích kiểm tra bắt buộc lý do & khóa mẫu Rejected trong LabQueueService.cs -> RequestRerunAsync()\nif (string.IsNullOrWhiteSpace(dto.Reason))\n    throw new BadRequestException(\"Bắt buộc phải nhập lý do yêu cầu chạy lại mẫu xét nghiệm.\");\n\nif (sample.Status == SampleStatus.Rejected)\n    throw new ConflictException(\"Mẫu bệnh phẩm đã bị từ chối (Rejected) không thể yêu cầu chạy lại.\");\n\nsample.RerunCount += 1;\nsample.Status = SampleStatus.RerunRequested;",
      "codeExplain": [
        "Nếu mẫu máu đã bị Từ chối ngay từ khâu tiếp nhận (ví dụ ống máu bị vỡ hồng cầu nặng hoặc đông cục -> Rejected) thì không được phép bấm chạy lại trên ống máu hỏng đó mà phải lấy ống máu mới.",
        "Biến RerunCount += 1 đếm số lần mẫu đó đã chạy lại để Bác sĩ nhìn vào biết ngay kết quả này đã được đo kiểm chứng mấy lần."
      ],
      "standards": [
        "ISO 15189:2022 & ISO 27789:2021 (Medical Audit Trail): Mọi lần yêu cầu chạy lại bắt buộc lưu lý do, người yêu cầu và giữ nguyên kết quả lần đo trước để so sánh sai số (Delta check)."
      ],
      "qa": {
        "q": "Khi bấm Yêu cầu chạy lại mẫu (Rerun), kết quả đo lần 1 có bị xóa biến mất khỏi Database không?",
        "a": "Dạ tuyệt đối không xóa! Theo chuẩn ISO 15189 và ISO 27789 về Audit Trail y tế, hệ thống giữ nguyên lịch sử lần đo 1, tăng biến đếm RerunCount thêm 1 và lưu rõ lý do ai yêu cầu chạy lại vào mảng StatusHistory. Khi Bác sĩ thẩm định sẽ thấy được cả lịch sử chạy lại để đánh giá độ tin cậy."
      }
    },
    {
      "uc": "UC84",
      "clusterId": "cum-3",
      "clusterName": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "title": "Add Test Notes (Thêm ghi chú kỹ thuật / chuyên môn vào mẫu xét nghiệm)",
      "iteration": "Iteration 3",
      "issues": "I3-013 (Backend · BR-158), I3-014 (Web · BR-159)",
      "reviewer": "Phương Gia Lạc",
      "roles": "KTV Phòng Lab (Lab), Bác sĩ (Doctor), Quản lý Lab (Manager)",
      "routes": "Web: /laboratory/test-notes & khung Ghi chú kỹ thuật trên bàn nhập KQ",
      "plainMeaning": "Cho phép KTV Lab hoặc Bác sĩ đính kèm các ghi chú chuyên môn vào một ống mẫu cụ thể (ví dụ: 'Huyết thanh đục nhẹ do mỡ máu cao', 'Mẫu lấy lần 2 do lần 1 thiếu thể tích') để lưu hồ sơ và truyền đạt giữa Phòng Lab với Bác sĩ lâm sàng.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/laboratory/pages/AddTestNotePage.jsx",
          "detail": "Màn hình tra cứu ống mẫu SPC-xxx, xem dòng thời gian các ghi chú kỹ thuật và thêm ghi chú mới."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/TestNotesController.cs",
          "detail": "GET /api/testnotes/context/{specimenId}, GET /api/testnotes/specimen/{specimenId}, POST /api/testnotes (CreateNote)."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/TestNoteService.cs",
          "detail": "Hàm CreateNoteAsync(), GetSpecimenContextAsync(), GetNotesBySpecimenAsync() lưu vào bảng test_order_comments."
        }
      ],
      "flow5Steps": [
        "1. Chọn ống mẫu: Trên AddTestNotePage.jsx, KTV nhập hoặc chọn mã ống mẫu (ví dụ SPC-261128-0001) -> FE gọi GET /api/testnotes/context/{specimenId} để nạp thông tin bệnh nhân và gói xét nghiệm của ống đó.",
        "2. Nhập ghi chú: KTV nhập nội dung ghi chú kỹ thuật (tối đa 2,000 ký tự) và bấm nút 'Lưu ghi chú'.",
        "3. Gọi API: FE gửi POST /api/testnotes xuống TestNotesController.CreateNote().",
        "4. Service đóng dấu tác giả (BR-18): TestNoteService kiểm tra nội dung không rỗng, kiểm tra ống mẫu tồn tại thật trong DB, tự động lấy Họ tên + Role của người đang đăng nhập từ JWT Token để gắn vào bản ghi.",
        "5. Lưu DB & Hiển thị: Ghi vào bảng test_order_comments và trả về danh sách ghi chú mới nhất lên đầu."
      ],
      "codeSnippet": "// Trích TestNotesController.cs -> CreateNote()\n[HttpPost]\npublic async Task<IActionResult> CreateNote([FromBody] CreateTestNoteDto dto)\n{\n    var authorId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? \"system\";\n    var authorRole = User.FindFirst(ClaimTypes.Role)?.Value ?? \"Lab\";\n    var note = await _testNoteService.CreateNoteAsync(dto, authorId, authorRole);\n    return Ok(new { success = true, data = note });\n}",
      "codeExplain": [
        "Theo quy tắc BR-18 (Clinical Record Attribution), mọi ghi chú lâm sàng và kỹ thuật đều tự động ghi nhận chính xác ID người viết, vai trò (Lab hay Doctor) và dấu thời gian chuẩn từ hệ thống, không cho phép sửa hay xóa lùi lịch sử ghi chú."
      ],
      "standards": [
        "BR-18 (Clinical Record Attribution - Report 7): Mọi nhận xét và ghi chú y khoa bắt buộc lưu giữ định danh người tạo và thời điểm tạo.",
        "ISO 15189:2022: Ghi nhận tình trạng cảm quan của mẫu bệnh phẩm (tán huyết, đục mỡ, vàng da) kèm theo kết quả đo."
      ],
      "qa": {
        "q": "Tại sao KTV Lab cần phải có chức năng Thêm ghi chú kỹ thuật (UC84) riêng mà không chỉ nhập mỗi con số kết quả xét nghiệm?",
        "a": "Dạ theo chuẩn ISO 15189, con số đo chỉ là một nửa thông tin. Ví dụ nếu huyết thanh bệnh nhân bị đục (lipemia) hoặc hơi tán huyết nhẹ, chỉ số Kali hay men gan AST có thể tăng giả tạo. KTV bắt buộc phải ghi chú tình trạng mẫu qua UC84 để Bác sĩ khi đọc kết quả biết được ngữ cảnh kỹ thuật của ống máu đó."
      }
    },
    {
      "uc": "UC87",
      "clusterId": "cum-4",
      "clusterName": "Cụm 4 · Báo cáo Kết quả, Xuất PDF & Thanh toán",
      "title": "Process Payment (Thanh toán tại quầy & Quét mã VietQR tự động đối soát SePay)",
      "iteration": "Iteration 3",
      "issues": "I3-022 (Backend · BR-167), I3-023 (Web · BR-168), I3-024 (Mobile · BR-169)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Bệnh nhân (Patient), Lễ tân / Thu ngân (Receptionist), Quản lý (Manager)",
      "routes": "Web: /billing/process-payment & bước Thanh toán khi Đặt lịch · Mobile: ProcessPaymentScreen",
      "plainMeaning": "Thu tiền xét nghiệm của bệnh nhân qua 2 hình thức: (1) Quét mã VietQR chuyển khoản ngân hàng tự động gạch nợ ngay lập tức qua SePay Webhook mà không cần nhân viên kiểm tra thủ công; hoặc (2) Thu tiền mặt tại quầy Lễ tân có tính giảm trừ BHYT.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/billing/pages/ProcessPaymentPage.jsx",
          "detail": "Màn hình thu ngân & hiển thị mã VietQR, tự động poll trạng thái thanh toán để báo tích xanh khi tiền vào."
        },
        {
          "layer": "Mobile Flutter",
          "path": "bms-mobile-app/lib/features/patient/presentation/screens/process_payment_screen.dart",
          "detail": "Màn hình thanh toán VietQR trên ứng dụng di động."
        },
        {
          "layer": "BE Controllers",
          "path": "bms-backend/src/BMS.Api/Controllers/Billing/SePayController.cs",
          "detail": "GET /api/payments/sepay/checkout/{appointmentId}, GET /api/payments/sepay/status/{appointmentId}, POST /api/payments/sepay/webhook (cùng PaymentsController.cs và OrderPaymentsController.cs)."
        },
        {
          "layer": "BE Services & DB",
          "path": "bms-backend/src/BMS.Application/Services/SePayPaymentService.cs",
          "detail": "Hàm GetCheckoutAsync(), HandleWebhookAsync(), ApiKeyMatches() cập nhật bảng appointments, invoices, payments."
        }
      ],
      "flow5Steps": [
        "1. Sinh mã VietQR: Khi bệnh nhân đặt lịch hoặc thanh toán hóa đơn, FE gọi GET /api/payments/sepay/checkout/{appointmentId}. SePayPaymentService sinh mã tham chiếu duy nhất (PaymentReference) và trả về URL ảnh QR VietQR chứa sẵn Ngân hàng, Số TK, Số tiền và Nội dung chuyển khoản.",
        "2. Bệnh nhân quét QR chuyển khoản: Bệnh nhân dùng app ngân hàng bất kỳ quét mã QR trên màn hình và bấm chuyển tiền.",
        "3. SePay bắn Webhook về Backend: Ngay khi tài khoản ngân hàng nhận được tiền, cổng SePay bắn request POST /api/payments/sepay/webhook kèm header Authorization: Apikey <key> vào SePayController.Webhook().",
        "4. Xác thực & Chống gạch nợ trùng (Idempotency): SePayPaymentService kiểm tra Apikey bằng so sánh thời gian hằng số (CryptographicOperations.FixedTimeEquals chống timing attack), bóc mã PaymentReference từ nội dung chuyển khoản, kiểm tra số tiền chuyển vào >= số tiền đơn hàng và cập nhật nguyên tử PaymentStatus = 'Paid'.",
        "5. Tự động nhảy màn hình: Giao diện Web/Mobile đang hỏi thăm GET /api/payments/sepay/status/{appointmentId} nhận được trạng thái Paid liền bật thông báo Thanh toán thành công và xuất biên lai!"
      ],
      "codeSnippet": "// Trích kiểm tra bảo mật Webhook SePay trong SePayController.cs & SePayPaymentService.cs\n[HttpPost(\"webhook\")]\n[AllowAnonymous]\npublic async Task<IActionResult> Webhook([FromBody] SePayWebhookPayload payload)\n{\n    var authHeader = Request.Headers.Authorization.ToString();\n    if (!_sePay.ApiKeyMatches(authHeader))\n        return Unauthorized(new { success = false, message = \"Invalid SePay webhook API key.\" });\n\n    var result = await _sePay.HandleWebhookAsync(payload);\n    return Ok(new { success = true, data = result });\n}",
      "codeExplain": [
        "Vì Webhook là do máy chủ của SePay từ bên ngoài gọi vào nên endpoint phải gắn [AllowAnonymous] (không dùng JWT của user), nhưng bắt buộc phải bảo vệ bằng khóa bí mật ApiKeyMatches(authHeader) cấu hình trong file .env (SEPAY_WEBHOOK_API_KEY).",
        "Trong HandleWebhookAsync(), nếu một giao dịch đã được đánh dấu Paid rồi mà SePay bắn lại webhook lần 2 (retry), hệ thống nhận diện đã xử lý và bỏ qua êm đẹp (Idempotency), không bao giờ cộng tiền 2 lần."
      ],
      "standards": [
        "VietQR Napas 247 & SePay Webhook Standard: Tự động hóa đối soát thanh toán không dùng tiền mặt trong y tế.",
        "OWASP ASVS 5.0.0: Xác thực chữ ký/API key của Webhook và xử lý Idempotency chống cộng trùng giao dịch tài chính."
      ],
      "qa": {
        "q": "Làm sao hệ thống biết được khách hàng đã chuyển khoản thật hay chưa, và nếu kẻ xấu tự dùng Postman bắn giả một gói tin vào đường dẫn /api/payments/sepay/webhook để lừa hệ thống là đã trả tiền thì sao?",
        "a": "Dạ hệ thống nhận biết tiền vào thật qua Webhook từ cổng SePay liên kết với tài khoản ngân hàng. Nếu kẻ xấu dùng Postman bắn giả gói tin vào /api/payments/sepay/webhook mà không có đúng mã bí mật SEPAY_WEBHOOK_API_KEY trong header Authorization (được kiểm tra bằng hàm ApiKeyMatches trong SePayPaymentService), hệ thống sẽ chặn ngay với lỗi 401 Unauthorized."
      }
    },
    {
      "uc": "UC100",
      "clusterId": "cum-4",
      "clusterName": "Cụm 4 · Báo cáo Kết quả, Xuất PDF & Thanh toán",
      "title": "Export Test Results (Xuất & Tải file PDF kết quả xét nghiệm A4 tiếng Việt)",
      "iteration": "Iteration 3",
      "issues": "I3-043 (Backend · BR-188), I3-044 (Web · BR-189), I3-045 (Mobile · BR-190)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Bệnh nhân (Patient), Bác sĩ (Doctor), KTV Lab (Lab), Quản lý (Manager)",
      "routes": "Web: /patient/export-pdf · Mobile: ExportTestResultScreen",
      "plainMeaning": "Cho phép Bệnh nhân hoặc Bác sĩ bấm nút tải xuống tờ Phiếu Kết Quả Xét Nghiệm dưới dạng file PDF khổ A4 chuẩn bệnh viện tiếng Việt có dấu đầy đủ để lưu trữ hoặc in ra giấy.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/patient/pages/ExportTestResultPdfPage.jsx",
          "detail": "Màn hình xem trước tờ phiếu A4 và nút Tải file PDF / In phiếu kết quả."
        },
        {
          "layer": "Mobile Flutter",
          "path": "bms-mobile-app/lib/features/patient/presentation/screens/export_test_result_screen.dart",
          "detail": "Màn hình xem và xuất file PDF kết quả xét nghiệm trên di động."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/TestResultsController.cs",
          "detail": "Hàm ExportPatientPdf() [GET /api/test-results/patient/order/{orderId}/export-pdf]."
        },
        {
          "layer": "BE Service sinh PDF",
          "path": "bms-backend/src/BMS.Application/Services/PatientResultExportService.cs",
          "detail": "Hàm ExportResultPdfAsync() kiểm tra quyền chính chủ, kiểm tra trạng thái Bác sĩ đã ký duyệt và render mảng byte[] PDF A4 tiếng Việt."
        }
      ],
      "flow5Steps": [
        "1. Bấm nút Tải PDF: Trên ExportTestResultPdfPage.jsx (hoặc màn Lịch sử xét nghiệm), bệnh nhân bấm nút 'Xuất PDF'.",
        "2. Gọi API: Giao diện gọi GET /api/test-results/patient/order/{orderId}/export-pdf kèm JWT Token.",
        "3. Chốt chặn 1 (Chống xem trộm IDOR): TestResultsController và PatientResultExportService kiểm tra người đang đăng nhập có đúng là chủ nhân của phiếu xét nghiệm đó không (hoặc là Bác sĩ/nhân viên được phân quyền). Sai chủ -> chặn 403 Forbidden.",
        "4. Chốt chặn 2 (Chặn kết quả chưa duyệt): Kiểm tra trạng thái kết quả bắt buộc phải được Bác sĩ thẩm định và ký duyệt lâm sàng (Approved / Verified / Published). Nếu KTV mới nhập số thô mà Bác sĩ chưa duyệt -> chặn không cho xuất PDF.",
        "5. Render PDF A4 tiếng Việt: PatientResultExportService dựng cấu trúc file PDF khổ A4 với font chữ hỗ trợ đầy đủ tiếng Việt có dấu, đóng khung quốc huy/tiêu đề phòng khám, thông tin bệnh nhân, bảng chỉ số xét nghiệm (tô nổi bật chỉ số lệch chuẩn) và trả về File(pdfBytes, 'application/pdf')."
      ],
      "codeSnippet": "// Trích 2 chốt chặn trong PatientResultExportService.cs -> ExportResultPdfAsync()\nif (!IsResultApprovedForRelease(result.Status))\n    throw new InvalidOperationException(\"Kết quả xét nghiệm chưa được Bác sĩ phê duyệt nên chưa thể xuất PDF.\");\n\nbyte[] pdfBytes = GenerateClinicalA4Pdf(detail);\nreturn pdfBytes;",
      "codeExplain": [
        "Chốt chặn IsResultApprovedForRelease đảm bảo nguyên tắc y khoa tối thượng: không bao giờ để lọt một con số xét nghiệm chưa qua mắt Bác sĩ thẩm định ra ngoài thành file PDF có mộc phòng khám."
      ],
      "standards": [
        "ISO 15189:2022 & Thông tư Bộ Y tế: Phiếu kết quả xét nghiệm phát hành ra ngoài bắt buộc phải qua bước phê duyệt lâm sàng và hiển thị đầy đủ thông tin hành chính, khoảng tham chiếu, người thực hiện và người ký duyệt.",
        "Luật Khám bệnh, chữa bệnh 15/2023/QH15 (Điều 69) & Luật BVDLCN 91/2025/QH15: Bảo mật tuyệt đối hồ sơ bệnh án và kết quả xét nghiệm của người bệnh."
      ],
      "qa": {
        "q": "Kỹ thuật viên Phòng Lab vừa mới nhập xong con số kết quả vào máy, bệnh nhân mở điện thoại lên bấm Xuất PDF ngay lúc đó thì có tải được file PDF không?",
        "a": "Dạ không thể tải được! Trong PatientResultExportService.cs, em đã khóa cứng điều kiện: chỉ khi nào Bác sĩ vào màn hình Thẩm định và bấm Ký duyệt lâm sàng (chuyển trạng thái sang Approved/Verified) thì bệnh nhân mới nhìn thấy và xuất được file PDF. Khi KTV mới nhập xong, kết quả vẫn nằm ở vùng nội bộ để chờ Bác sĩ kiểm tra lần cuối."
      }
    },
    {
      "uc": "UC105",
      "clusterId": "cum-5",
      "clusterName": "Cụm 5 · Giám sát IoT & Báo cáo Quản lý",
      "title": "Configure Thresholds (Cấu hình ngưỡng cảnh báo nhiệt độ & độ ẩm IoT tủ bảo quản mẫu)",
      "iteration": "Iteration 3",
      "issues": "I3-058 (Backend · BR-203), I3-059 (Web · BR-204)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Quản lý Phòng Lab (Manager), Admin",
      "routes": "Web: /iot/thresholds",
      "plainMeaning": "Cài đặt ngưỡng nhiệt độ tối thiểu - tối đa (ví dụ tủ lạnh bảo quản máu và hóa chất chuẩn là 2°C tới 8°C, tủ âm sâu là -30°C tới -15°C) và độ ẩm cho các cảm biến IoT. Hễ cảm biến gửi nhiệt độ vượt ngưỡng này qua MQTT, hệ thống sẽ hú còi cảnh báo đỏ toàn màn hình.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/manager-dashboard/pages/ConfigureIotThresholdsPage.jsx",
          "detail": "Màn hình cấu hình ngưỡng Min/Max nhiệt độ, độ ẩm cho từng thiết bị IoT và quản lý danh sách người nhận cảnh báo."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/IoT/IotThresholdsController.cs",
          "detail": "GET /api/iot/thresholds, PUT /api/iot/thresholds/{deviceId}, POST /api/iot/thresholds/batch, POST /api/iot/thresholds/reset-defaults, GET/POST/DELETE recipients."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/IotThresholdService.cs",
          "detail": "Hàm UpdateThresholdAsync(), BatchUpdateThresholdsAsync(), ResetDefaultsAsync() lưu vào bảng iot_devices."
        },
        {
          "layer": "Kết nối MQTT & SignalR",
          "path": "bms-backend/src/BMS.Api/Services/IotMqttBridgeHostedService.cs",
          "detail": "Nhận gói tin thật từ broker.emqx.io:1883, đối chiếu ngưỡng của UC105 và bắn cảnh báo realtime qua IotHub (SignalR)."
        }
      ],
      "flow5Steps": [
        "1. Mở trang cấu hình: Quản lý vào /iot/thresholds trên ConfigureIotThresholdsPage.jsx -> gọi GET /api/iot/thresholds nạp danh sách thiết bị cảm biến tủ lạnh bảo quản mẫu.",
        "2. Chỉnh ngưỡng Min/Max: Quản lý nhập TempMin (ví dụ 2.0°C), TempMax (ví dụ 8.0°C), HumidityMin (30%), HumidityMax (70%) rồi bấm 'Lưu cấu hình'.",
        "3. Gửi Request: FE bắn PUT /api/iot/thresholds/{deviceId} xuống IotThresholdsController.UpdateThreshold().",
        "4. Validate vật lý & Lưu DB: IotThresholdService kiểm tra TempMin < TempMax, không phải số NaN/Infinity, nằm trong giới hạn vật lý (-90°C..+60°C, độ ẩm 0..100%) rồi lưu vào bảng iot_devices.",
        "5. Kích hoạt kiểm tra thời gian thực: Ngay khi cảm biến IoT gửi nhiệt độ mới qua EMQX MQTT Broker, IotTelemetryService & IotAlertService đọc đúng ngưỡng vừa lưu để so sánh; nếu vượt ngưỡng thì bật popup cảnh báo đỏ GlobalIotAlertPopup.jsx qua SignalR."
      ],
      "codeSnippet": "// Trích kiểm tra ràng buộc ngưỡng trong IotThresholdService.cs -> UpdateThresholdAsync()\nif (dto.TempMin >= dto.TempMax)\n    throw new BadRequestException(\"Ngưỡng nhiệt độ tối thiểu (TempMin) phải nhỏ hơn nhiệt độ tối đa (TempMax).\");\n\nif (dto.HumidityMin < 0 || dto.HumidityMax > 100 || dto.HumidityMin >= dto.HumidityMax)\n    throw new BadRequestException(\"Ngưỡng độ ẩm phải nằm trong khoảng 0% - 100% và Min < Max.\");",
      "codeExplain": [
        "Chặn chặt các lỗi nhập liệu vô lý (như cài nhiệt độ Min lớn hơn nhiệt độ Max hoặc độ ẩm âm) theo đúng quy tắc BR-15 / Monitoring Threshold Evaluation trong Report 7."
      ],
      "standards": [
        "ISO 15189:2022 (Mục 6.3 Facility and environmental conditions): Bắt buộc giám sát liên tục nhiệt độ tủ bảo quản sinh phẩm, hóa chất và mẫu máu (dây chuyền lạnh 2°C tới 8°C) kèm cơ chế cảnh báo tức thì khi vượt ngưỡng."
      ],
      "qa": {
        "q": "Ngưỡng nhiệt độ em cấu hình ở UC105 được hệ thống sử dụng ở đâu? Dữ liệu nhiệt độ là giả lập hay kết nối giao thức gì?",
        "a": "Dạ hệ thống kết nối thật với EMQX MQTT Broker (broker.emqx.io:1883, topic bms/sep490/iot/hkd-lab01/+/telemetry) thông qua dịch vụ chạy nền IotMqttBridgeHostedService.cs. Mỗi khi có bản tin nhiệt độ/độ ẩm gửi về, IotAlertService lấy đúng ngưỡng Min/Max mà em cấu hình ở UC105 trong bảng iot_devices ra so sánh: hễ vượt ngưỡng là lưu cảnh báo và bắn SignalR (IotHub) hiện popup báo động đỏ ngay trên màn hình của Quản lý và KTV Lab."
      }
    },
    {
      "uc": "UC111",
      "clusterId": "cum-3",
      "clusterName": "Cụm 3 · Bác sĩ Chỉ định & Vận hành Phòng Lab",
      "title": "View QC System (Xem hệ thống Nội kiểm chất lượng Westgard & Biểu đồ Levey-Jennings)",
      "iteration": "Iteration 3",
      "issues": "I3-076 (Backend · BR-221), I3-077 (Web · BR-222)",
      "reviewer": "Phương Gia Lạc",
      "roles": "KTV Phòng Lab (Lab), Quản lý Phòng Lab (Manager), Bác sĩ (Doctor)",
      "routes": "Web: /laboratory/qc",
      "plainMeaning": "Hiển thị danh sách các lô mẫu chuẩn nội kiểm (QC Lots), kết quả các lần chạy thử máy mỗi ngày và vẽ biểu đồ Levey-Jennings (đường trung bình Mean, các vạch ±1SD, ±2SD, ±3SD) để phát hiện sớm máy xét nghiệm bị trôi hay lệch chuẩn theo bộ quy tắc Westgard.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/qc/pages/QualityControlManagementPage.jsx",
          "detail": "Màn hình Nội kiểm chất lượng: bảng lô mẫu chuẩn QC, biểu đồ Levey-Jennings trực quan, trạng thái cờ Westgard (Pass / Warning 1-2s / Reject 1-3s, 2-2s, R-4s)."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Laboratory/QualityControlController.cs",
          "detail": "GET /api/qc/lots, GET /api/qc/lots/{id}, GET /api/qc/levey-jennings/{lotId}, GET /api/qc/summary."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/QcService.cs",
          "detail": "Hàm GetLotsAsync(), GetLeveyJenningsDataAsync(), GetDashboardSummaryAsync() đọc từ bảng qc_lots, qc_runs, qc_results."
        }
      ],
      "flow5Steps": [
        "1. Mở trang Nội kiểm: KTV hoặc Quản lý vào /laboratory/qc trên QualityControlManagementPage.jsx.",
        "2. Tải danh sách lô QC & Tổng quan: Giao diện gọi GET /api/qc/lots và GET /api/qc/summary để hiển thị tổng số lô QC đang hoạt động, tỷ lệ đạt chuẩn trong ngày và số cờ vi phạm Westgard.",
        "3. Chọn lô QC để vẽ biểu đồ Levey-Jennings: Khi bấm chọn 1 lô hóa chất chuẩn (ví dụ Glucose Control Level 1), FE gọi GET /api/qc/levey-jennings/{lotId}.",
        "4. Service tính toán tọa độ SD & Luật Westgard: QcService.GetLeveyJenningsDataAsync() lấy giá trị mục tiêu (TargetMean) và độ lệch chuẩn (StandardDeviation - SD) của lô đó, tính các mốc +1SD, +2SD, +3SD, -1SD, -2SD, -3SD cùng chỉ số Z-score = (MeasuredValue - Mean) / SD cho từng lần chạy trong bảng qc_runs.",
        "5. Vẽ biểu đồ & Cảnh báo: Trả chuỗi điểm đo về cho QualityControlManagementPage.jsx vẽ đồ thị đường gấp khúc Levey-Jennings, tô màu Xanh (Pass), Vàng (Warning 1-2s) và Đỏ (Vi phạm 1-3s / 2-2s / R-4s)."
      ],
      "codeSnippet": "// Trích công thức tính Z-score và phân loại luật Westgard trong QcService.cs\ndouble zScore = Math.Round((measuredValue - lot.TargetMean) / lot.StandardDeviation, 2);\nstring ruleFlag = \"PASS\";\nif (Math.Abs(zScore) >= 3.0)\n    ruleFlag = \"1-3s\"; // Vi phạm nghiêm trọng (> ±3SD) -> Reject, khóa máy hiệu chuẩn lại!\nelse if (Math.Abs(zScore) >= 2.0)\n    ruleFlag = \"1-2s\"; // Cảnh báo sớm (> ±2SD)",
      "codeExplain": [
        "Chỉ số Z-score cho biết kết quả đo của máy hôm nay lệch bao nhiêu lần độ lệch chuẩn (SD) so với giá trị chuẩn của nhà sản xuất.",
        "Nếu |Z-score| >= 3 (luật Westgard 1-3s: lệch quá 3SD), nghĩa là máy phân tích hoặc thuốc thử đang bị hỏng/lệch nghiêm trọng, hệ thống gắn cờ đỏ REJECT bắt buộc phải khắc phục trước khi chạy mẫu bệnh nhân."
      ],
      "standards": [
        "ISO 15189:2022 (Mục 7.3.7 Ensuring the validity of examination results - IQC): Bắt buộc thực hiện Nội kiểm tra chất lượng (Internal Quality Control) hàng ngày bằng biểu đồ Levey-Jennings và quy tắc Westgard.",
        "Thông tư 01/2013/TT-BYT & Quyết định 2429/QĐ-BYT của Bộ Y tế về Tiêu chí đánh giá mức chất lượng phòng xét nghiệm y học."
      ],
      "qa": {
        "q": "Em hãy giải thích quy tắc Westgard 1-2s và 1-3s trên biểu đồ Levey-Jennings của em có ý nghĩa là gì?",
        "a": "Dạ trên biểu đồ Levey-Jennings, trục giữa là giá trị trung bình chuẩn (Mean) của mẫu kiểm chứng và các đường kẻ ngang là ±1SD, ±2SD, ±3SD. Khi chạy mẫu chuẩn mà điểm đo vượt quá ngưỡng ±2SD nhưng chưa tới ±3SD thì vi phạm quy tắc 1-2s (mức Cảnh báo Warning - nhắc KTV chú ý theo dõi). Còn nếu điểm đo vọt qua ngưỡng ±3SD thì vi phạm quy tắc 1-3s (mức Từ chối Reject - sai số ngẫu nhiên hoặc hệ thống quá lớn), hệ thống báo đỏ bắt buộc KTV phải dừng máy, chuẩn lại hóa chất và ký xác nhận hành động khắc phục (Corrective Action)."
      }
    },
    {
      "uc": "UC122",
      "clusterId": "cum-5",
      "clusterName": "Cụm 5 · Giám sát IoT & Báo cáo Quản lý",
      "title": "View Revenue Report (Xem báo cáo thống kê doanh thu phòng khám)",
      "iteration": "Iteration 3",
      "issues": "I3-091 (Backend · BR-236), I3-092 (Web · BR-237)",
      "reviewer": "Phương Gia Lạc",
      "roles": "Quản lý phòng khám (Manager)",
      "routes": "Web: /reports/revenue",
      "plainMeaning": "Màn hình báo cáo tài chính dành riêng cho Quản lý (Manager): thống kê tổng doanh thu thực thu, số lượt thanh toán, giá trị trung bình mỗi ca, biểu đồ doanh thu theo ngày/tháng, tỷ trọng doanh thu theo từng chuyên khoa xét nghiệm, theo hình thức thanh toán (SePay VietQR vs Tiền mặt) và xuất bảng kê giao dịch.",
      "files": [
        {
          "layer": "Web Frontend",
          "path": "bms-web-frontend/src/features/reports/pages/RevenueReportPage.jsx",
          "detail": "Bảng điều khiển báo cáo doanh thu, bộ lọc từ ngày - đến ngày, biểu đồ cơ cấu doanh thu và nút xuất báo cáo."
        },
        {
          "layer": "BE Controller",
          "path": "bms-backend/src/BMS.Api/Controllers/Reports/RevenueReportsController.cs",
          "detail": "7 endpoints gắn [Authorize(Roles = RoleNames.Manager)]: GET /api/revenue, /summary, /trend, /by-category, /by-payment-method, /by-channel, /export."
        },
        {
          "layer": "BE Service & DB",
          "path": "bms-backend/src/BMS.Application/Services/RevenueReportService.cs",
          "detail": "Hàm GetComprehensiveReportAsync(), GetSummaryAsync(), GetTrendAsync(), GetByCategoryAsync(), GetByPaymentMethodAsync() tổng hợp từ bảng payments, invoices, appointments."
        }
      ],
      "flow5Steps": [
        "1. Chọn kỳ báo cáo: Quản lý vào /reports/revenue trên RevenueReportPage.jsx, chọn khoảng ngày (startDate, endDate) hoặc lọc theo phương thức thanh toán.",
        "2. Gọi API: FE gọi GET /api/revenue?startDate=...&endDate=... kèm JWT Token của Manager.",
        "3. Controller kiểm tra quyền Manager: RevenueReportsController gắn cứng [Authorize(Roles = RoleNames.Manager)] (chỉ đúng vai trò Manager mới xem được số liệu tài chính).",
        "4. Service tổng hợp dữ liệu thật: RevenueReportService lọc các bản ghi thanh toán thành công trong bảng payments và invoices theo đúng khoảng ngày, cộng tổng doanh thu gộp, chiết khấu/BHYT, doanh thu thực nhận, chia nhóm theo ngày (Trend), theo danh mục xét nghiệm (ByCategory) và phương thức thanh toán (VietQR / Cash).",
        "5. Hiển thị & Xuất file: Trả dữ liệu về RevenueReportPage.jsx để hiển thị biểu đồ, bảng giao dịch có phân trang và hỗ trợ xuất dữ liệu qua GET /api/revenue/export."
      ],
      "codeSnippet": "// Trích khóa phân quyền tuyệt đối cho Manager trong RevenueReportsController.cs\n[ApiController]\n[Route(\"api/[controller]\")]\n[Route(\"api/v1/revenue\")]\n[Route(\"api/revenue\")]\n[Authorize(Roles = RoleNames.Manager)]\npublic class RevenueReportsController : ControllerBase\n{\n    [HttpGet]\n    public async Task<IActionResult> GetRevenueReport([FromQuery] RevenueFilterDto filter)\n    {\n        var result = await _revenueReportService.GetComprehensiveReportAsync(filter);\n        return Ok(new { success = true, data = result });\n    }\n}",
      "codeExplain": [
        "Dòng 5: [Authorize(Roles = RoleNames.Manager)] khóa cứng ở mức toàn Controller. Ngay cả Bác sĩ, KTV Lab hay Admin kỹ thuật nếu gọi vào /api/revenue cũng sẽ bị chặn 403 Forbidden (đúng nguyên tắc tách biệt nhiệm vụ Separation of Duties)."
      ],
      "standards": [
        "BR-01 (Role Boundary) & OWASP ASVS 5.0.0 (V4 Access Control): Chỉ vai trò Manager được quyền truy xuất báo cáo doanh thu tài chính.",
        "Reporting Rule #19 (Report 7): Mọi con số doanh thu đều tính toán trực tiếp từ các giao dịch đã lưu trong MongoDB, tuyệt đối không dùng số liệu ước tính hay giả lập."
      ],
      "qa": {
        "q": "Admin hệ thống có vào xem được Báo cáo doanh thu (UC122) của phòng khám không? Và những lịch hẹn đã hủy hoặc chưa thanh toán có bị cộng nhầm vào doanh thu không?",
        "a": "Dạ thứ nhất, Admin không xem được vì RevenueReportsController gắn [Authorize(Roles = RoleNames.Manager)] — trong thiết kế RBAC của nhóm, Admin chỉ quản trị tài khoản kỹ thuật và sao lưu hệ thống, còn tài chính và vận hành thuộc quyền độc lập của Manager. Thứ hai, trong RevenueReportService, truy vấn chỉ cộng những giao dịch có trạng thái thanh toán đã hoàn tất (Paid/Completed), các lịch hẹn hủy hoặc chưa trả tiền đều bị loại trừ hoàn toàn."
      }
    }
  ],
  "reviewedByHuy": [
    {
      "uc": "UC05",
      "title": "Log In (Đăng nhập JWT + Khóa 5 lần sai + Google OAuth)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 1",
      "issues": "I1-017 (BE), I1-018 (Web), I1-019 (Mobile)"
    },
    {
      "uc": "UC10",
      "title": "Forgot Password (Quên mật khẩu gửi OTP qua Email)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 1",
      "issues": "I1-032 (BE), I1-033 (Web), I1-034 (Mobile)"
    },
    {
      "uc": "UC21..UC24",
      "title": "View / Create / Update / Delete Service Packages (Quản lý danh mục gói dịch vụ)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 1",
      "issues": "I1-047 (BE), I1-048 (Web)"
    },
    {
      "uc": "UC35",
      "title": "View Patient Homepage (Trang chủ cổng thông tin Bệnh nhân)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 1",
      "issues": "I1-003 (Web), I1-004 (Mobile)"
    },
    {
      "uc": "UC36",
      "title": "Search Test Packages (Tìm kiếm & lọc gói xét nghiệm)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 2",
      "issues": "I2-001 (BE), I2-002 (Web), I2-003 (Mobile)"
    },
    {
      "uc": "UC43",
      "title": "Create Guest Profile (Tạo hồ sơ khách đặt lịch nhanh)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 2",
      "issues": "I2-016 (BE), I2-017 (Web), I2-018 (Mobile)"
    },
    {
      "uc": "UC48",
      "title": "View Patient Information (Xem hồ sơ hành chính & y tế bệnh nhân)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 2",
      "issues": "I2-031 (BE), I2-032 (Web)"
    },
    {
      "uc": "UC62..UC64",
      "title": "Create / Update / Delete Shifts (Quản lý lịch phân ca trực Bác sĩ & KTV)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 2",
      "issues": "I2-046 (BE), I2-047 (Web)"
    },
    {
      "uc": "UC72",
      "title": "Record Sample Time (Ghi nhận thời điểm lấy mẫu máu thực tế)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 2",
      "issues": "I2-061 (BE), I2-062 (Web)"
    },
    {
      "uc": "UC77",
      "title": "Update Sample Status (Cập nhật vòng đời trạng thái ống mẫu máu 1 chiều)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 2",
      "issues": "I2-076 (BE), I2-077 (Web)"
    },
    {
      "uc": "UC82",
      "title": "Add Medical Assessment (Bác sĩ nhập nhận định & kết luận lâm sàng)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 3",
      "issues": "I3-007 (BE), I3-008 (Web)"
    },
    {
      "uc": "UC92",
      "title": "Configure Reference Intervals (Cấu hình khoảng tham chiếu sinh học theo tuổi/giới tính)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 3",
      "issues": "I3-028 (BE), I3-029 (Web)"
    },
    {
      "uc": "UC95",
      "title": "Notify Test Results (Gửi thông báo khi có kết quả xét nghiệm đã duyệt)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 3",
      "issues": "I3-037 (BE), I3-038 (Web), I3-039 (Mobile)"
    },
    {
      "uc": "UC103",
      "title": "Collect Temperature (Thu thập nhiệt độ tủ bảo quản mẫu từ cảm biến IoT MQTT)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 3",
      "issues": "I3-052 (BE), I3-053 (Web)"
    },
    {
      "uc": "UC108 & UC109",
      "title": "Retrieve Specimen History & View Sample Timeline (Truy vết lịch sử & dòng thời gian ống mẫu)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 3",
      "issues": "I3-067, I3-068, I3-070, I3-071"
    },
    {
      "uc": "UC119 & UC120",
      "title": "View Biochemical Results & View Test History (Tra cứu kết quả sinh hóa & lịch sử xét nghiệm)",
      "author": "Hứa Khánh Duy",
      "it": "Iteration 3",
      "issues": "I3-084, I3-085, I3-086"
    }
  ]
};
