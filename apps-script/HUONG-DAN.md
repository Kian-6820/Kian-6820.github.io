# Lưu bảng điểm vào Google Sheet

Khi cài xong, học sinh bấm **Nộp bài** là điểm tự động ghi vào Google Sheet của bạn.
Không cần gửi mã qua Zalo nữa. Cài một lần, mất khoảng 5 phút.

## Bước 1. Tạo Google Sheet

1. Vào https://sheets.new (đăng nhập tài khoản Google của bạn).
2. Đặt tên, ví dụ **Bảng điểm Kian**.

## Bước 2. Dán đoạn mã

1. Trong Google Sheet vừa tạo: menu **Tiện ích mở rộng → Apps Script**
   (tiếng Anh: *Extensions → Apps Script*).
2. Xóa hết nội dung có sẵn trong ô soạn thảo, dán toàn bộ nội dung file `apps-script/Code.gs`.
3. Bấm 💾 **Lưu**, rồi ⚙️ **Cài đặt dự án** → *Thuộc tính tập lệnh* → **Thêm thuộc tính**:
   - `TEACHER_KEY` = mật khẩu giáo viên của bạn.
   - (Nên làm) `TEACHER_EMAIL` = email của bạn, để nhận một email cho mỗi bài học sinh nộp, có nút **Xem bài làm chi tiết**.
   - Các thuộc tính khác (`PARENTS`, `BANK`, Zoom) xem các mục bên dưới. Thông tin riêng chỉ để ở đây vì repo GitHub công khai.
4. Chạy hàm **xemCauHinh** để kiểm tra.
5. Bấm biểu tượng 💾 **Lưu**.

## Bước 3. Triển khai thành ứng dụng web

1. Bấm nút xanh **Triển khai → Tùy chọn triển khai mới** (*Deploy → New deployment*).
2. Bấm biểu tượng ⚙️ cạnh "Chọn loại", chọn **Ứng dụng web** (*Web app*).
3. Điền:
   - **Thực thi với tư cách**: *Tôi* (*Me*)
   - **Người có quyền truy cập**: *Bất kỳ ai* (*Anyone*)
4. Bấm **Triển khai**. Google sẽ hỏi cấp quyền: chọn tài khoản → *Nâng cao* (*Advanced*) →
   *Đi tới … (không an toàn)* → *Cho phép*. (Cảnh báo này xuất hiện vì đây là mã do chính bạn viết,
   chưa qua Google kiểm duyệt.)
5. Sao chép **URL ứng dụng web**, có dạng `https://script.google.com/macros/s/AKfy…/exec`.

## Bước 4. Gắn vào website

Mở `config.js` trên GitHub, dán URL vào dòng:

```js
sheet: 'https://script.google.com/macros/s/AKfy…/exec',
```

Bấm Commit. Xong!

## Kiểm tra

1. Mở một bài trên website, làm thử và nộp. Màn hình kết quả hiện **✅ Đã gửi kết quả cho giáo viên**.
2. Mở Google Sheet: có trang tính **Kết quả** với một dòng mới.
3. Mở `teacher.html`, nhập mật khẩu ở Bước 2, bấm **Tải từ Google Sheet**.

## Cập nhật Apps Script lên phiên bản mới

Khi file `apps-script/Code.gs` trên GitHub có bản mới (ví dụ thêm tính năng xem bài làm, gửi email):

1. Mở Google Sheet → **Tiện ích mở rộng → Apps Script**.
2. Mật khẩu, email, phụ huynh, ngân hàng nằm trong *Thuộc tính tập lệnh* nên **không mất** khi thay mã.
3. Xóa hết mã cũ, dán toàn bộ nội dung `Code.gs` mới, điền lại mật khẩu và email. Bấm 💾 **Lưu**.
4. **Triển khai → Quản lý triển khai** → ✏️ (bút chì) → ô *Phiên bản* chọn **Phiên bản mới** → **Triển khai**.
   Nếu Google hỏi cấp quyền (ví dụ quyền gửi email), làm như Bước 3 ở trên.
5. URL giữ nguyên, **không cần** sửa `config.js`.

## Không nhận được email?

1. Mở Google Sheet, xem cột **Email** (cột cuối) ở dòng bài vừa nộp:
   - **Đã gửi** → email đã đi. Tìm trong Gmail mục *Thư rác*, *Tất cả thư*, hoặc tìm `Bài nộp`.
   - **Chưa điền TEACHER_EMAIL** → thêm thuộc tính `TEACHER_EMAIL`, rồi tạo **Phiên bản mới** như trên.
   - **Lỗi: … permission … / quyền …** → Apps Script chưa được cấp quyền gửi email. Làm bước 2 dưới đây.
   - **Ô trống / không có cột Email** → Google vẫn đang chạy mã cũ: chưa tạo **Phiên bản mới** khi triển khai.
2. **Cấp quyền gửi email:** trong Apps Script, ở thanh trên cùng chọn hàm **testEmail** → bấm **▶ Chạy**.
   Google hỏi cấp quyền → chọn tài khoản → *Nâng cao* → *Đi tới …* → **Cho phép**.
   Kiểm tra hộp thư: có email *[Bài nộp] Học sinh thử*. Nếu lỗi, xem dòng báo lỗi ở *Nhật ký thực thi* bên dưới.
3. Sau khi cấp quyền, tạo **Phiên bản mới** một lần nữa (Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới).

## Trang phụ huynh và báo cáo hằng tuần

Phụ huynh có **một link riêng** để xem tiến độ dạy, bài về nhà, điểm, bài làm chi tiết và nhận xét của các con,
và nhận **email báo cáo mỗi Chủ nhật 20:00** (giáo viên nhận bản sao).

### Cài đặt (một lần, khoảng 10 phút)

1. **Cập nhật mã** (tự động nếu đã cài mục *Tự động cập nhật Apps Script*).
2. **Tạo mã phụ huynh:** ở thanh trên cùng chọn hàm **taoMaPhuHuynh** → ▶ **Chạy**. *Nhật ký thực thi* hiện một mã ngẫu nhiên
   và link trang phụ huynh. Thêm thuộc tính `PARENTS`, ví dụ
   `[{"key":"<mã vừa tạo>","name":"Bố","email":"<email của bố>","students":["tan","nha"]}]`.
3. **Múi giờ:** bấm ⚙️ **Cài đặt dự án** (thanh bên trái) → *Múi giờ* chọn **(GMT+07:00) … Ho Chi Minh** (hoặc Bangkok/Hanoi).
4. **Cài lịch gửi:** chọn hàm **installWeeklyTrigger** → ▶ **Chạy**. Google hỏi thêm quyền (*chạy theo lịch*, *kết nối dịch vụ bên ngoài*
   để đọc danh sách bài trên website) → **Cho phép**.
5. **Xem thử:** chọn hàm **testWeeklyReport** → ▶ **Chạy**. Bạn nhận email **[XEM THỬ] Báo cáo tuần…** (chỉ gửi cho bạn).
6. **Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai.**
7. **Gửi link:**
   - Phụ huynh: `https://kian-6820.github.io/phuhuynh.html#k=<mã phụ huynh>` (link ở bước 2).
   - Học sinh (mở một lần trên máy của em): Tan `https://kian-6820.github.io/hocsinh.html#hs=tan`,
     Nhã `https://kian-6820.github.io/hocsinh.html#hs=nha`.

### Hằng tuần

- Trước **Chủ nhật 20:00**, vào `teacher.html` → nhập mật khẩu → **Tải từ Google Sheet** → ô **💬 Nhận xét tuần**:
  chọn học sinh, viết nhận xét, bấm **Lưu**. Nhận xét lưu ở trang tính **Nhận xét** trong Google Sheet.
- Email tự gửi lúc 20:00–21:00 Chủ nhật (Google chạy trong khung một giờ).

### Lưu ý

- Ai có link phụ huynh đều xem được kết quả của các con. Nếu link bị lộ: tạo mã mới (bước 2), lưu, tạo **Phiên bản mới**,
  gửi link mới cho phụ huynh – link cũ ngừng hoạt động.
- Mã học sinh (`tan`, `nha`) phải giống trong `data/catalog.js` (mục `students`).

## Hóa đơn học phí hằng tháng

Mỗi tháng, hệ thống tự tổng hợp cho từng phụ huynh: **các buổi học thực tế** (lấy từ Google Calendar, đối chiếu Zoom),
**nội dung từng buổi** (theo giáo án trên website), **điểm bài kiểm tra trên lớp và bài về nhà**, **đánh giá/nhận xét từng buổi**,
rồi tính **học phí = số buổi thực tế × 100.000 ₫** và tạo hóa đơn có mã QR chuyển khoản.

- Phụ huynh xem/in hóa đơn: `https://kian-6820.github.io/invoice.html#k=<mã phụ huynh>&m=2026-12` (có nút ở trang phụ huynh).
- Giáo viên: `teacher.html` → **🧾 Buổi học & học phí**.

### Buổi học được tính thế nào

1. **Google Calendar:** mọi sự kiện có giờ trong tháng thuộc lịch `CALENDAR_ID` (mặc định lịch chính của tài khoản chạy Apps Script).
   Sự kiện là của học sinh nào được nhận ra theo `cal` trong `STUDENTS`:
   - từ trong **tiêu đề** sự kiện, ví dụ `cal: ['Tan']` khớp sự kiện "Tan – Flyers";
   - hoặc **email khách mời**, ví dụ `cal: ['email-cua-hoc-sinh@gmail.com']`;
   - để `cal: []` thì dùng tên học sinh (Tan, Nhã/Nha) trong tiêu đề.
   Lịch hiện tại: chuỗi **Nhã – B1 (Zoom)** (T3 & T5 18:15–19:00) và **Tan – Flyers (Zoom)** (T3 & T5 19:00–19:40, từ 03/12),
   nên để `cal: []` là đủ. Sự kiện có chữ **nghỉ / hủy / cancel** trong tiêu đề không tính. Dời buổi trên Calendar thì hóa đơn tự theo ngày mới.
2. **Zoom (không bắt buộc):** nếu đã kết nối, buổi chỉ được tính khi phòng Zoom (mã phòng lấy từ link trong sự kiện) mở trùng giờ học
   ít nhất `ZOOM_MIN_MINUTES` phút. Chưa kết nối Zoom thì tính mọi buổi trên lịch đã qua giờ học.
3. **Giáo viên quyết định cuối cùng:** ở teacher.html, mỗi buổi có ô *Tính phí: tự động / Có / Không*; có thể **thêm buổi học bù**
   không có trên lịch. Buổi chưa đến giờ học không tính (hóa đơn tháng đang diễn ra ghi *Tạm tính*).
4. **Nội dung buổi** (không đọc file trên Drive nữa):
   - Thứ tự bài theo lộ trình của lớp: `data/b1-plan.js`, `data/flyers-plan.js` (buổi thực tế thứ n kể từ ngày bắt đầu = bài thứ n,
     nên dời lịch vẫn đúng bài). Lớp không có lộ trình: theo ngày của buổi trong `data/catalog.js`.
   - Bài có **slide deck** trên repo (`data/slides-<mã bài>.js`, mở bằng `slides.html?id=<mã bài>`) → hóa đơn lấy tên buổi, các chương
     và hoạt động chính từ deck, link *xem bài* mở thẳng slide. Chưa có deck thì dùng thông tin trong lộ trình / bài giảng.
   - Buổi trước ngày bắt đầu lộ trình, hoặc cần ghi khác: mục *Buổi học* có ngày trong `data/catalog.js`, hoặc ô *Nội dung* của buổi ở teacher.html.

### Cài đặt (một lần)

1. **Cập nhật mã** (tự động, hoặc dán `Code.gs` mới như mục *Cập nhật Apps Script*).
2. Điền:
   - `cal` của từng học sinh trong `STUDENTS` (trong `Code.gs`, nếu cần). **Không** đưa email học sinh lên GitHub.
   - Thuộc tính tập lệnh `BANK` (JSON): `{"bin":"970441","account":"<số tài khoản>","holder":"<TÊN IN HOA KHÔNG DẤU>","name":"VIB"}` – để hiện mã QR chuyển khoản.
   - `FEE_PER_SESSION` (mặc định 100000), `PAY_DAYS` (hạn thanh toán sau cuối tháng).
3. Chọn hàm **kiemTraBuoiHoc** → ▶ **Chạy**. Google hỏi quyền **xem lịch** → Cho phép. *Nhật ký thực thi* liệt kê các buổi tìm thấy
   của từng học sinh và các sự kiện chưa gắn với học sinh nào. Sửa `cal` hoặc tiêu đề sự kiện cho đến khi đúng.
4. Chọn hàm **testInvoice** → ▶ Chạy: nhận email **[XEM THỬ] [Học phí tháng …]** (chỉ gửi cho bạn).
5. (Không bắt buộc) Chọn hàm **installMonthlyInvoiceTrigger** → ▶ Chạy: 8:00 ngày 1 hằng tháng bạn nhận bản xem thử hóa đơn tháng trước.
6. **Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai.**

### Kết nối Zoom (không bắt buộc)

1. Vào https://marketplace.zoom.us → **Develop → Build App → Server-to-Server OAuth App**, đặt tên (ví dụ *Hoc phi*).
2. Trang *App Credentials*: chép **Account ID**, **Client ID**, **Client Secret**.
3. Trang *Scopes* → **Add Scopes**: thêm quyền xem cuộc họp đã diễn ra – `meeting:read:past_meeting:admin` và
   `meeting:read:list_past_instances:admin` (giao diện cũ: `meeting:read:admin`). Nếu phòng Zoom **không** ghi link trong sự kiện Calendar,
   thêm `report:read:list_meetings:admin` (cần tài khoản Zoom Pro). Bấm **Activate**.
4. Trong Apps Script: ⚙️ **Cài đặt dự án → Thuộc tính tập lệnh → Thêm thuộc tính**, thêm 3 dòng
   `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET` (giữ khóa Zoom ở đây, không dán vào mã và không đưa lên GitHub).
5. Chạy lại **kiemTraBuoiHoc**: mỗi buổi hiện thêm *Zoom … phút*. Nếu báo *Chưa kiểm tra được Zoom (…)*, buổi vẫn được tính theo Calendar
   và dòng lỗi cho biết thiếu quyền nào.

**Tài khoản Zoom miễn phí (Basic):** Zoom không cho tài khoản miễn phí xem báo cáo và danh sách người tham gia. API xem các lần họp đã diễn ra
*có thể* dùng được nhưng Zoom không công bố rõ. Cứ thử các bước trên rồi chạy **kiemTraBuoiHoc**:
- Hiện *Zoom … phút* ở từng buổi → dùng được, giữ nguyên.
- Báo *Chưa kiểm tra được Zoom (Zoom 400/403 …)* → tài khoản miễn phí không được phép. Xóa 3 thuộc tính `ZOOM_…` để tắt kiểm tra Zoom;
  hóa đơn tính theo Google Calendar (buổi nghỉ thì thêm chữ *nghỉ* vào tiêu đề sự kiện, hoặc chọn *Tính phí: Không* ở teacher.html).
- Zoom kết nối được nhưng không có lần họp nào trong tháng (tài khoản miễn phí thường không lưu lịch sử) → các buổi vẫn tính theo
  Calendar, kèm ghi chú *Chưa kiểm tra được Zoom (Zoom không có dữ liệu…)*. Chỉ khi Zoom có dữ liệu tháng đó mà thiếu đúng buổi ấy
  thì buổi mới bị *Không tính*. Muốn xem tháng trước, chạy hàm **kiemTraThangTruoc**.
- Lưu ý: cuộc họp Zoom miễn phí tự ngắt sau 40 phút; buổi 45 phút bị ngắt rồi mở lại vẫn được tính (chỉ cần trùng giờ học từ 15 phút).

### Học sinh học trên ClassIn (Tan)

Học sinh có `platform: 'classin'` trong `STUDENTS` (Tan đã đặt sẵn) được kiểm tra bằng **báo cáo học tập (learning report) của ClassIn**
thay cho Zoom. Không cần tài khoản tổ chức hay khóa API: Apps Script đọc thẳng link chia sẻ báo cáo.

1. Trên ClassIn: lớp học → **Learning report** của học sinh (theo tháng, ví dụ *2026-11*) → **Share** → sao chép link (`https://t.classin.com/…`).
2. `teacher.html` → **🧾 Buổi học & học phí** → chọn tháng → ô **🔗 Link báo cáo ClassIn** dưới tên học sinh → dán → **Nhập buổi học**.
   Trang báo lại tên học sinh trên ClassIn và số buổi đọc được (ví dụ *Duy Khang · Titan's Place: 7 buổi (0 vắng)*).
3. Các buổi lưu ở trang tính **ClassIn**; link được lưu (3 link mới nhất) và **tự đọc lại** mỗi khi mở hóa đơn (tối đa 30 phút/lần),
   nên link tháng đang học chỉ cần dán một lần.

Cách tính: buổi trên Google Calendar được ghép với buổi ClassIn cùng ngày; buổi có trên ClassIn mà không có trên lịch vẫn được thêm vào.
Buổi **vắng mặt** trên ClassIn hoặc ngắn hơn `ZOOM_MIN_MINUTES` phút thì không tính. Khi tháng đó đã có dữ liệu ClassIn, buổi trên lịch
mà không có trên ClassIn bị đánh dấu *Không thấy buổi này trên ClassIn*. Chưa có dữ liệu thì tính theo Calendar.

### Hằng tháng

1. Đầu tháng: dán link báo cáo ClassIn của Tan cho tháng đó (mục trên). Sau mỗi buổi (hoặc cuối tháng): `teacher.html` → **🧾 Buổi học & học phí** → chọn tháng → mỗi buổi chọn **Đánh giá**,
   viết **Nhận xét buổi**, bấm **Lưu**. Kiểm tra các buổi *Không tính* (nghỉ, không thấy Zoom) và sửa ô *Tính phí* nếu cần.
2. Bấm **Mở hóa đơn** để xem lại, **Gửi thử cho tôi**, rồi **Gửi phụ huynh** (email kèm QR, cc giáo viên).
   Hoặc trong Apps Script chạy **guiHoaDonThangTruoc** để gửi hóa đơn tháng trước cho tất cả phụ huynh.
3. Khi nhận tiền: bấm **Đánh dấu đã thanh toán** – hóa đơn của phụ huynh hiện *✓ Đã thanh toán*.
   Mọi hóa đơn đã gửi được ghi ở trang tính **Học phí**; đánh giá từng buổi ở trang tính **Buổi học**.

## Xác nhận thanh toán học phí

### Thủ công
`teacher.html` → **🧾 Buổi học & học phí** → **Đánh dấu đã thanh toán**. Hệ thống ghi *Đã thanh toán* ở trang tính **Học phí**,
hóa đơn của phụ huynh hiện **✓ ĐÃ THANH TOÁN**, và gửi **email biên nhận** cho phụ huynh (cc giáo viên, chỉ gửi một lần cho mỗi hóa đơn).

### Tự động từ thông báo của app ngân hàng (điện thoại Android)
Nội dung chuyển khoản trong mã QR có mã hóa đơn (ví dụ `HP202611-01 TAN NHA`). Điện thoại chuyển thông báo tiền về của app VIB
tới Apps Script; thấy mã hóa đơn và đủ tiền thì tự đánh dấu đã thanh toán và gửi biên nhận. Thiếu tiền → email báo giáo viên kiểm tra.
Mọi thông báo nhận được ghi ở trang tính **Thanh toán**.

1. Apps Script: chạy hàm **taoMaThanhToan** → Nhật ký thực thi hiện mã và **địa chỉ nhận thông báo**.
   Thêm thuộc tính tập lệnh `PAYMENT_SECRET` = mã đó. (Chưa có thuộc tính này thì địa chỉ không nhận gì.)
2. Điện thoại Android: cài **MacroDroid** (Google Play, miễn phí) → *Add Macro*:
   - **Trigger:** *Device Events → Notification → Notification Received* → chọn app **MyVIB** → *Text content: Any*.
   - **Action:** *Web Interactions → HTTP Request* → Method **POST** → URL = địa chỉ ở bước 1 →
     *Content type* `application/json` → Body: `{"text":"[notification_title] [notification]"}` (chèn biến bằng nút *…*).
   - Cho MacroDroid quyền *Notification access* và tắt tối ưu pin cho MacroDroid.
3. Thử: chuyển 1.000 ₫ vào tài khoản với nội dung có mã hóa đơn → trang tính **Thanh toán** có một dòng mới
   (báo *chưa đủ*, bạn nhận email kiểm tra).

**Thông báo không có nội dung chuyển khoản** (VIB không hiện "ND"): hệ thống khớp **theo số tiền** với hóa đơn
**đã gửi cho phụ huynh** (trang tính *Học phí* có *Gửi lúc*), chưa thanh toán, trong 4 tháng gần nhất. Đúng một hóa đơn → đánh dấu
đã thanh toán, gửi biên nhận và email báo giáo viên *[Đã thanh toán – khớp theo số tiền]* để kiểm tra. Nhiều hóa đơn cùng số tiền → chỉ
email giáo viên xác nhận tay. App **FinTrack** (Android, đọc thông báo MyVIB) gửi vào cùng địa chỉ này.

Dịch vụ webhook ngân hàng (SePay, Casso…) cũng gửi được vào cùng địa chỉ (đọc trường `content`, `transferAmount`, `transferType`).
Điện thoại iPhone không cho app đọc thông báo của app khác: dùng cách thủ công hoặc dịch vụ webhook.

## Mission (phần thưởng theo mốc)

Định nghĩa mission: `data/missions-<mã HS>.js` (mỗi buổi 3–5 mission, mốc tháng, phần quà). Tiến độ lưu **trong repo**,
file `data/missions-progress.json`, do Apps Script ghi qua GitHub API. Không sửa tay file tiến độ.

Mission được hoàn thành theo 3 cách:
- **Giáo viên bấm** ✓ Done trên slide, hoặc ✓ Đánh dấu xong ở trang `missions.html` (bấm 🔑 GV, nhập mật khẩu giáo viên).
- **Slide tự chấm**: chọn đúng ngay lần đầu đủ số câu, hoặc ô viết đủ số từ (`deck` trong file mission).
- **Bài nộp tự chấm**: khi học sinh nộp bài đạt yêu cầu (`auto`), Apps Script tự ghi ngay lúc nhận bài.

Trang `missions.html?hs=tan` đọc tiến độ qua Apps Script mỗi 15 giây, nên thấy ngay khi mission vừa xong.

### Cài đặt (một lần, khoảng 5 phút)

1. GitHub → ảnh đại diện → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
   - Repository access: **Only select repositories** → chọn repo website.
   - Permissions → Repository permissions → **Contents: Read and write**. Không cần quyền nào khác.
   - Expiration: chọn tối đa cho phép (hết hạn thì tạo token mới và thay ở bước 2).
2. Apps Script → ⚙️ Cài đặt dự án → Thuộc tính tập lệnh → thêm `GITHUB_TOKEN` = token vừa tạo.
3. Chạy hàm `xemCauHinh`: dòng GITHUB_TOKEN phải báo *đọc được data/missions-progress.json*.
4. (Không bắt buộc) Chạy `capNhatMission` để chấm lại các bài đã nộp trước khi cài.

Mỗi mission hoàn thành là một commit nhỏ vào `main` (tên tác giả là tài khoản sở hữu token).

## Tự động cập nhật Apps Script từ GitHub

Mỗi khi `apps-script/Code.gs` trên nhánh **main** thay đổi, GitHub Actions tự đưa mã lên Apps Script và cập nhật bản triển khai
web app (URL giữ nguyên) – không cần dán mã hay bấm *Phiên bản mới* nữa. File: `.github/workflows/deploy-apps-script.yml`.

### Cài đặt (một lần, khoảng 15 phút)

1. **Chuyển thông tin riêng sang Thuộc tính tập lệnh** (bắt buộc làm TRƯỚC, vì mã từ GitHub không chứa mật khẩu/email):
   Apps Script → ⚙️ **Cài đặt dự án** → *Thuộc tính tập lệnh* → thêm `TEACHER_KEY`, `TEACHER_EMAIL`, `PARENTS`, `BANK` (xem đầu `Code.gs`).
2. **Bật Apps Script API:** https://script.google.com/home/usersettings → *Google Apps Script API* → **Bật**.
3. **Lấy hai mã** (không phải bí mật):
   - *Script ID*: Apps Script → ⚙️ Cài đặt dự án → *Mã tập lệnh*.
   - *Deployment ID*: **Triển khai → Quản lý triển khai** → bản *Ứng dụng web* đang dùng → *Mã triển khai* (bắt đầu bằng `AKfy…`,
     chính là đoạn giữa `/s/` và `/exec` trong URL ở `config.js`).
4. **Đăng nhập clasp trên máy tính** (cần Node.js – tải ở https://nodejs.org nếu chưa có). Mở Terminal / PowerShell, chạy:
   `npx @google/clasp@2.4.2 login` → trình duyệt mở ra → chọn tài khoản Google sở hữu Apps Script → **Cho phép**.
   Lệnh tạo file `.clasprc.json` trong thư mục người dùng (Windows: `C:\Users\<tên>\.clasprc.json`, Mac: `~/.clasprc.json`).
5. **Lưu vào GitHub:** repo → **Settings → Secrets and variables → Actions**:
   - Tab *Secrets* → **New repository secret**: tên `CLASPRC_JSON`, giá trị = toàn bộ nội dung file `.clasprc.json`.
     **Không** dán nội dung file này vào chat, email hay commit.
   - Tab *Variables* → **New repository variable**: `APPS_SCRIPT_ID` = Script ID, `APPS_SCRIPT_DEPLOYMENT_ID` = Deployment ID.
6. **Chạy thử:** tab **Actions** → *Deploy Apps Script* → **Run workflow** (nhánh main). Xanh ✓ là xong.
   Sau đó trong Apps Script chạy **xemCauHinh** để chắc thông tin riêng vẫn đúng.

### Xử lý sự cố

- **Workflow báo `invalid_grant`** (bước *Đưa mã lên Apps Script*): đăng nhập clasp đã hết hạn hoặc bị Google thu hồi.
  Chạy lại `npx @google/clasp@2.4.2 login` (cửa sổ InPrivate, **chỉ** đăng nhập tài khoản sở hữu Apps Script),
  rồi cập nhật secret `CLASPRC_JSON` bằng nội dung file `.clasprc.json` mới. Trên Windows nên chạy trong Command Prompt (`cmd`).
- **Web app báo 403 "You need access"** (Góc giáo viên báo "Không kết nối được Google Sheet", bước *Kiểm tra web app* đỏ):
  Google đã thu hồi quyền của Apps Script. Bằng tài khoản sở hữu: mở Apps Script → chạy hàm `xemCauHinh` → **Cho phép**,
  rồi **Triển khai → Quản lý triển khai** → ✏️ → *Thực thi với tư cách: Tôi*, *Người có quyền truy cập: Bất kỳ ai*, **Phiên bản mới**.
  Bài học sinh nộp trong lúc lỗi nằm chờ trên máy các em và tự gửi lại khi web app chạy lại.
- **Mở Apps Script báo "Sorry, unable to open the file at this time"**: trình duyệt đang đăng nhập nhiều tài khoản Google.
  Dùng cửa sổ InPrivate chỉ đăng nhập tài khoản sở hữu, hoặc vào https://script.google.com/home và chuyển tài khoản.

### Lưu ý

- Khi mã mới cần **quyền Google mới** (ví dụ lần đầu đọc Calendar), web app báo lỗi quyền cho đến khi bạn mở Apps Script,
  chạy một hàm (ví dụ `kiemTraBuoiHoc`) và bấm **Cho phép**.
- File `.clasprc.json` cho phép sửa các dự án Apps Script trong tài khoản Google của bạn. Muốn thu hồi:
  https://myaccount.google.com/permissions → *clasp* → Xóa quyền truy cập, rồi xóa secret `CLASPRC_JSON`.
- Đừng sửa mã trực tiếp trong trình soạn thảo Apps Script nữa: lần cập nhật sau từ GitHub sẽ ghi đè.

## Xem bài làm của học sinh

Mỗi bài nộp có link mở lại đúng bài làm: câu nào đúng (xanh), sai (đỏ), đáp án đúng, bài viết,
điểm, phần trăm và danh sách câu sai. Có 3 chỗ để mở:

- **Email** (nếu đã điền `TEACHER_EMAIL`): nút *Xem bài làm chi tiết*.
- **Google Sheet**: cột *Xem bài làm*.
- **teacher.html**: nút *Xem bài* ở từng dòng.

Trang xem bài có nút **In / Lưu PDF** để gửi lại bản đã chữa cho học sinh.

## Lưu ý

- **Sửa mã Apps Script sau này** (ví dụ đổi mật khẩu): phải vào *Triển khai → Quản lý triển khai →*
  ✏️ *Chỉnh sửa → Phiên bản: Phiên bản mới → Triển khai* thì thay đổi mới có hiệu lực. URL giữ nguyên.
- Nếu mạng của học sinh lỗi, màn hình kết quả có nút **Gửi lại** và vẫn hiện mã kết quả để gửi tay như cũ.
- Điểm vẫn được chấm trên máy học sinh, nên một học sinh rành kỹ thuật vẫn có thể gửi điểm giả.
  Với lớp học thông thường thì đủ dùng; nếu cần chặt chẽ hơn có thể chuyển phần chấm điểm vào Apps Script.
