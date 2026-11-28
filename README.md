# TÀNG GÂY CÁC — đăng ký/đăng nhập starter

Starter React + Vite + Supabase cho website đọc/đăng truyện miễn phí.

## Bản hiện tại
- Đăng ký email/mật khẩu với Supabase Auth
- Đăng nhập và đăng xuất
- Hiển thị trạng thái tài khoản
- Responsive, giao diện tiếng Việt

## Chạy trên máy tính
1. Cài Node.js bản LTS.
2. Giải nén thư mục này.
3. Tạo file `.env` từ `.env.example`, nhập Project URL và Publishable key.
4. Mở terminal tại thư mục và chạy `npm install`, sau đó `npm run dev`.

## Đưa lên Cloudflare Pages
1. Đẩy mã nguồn lên GitHub (KHÔNG tải file `.env` lên GitHub).
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Chọn repository.
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Trong Settings → Environment variables, thêm:
   - `VITE_SUPABASE_URL` = Project URL Supabase
   - `VITE_SUPABASE_PUBLISHABLE_KEY` = Publishable key
7. Deploy.
8. Trong Supabase → Authentication → URL Configuration, thêm URL website đã deploy vào Site URL và Redirect URLs.

## Bảo mật
Publishable key dùng được ở frontend; KHÔNG đưa Secret key/service_role key, mật khẩu database hoặc token riêng tư vào frontend/GitHub. Bảo vệ dữ liệu bằng RLS và policy.

## Chưa có trong bản này
Đăng truyện/chương, hồ sơ tác giả, thư viện, lịch sử đọc, bình luận, tìm kiếm truyện từ database, kiểm duyệt/admin. Đây là starter đăng ký/đăng nhập, chưa phải nền tảng hoàn chỉnh.
