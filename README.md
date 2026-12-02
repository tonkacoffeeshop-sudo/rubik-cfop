# Học giải Rubik CFOP

Web app học giải Rubik 3x3 theo CFOP cho cả nhà (Daddy & Ben): khoá học 19 bài có test, hành trình 15 bài nhỏ cho bé, chế độ làm theo, bài tự luyện, trò chơi Đoán động tác, bấm giờ.

- Chạy như app (PWA): cài lên màn hình chính, dùng được khi không có mạng sau lần mở đầu.
- Toàn bộ app nằm trong `public/index.html` (không cần build).
- Tiến độ tự động lưu lên Cloudflare (Durable Object `DataStore`, tạo tự động khi deploy) và đồng bộ giữa các máy; vẫn có bản lưu trong trình duyệt để dùng khi mất mạng.
- Ai có link đều xem/sửa được tiến độ – chỉ nên chia sẻ link trong gia đình.

## Triển khai lên Cloudflare Workers

Cách dễ nhất – nối thẳng GitHub:

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. Chọn repo này. Build command: để trống. Deploy command: `npx wrangler deploy`.
3. Bấm **Deploy**. Mỗi lần có commit mới lên nhánh `main`, Cloudflare tự triển khai lại.

Tên miền riêng `rubik.tonka.vn` được khai báo trong `wrangler.jsonc` (routes, custom_domain) và tự gắn khi deploy. Nếu deploy báo thiếu quyền: Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `rubik.tonka.vn`.

Chạy thử trên máy: `npx wrangler dev`.

## Cập nhật bản mới

Sửa `public/index.html`, đổi `VERSION` trong `public/sw.js` (ví dụ `rubik-v2`) để máy đã cài nhận bản mới, rồi commit lên `main`.
