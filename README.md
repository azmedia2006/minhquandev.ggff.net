# MINH QUÂN DEV (`minhquandev.ggff.net`)

Trang thông tin, bảng tin kỹ thuật và kho tra cứu **Antigravity Skills & Hướng dẫn thực chiến** của **Đoàn Minh Quân**, triển khai tĩnh trên **GitHub Pages** kết hợp **Cloudflare Edge DNS/TLS**.

- **Website:** https://minhquandev.ggff.net/
- **Tác giả:** Đoàn Minh Quân (`doanminhquan3322@gmail.com` · [@minhquan247](https://github.com/minhquan247))

---

## Các trang & Giao diện chuyên biệt

Mỗi tuyến nội dung được thiết kế giao diện riêng phù hợp với mục đích sử dụng:

| Đường dẫn | Chủ đề | Kiểu giao diện |
| :--- | :--- | :--- |
| [`/`](https://minhquandev.ggff.net/) | Bảng tin kỹ thuật & Giới thiệu tác giả | Giao diện **Facebook Newsfeed 3 cột** (Stories, lọc danh mục, tìm kiếm, Thích/Lưu bài, Sáng/Tối) |
| [`/skills-antigravity/`](https://minhquandev.ggff.net/skills-antigravity/) | Tra cứu **20 Lệnh & Skills** trên Google Antigravity | **Antigravity Prism App** (sidebar danh mục, tìm kiếm không dấu, copy nhanh, PWA) |
| [`/verify-antigravity-khong-can-sms/`](https://minhquandev.ggff.net/verify-antigravity-khong-can-sms/) | Hướng dẫn **Verify Antigravity không cần SMS** (Google Lens QR) | **Bài viết tối giản** (kiểu ghi chú đọc tập trung, Sáng/Tối) |
| [`/san-goi-google-one-an/`](https://minhquandev.ggff.net/san-goi-google-one-an/) | Quy trình quét gói miễn phí ẩn backend **Google One** (400GB / 5TB) | **Tài liệu kỹ thuật** (mục lục bên trái, bảng so sánh & ghi chú cảnh báo, Sáng/Tối) |
| [`/mien-phi-ten-mien-cv-ola/`](https://minhquandev.ggff.net/mien-phi-ten-mien-cv-ola/) | Nhận miễn phí **tên miền .CV 1 năm** tại Ola.cv (mã `HAXIN26`) | **Phiếu ưu đãi gọn** (copy mã khuyến mãi, 4 bước nhận, DNS Cloudflare) |
| [`/tut-khang-nghi-cam-chat-tiktok/`](https://minhquandev.ggff.net/tut-khang-nghi-cam-chat-tiktok/) | **TUT Kháng Nghị Cấm Chat TikTok** | **Phiếu hướng dẫn** (chuẩn bị, 4 bước kháng nghị, copy mẫu tiếng Anh) |

---

## Cấu trúc mã nguồn

```text
.
├── index.html                                # Trang chủ bảng tin (news.css)
├── news.css                                  # CSS giao diện bảng tin
├── skills-antigravity/
│   └── index.html                            # Trang tra cứu 20 Slash Commands & Skills (styles.css + script.js)
├── verify-antigravity-khong-can-sms/
│   └── index.html                            # Bài viết Verify QR Google Lens (verify.css)
├── verify.css                                # CSS giao diện checklist Verify
├── san-goi-google-one-an/
│   └── index.html                            # Bài viết quét ưu đãi ẩn Google One (lab.css)
├── lab.css                                   # CSS trang tài liệu kỹ thuật
├── mien-phi-ten-mien-cv-ola/
│   └── index.html                            # Bài viết nhận tên miền .CV miễn phí 1 năm (cv-domain.css)
├── cv-domain.css                             # CSS trang ưu đãi tên miền .CV
├── tut-khang-nghi-cam-chat-tiktok/
│   └── index.html                            # TUT Kháng Nghị Cấm Chat TikTok (tiktok-tut.css)
├── tiktok-tut.css                            # CSS trang TUT TikTok
├── styles.css                                # CSS giao diện Prism App (/skills-antigravity/)
├── script.js                                 # Logic tìm kiếm, lọc, copy, Dark Mode & đăng ký Service Worker
├── manifest.webmanifest                      # Cấu hình cài đặt PWA
├── sw.js                                     # Service Worker cache ngoại tuyến (antigravity-pwa-v14)
├── icon-180.png / icon-192.png / icon-512.png
├── icon.svg
├── CNAME                                     # Custom domain: minhquandev.ggff.net
└── .nojekyll                                 # Phục vụ trực tiếp tệp tĩnh trên GitHub Pages
```

---

## Tính năng chính

- **Tách riêng giao diện theo nội dung**: Bảng tin ở trang chủ dẫn tới giao diện Prism App cho Antigravity Skills và các trang playbook riêng cho từng hướng dẫn.
- **PWA & Hoạt động ngoại tuyến**: Hỗ trợ cài đặt lên màn hình chính trên Android/iOS/Desktop qua `manifest.webmanifest` và `sw.js`.
- **Đồng bộ chế độ Sáng / Tối**: Lưu trạng thái giao diện qua `localStorage` (`agy_prism_theme`).
- **Không phụ thuộc backend động**: Toàn bộ tài nguyên chạy thuần HTML/CSS/JS tĩnh, tải nhanh trên GitHub Pages & Cloudflare.
