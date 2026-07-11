# Đồng Mỹ Nghệ Phúc Long

Website giới thiệu và bán các sản phẩm đồ đồng mỹ nghệ, được xây dựng bằng React, Vite và Tailwind CSS.

## Chức năng hiện có

- Hiển thị danh sách sản phẩm đồ đồng.
- Lọc sản phẩm theo danh mục.
- Tìm kiếm theo tên và mô tả.
- Hiển thị giá, hình ảnh, mô tả và nhãn nổi bật.
- Thêm sản phẩm mới bằng biểu mẫu trên website.
- Lưu sản phẩm tự thêm vào `localStorage` của trình duyệt.
- Giao diện responsive cho máy tính và điện thoại.

## Công nghệ sử dụng

- React 18
- Vite 7
- Tailwind CSS 3
- React Router
- Lucide React

## Yêu cầu

- Node.js 20 trở lên
- npm

Kiểm tra phiên bản đang sử dụng:

```bash
node -v
npm -v
```

## Cài đặt

Tại thư mục gốc của dự án, chạy:

```bash
npm install
```

Nếu gặp lỗi quyền truy cập thư mục npm trên macOS:

```bash
sudo chown -R "$(id -u)":"$(id -g)" ~/.npm
npm install
```

Không nên chạy `sudo npm install`.

## Chạy môi trường phát triển

```bash
npm run dev
```

Mở trình duyệt tại:

```text
http://localhost:3000
```

## Build production

```bash
npm run build
```

Kết quả build nằm tại:

```text
dist/apps/web
```

Nếu cuối terminal xuất hiện dòng tương tự dưới đây thì build đã thành công:

```text
✓ built in 1.59s
```

## Xem thử bản production

```bash
npx vite preview --config apps/web/vite.config.js --outDir dist/apps/web
```

Sau đó mở địa chỉ được hiển thị trong terminal, thường là:

```text
http://localhost:4173
```

## Deploy nhanh với Netlify

1. Chạy `npm run build`.
2. Truy cập [Netlify Drop](https://app.netlify.com/drop).
3. Đăng nhập Netlify.
4. Kéo thư mục `dist/apps/web` vào trang Netlify Drop.
5. Chờ Netlify tạo đường dẫn dạng `https://ten-website.netlify.app`.
6. Gửi đường dẫn đó cho khách hàng.

## Cấu trúc chính

```text
do-dong-store/
├── apps/web/
│   ├── src/
│   │   ├── components/       # Các component giao diện
│   │   ├── data/products.js  # Dữ liệu sản phẩm mặc định
│   │   ├── pages/HomePage.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── dist/apps/web/            # Kết quả sau khi build
└── package.json
```

## Quản lý sản phẩm hiện tại

Mở `/admin` để đăng nhập và quản lý sản phẩm. Tài khoản demo mặc định:

```text
Tên đăng nhập: admin
Mật khẩu: dat3006
```

Dữ liệu hiện chỉ được lưu trong `localStorage` của trình duyệt đang sử dụng.

Điều đó có nghĩa là:

- Tải lại trang trên cùng trình duyệt vẫn thấy sản phẩm.
- Khách truy cập từ máy hoặc trình duyệt khác sẽ không thấy sản phẩm vừa thêm.
- Xóa dữ liệu trình duyệt sẽ làm mất các sản phẩm tự thêm.
- Tài khoản demo phía frontend không đủ an toàn để sử dụng như hệ thống production.

Để quản lý sản phẩm thật trên nhiều thiết bị, dự án cần bổ sung đăng nhập admin, API và cơ sở dữ liệu như Supabase hoặc backend Node.js.

## Thông tin cần thay trước khi sử dụng chính thức

- Số hotline `0987 654 321`.
- Email `lienhe@phuclongdong.vn`.
- Địa chỉ xưởng.
- Hình ảnh và nội dung sản phẩm.
- Quyền truy cập nút thêm sản phẩm.

## Các lệnh hữu ích

```bash
npm run dev     # Chạy website để phát triển
npm run build   # Build bản production
npm run lint    # Kiểm tra mã nguồn
```

> Lưu ý: lệnh lint cần cấu hình ESLint 9 trước khi sử dụng ổn định.
