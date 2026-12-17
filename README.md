# Unwrap 🎁 — quà tặng sinh nhật

Một website quà tặng sinh nhật cỡ nhỏ: hộp quà 3D mở nắp, thiệp, lá thư trong phong bì, những lời chúc nhỏ, thử thách kéo thả trái tim (bắt buộc) và màn kết thúc có hoa và ánh sáng. Nội dung mặc định là lời chúc được soạn sẵn, dùng token `{name}` / `{sender}` để đổi tên khi cần. Không backend, không analytics — chỉ có một hành trình 2–5 phút.

> Các trường tên/ngày là **placeholder** (`{name}`, `{sender}`, `[Ngày sinh nhật]`). Toàn bộ lời chúc nằm trong `config.js`. Nếu điền tên thật, xem mục **Quyền riêng tư** bên dưới — **không commit** bản đã điền lên repo công khai.

## Tính năng

- Hành trình 7 màn hình: Landing (hộp quà 3D) → Mở quà (rung → tháo nơ → mảnh ruy băng văng khỏi hộp → nắp mở kèm "camera punch" → giấy tissue bay ra → ánh sáng + tia sáng quay → thiệp nhỏ trồi ra → pháo lấp lánh) → Thiệp → Lá thư trong phong bì → Lời nhắn nhỏ → **Giới thiệu thử thách cuối → Kéo thả trái tim (bắt buộc, không có skip)** → màn kết thúc (3 đợt pháo giấy) → màn tĩnh lặng có bụi sáng.
- **KHÔNG có nhạc nền.** Chỉ có 8 hiệu ứng âm thanh ngắn (rung hộp, mở hộp, lấp lánh, mở phong bì, giấy, thu thập tim, hoàn thành kéo tim, chuông kết). Mặc định **muted** cho tới khi người dùng chủ động bật bằng nút loa. Nếu file âm thanh lỗi/bị chặn (vd. mở bằng `file://`), hệ thống tự chuyển sang fallback tổng hợp bằng WebAudio cùng tính cách âm — trang không bao giờ vỡ vì âm thanh.
- **Thử thách kéo thả trái tim — cổng bắt buộc vào màn kết thúc**: kéo đúng 5 trái tim về zona thu thập ở giữa đáy mới được chuyển sang màn kết. Rớt ngoài zona thì tim rơi lại, không mất mạng, không giới hạn thời gian.
  - **Kéo thả trái tim**: trên máy tính, dùng chuột (hoặc bàn di chuột) để kéo từng trái tim về zona thu thập ở giữa đáy; trên cảm ứng, chạm và kéo tim. Rớt ngoài zona thì tim rơi về vị trí an toàn, không mất tính mạng. Không giới hạn thời gian, không skip.
  - **Điều khiển**: bàn phím mũi tên di chuyển tim đangfocus, Enter thả tim vào zona; Escape tạm dừng/tiếp tục.
  - **Tạm dừng**: khi rời tab hoặc bấm Escape, game dừng và hiện overlay "Tạm dừng"; nhấn nút **Chơi tiếp** mới chạy lại.
  - **Khóa màn kết thúc tập trung**: `goto('ending')` chỉ mở khi đã thắng kéo thả trái tim đủ 5/5 (`heartsDone`). Không dựa vào ẩn/hiện nút.
- Hộp quà 3D dựng bằng **CSS 3D thuần**: thân hộp + nắp có độ dày, mặt trong lòng hộp tối màu tạo chiều sâu thật, ruy băng và nơ có hình khối, giấy tissue bay khỏi hộp khi mở nắp, tia sáng quay chậm sau hộp lúc nắp mở, và nghiêng theo con trỏ chuột (pointer tilt, chỉ trên máy có chuột) — không cần WebGL, không tải thư viện từ CDN.
- **Animation phủ khắp hành trình**: hộp "thở" và xoay nhẹ liên tục; thiệp lật 3D vào, từng dòng trồi lên nối tiếp, ánh champagne quét qua chữ một lần, cành hoa trang trí "vẽ nét" dần; phong bì nghiêng 3D khi hover; lá thư hiện lần lượt từng đoạn; thẻ lời nhắn nghiêng 3D theo con trỏ; modal pop có perspective; màn kết & màn tĩnh lặng stagger từng lớp. Tất cả tôn trọng `prefers-reduced-motion` và nằm dưới điều khiển của profile hiệu năng.
- **Hệ thống tự đánh giá cấu hình**: thu thập tín hiệu thiết bị + benchmark nhẹ 42 frame + probe giải mã, chọn 1 trong 3 profile (`Tiết kiệm / Cân bằng / Chất lượng cao`), giám sát runtime có hysteresis, người dùng có thể chọn thủ công (mặc định: Tự động). **Mọi profile đều giữ nguyên tính năng** — chỉ đổi chất lượng kỹ thuật (số hạt, DPR canvas, độ mờ bóng/độ trong kính).
- Ba phương thức tương tác đầy đủ: chuột, cảm ứng, bàn phím (Tab/Enter/Space/Escape), vùng nhấn ≥ 44px, focus indicator rõ.
- Hai bố cục có chủ đích: **mobile portrait** (dọc) và **desktop landscape** (copy & hộp quà cạnh nhau); thêm bố cục gọn riêng cho điện thoại/tablet ngang. Tôn trọng `prefers-reduced-motion` và safe-area (Dynamic Island, home indicator) qua `100dvh` + `env(safe-area-inset-*)`.

## Cấu trúc

```
Unwrap/
├── index.html      # khung semantic của cả hành trình (kèm sân kéo thả trái tim)
├── style.css       # thiết kế + hộp quà 3D + thử thách kéo tim + responsive + profile hiệu năng
├── heart.js        # thử thách kéo thả trái tim (DOM drag-and-drop, zone thu thập, khóa ending)
├── script.js       # hành trình, hệ hiệu năng, âm thanh SFX, hạt
├── config.js       # ★ TOÀN BỘ nội dung hiển thị nằm ở đây
├── README.md
├── LICENSE         # MIT; font OFL; audio tự sinh
└── assets/
    ├── audio/      # 8 hiệu ứng mp3 (tự tổng hợp, xem LICENSE) — KHÔNG có nhạc nền
    ├── fonts/      # Playfair Display + Dancing Script (SIL OFL 1.1, subset vi+latin)
    └── images/     # favicon.svg + apple-touch-icon.png
```

## Nội dung

Toàn bộ nội dung hiển thị nằm trong `config.js`:

- `recipientName`, `senderName`, `birthDateLabel`, `birthDateISO` — placeholder; điền nếu muốn cá nhân hóa.
- `landing.*`, `card.*`, `letter.*` (kể cả `letter.paragraphs`, `letter.signatureLabel`), `notes.items`, `ending.*`, `farewell.*` — lời chúc sinh nhật đã soạn sẵn.
- `ending.message` tách 2 đoạn bằng `\n\n` (CSS `.ending-message` dùng `white-space: pre-line`). `ending.invite` và `ending.signature` để trống `""` → ẩn. `letter.closing`, `letter.postscript` để trống `""` → ẩn.
- `farewell.sign` là chữ ký riêng của màn tạm biệt (`{sender}`), không dùng lại `ending.signature`.
- `heart.controlsKbd`, `heart.controlsTouch` — mô tả điều khiển thực tế (chuột/bàn phím kéo thả và chạm kéo trên cảm ứng).

**Riêng tư:** bản đã điền thông tin thật **không được commit** lên repo công khai. Hai cách:
- `git update-index --skip-worktree config.js`, hoặc
- tạo `config.personal.js` (đã bị `.gitignore` bỏ qua) chứa `window.GIFT_CONFIG_PERSONAL = {...}` và thêm `<script src="config.personal.js"></script>` ngay sau `config.js` trong `index.html` — script.js sẽ ưu tiên hợp nhất nó.

Không đặt thông tin cá nhân vào tên file, tên ảnh, commit message hay README.

## Chạy thử

Không cần build. Chỉ cần một static server (khuyến nghị, để âm thanh tải được file thật thay vì fallback):

```bash
cd Unwrap
python3 -m http.server 8080
# mở http://localhost:8080
```

Mở thẳng `index.html` (double-click) cũng chạy được: mọi tính năng vẫn hoạt động, âm thanh sẽ dùng nhánh WebAudio tự tổng hợp do giới hạn `file://` của trình duyệt.

## Hệ thống hiệu năng

| Profile | Áp dụng | Đổi gì (không mất tính năng) |
| --- | --- | --- |
| Tiết kiệm | máy yếu, `saveData`, pin yếu | Ít hạt hơn (burst ~42, ambient thấp), DPR canvas = 1, bỏ blur kính, bóng đổ mỏng hơn — **vẫn giữ mọi animation và hiệu ứng** |
| Cân bằng | mặc định tầm trung | ~84 hạt, DPR ≤ 1.5, blur kính nhẹ |
| Chất lượng cao | máy mạnh | ~150 hạt, DPR ≤ 2, bóng sâu hơn, cảm giác chuyển động đầy đủ nhất |

- Chế độ **Tự động** chấm điểm từ: `hardwareConcurrency`, `deviceMemory`, GPU renderer (nếu trình duyệt cho phép), benchmark 42 frame, probe giải mã audio, hỗ trợ `backdrop-filter`, `saveData`, pin. Không suy diễn cấu hình chính xác từ một tín hiệu duy nhất.
- Runtime monitor: fps < 22 trong ~6s → hạ tạm một mức (hysteresis 8s, không đổi trong lúc animation chính); fps ổn định > 50 → nâng cấp dần trở lại. Thay đổi chỉ ảnh hưởng số hạt/DPR/độ mờ bóng — **không tắt animation hay ẩn hiệu ứng nào**.
- Người dùng đổi thủ công trong bảng cài (nút góc phải trên), thông báo toast xác nhận, lựa chọn được ghi nhớ trong `localStorage` (2 khóa: `qt-perf`, `qt-sound` — chỉ thiết bị của bạn, không gửi đi đâu).

## Điều kiện mở màn kết thúc

Màn kết thúc chỉ mở khi người chơi **hoàn thành thử thách kéo tim với đủ 5/5 trái tim**. Gate nằm tập trung trong `goto('ending')` của `script.js` (dựa trên cờ `heartsDone`), không dựa vào việc ẩn/hiện nút. Thua (rớt ngoài zona) chỉ để tim rơi lại, không reset toàn bộ website.

## Tương thích & kiểm thử

Mã nguồn hướng tới responsive đầy đủ (320×640 … 1920×1080) và thiết bị cảm ứng (Android/iOS Safari, Chrome). **Chưa xác minh trên thiết bị thật**: mã được viết để chạy tốt trên nhiều cấu hình nhưng số liệu FPS thực tế cần đo trên máy thật. Nếu cần, bảng cài hiệu năng ở góc phải trên có thể chuyển thủ công sang "Tiết kiệm tài nguyên".

### Test kiểu iPhone khi không có iPhone

1. **Nhanh nhất, có sẵn**: Brave/Chrome → `F12` → `Ctrl+Shift+M` → chọn `iPhone 14 Pro`, bật touch emulation, throttle CPU 4x + Fast 3G. Test được responsive, 4 nút D-pad, vuốt, `100dvh`, console. **Nhược**: vẫn là engine Blink, không phải WebKit của Safari.
2. **Gần Safari nhất trên Windows**: Playwright + engine **WebKit** (tải bằng `npx playwright install webkit`), dùng context `devices['iPhone 13']` (`isMobile`, `hasTouch`, DPR 3) trỏ tới `http://127.0.0.1:8080`. Đây là engine WebKit thật, nên phát hiện được lỗi CSS/JS riêng của Safari mà DevTools Chrome bỏ sót.
3. **iPhone thật trên cloud**: BrowserStack / LambdaTest có trial — Safari/iOS thật 100% nhưng có giới hạn thời gian.

## Quyền riêng tư

- Không backend, không analytics, không tracking, không yêu cầu quyền, không gửi dữ liệu ra ngoài.
- `localStorage` chỉ lưu 2 lựa chọn giao diện (âm thanh, hiệu năng).
- Thông tin cá nhân (nếu có) chỉ tồn tại trong `config.js` cục bộ của bạn.

## Giấy phép

MIT — xem `LICENSE`. Font: SIL OFL 1.1. Âm thanh: tự sinh cho dự án này, không giới hạn sử dụng.