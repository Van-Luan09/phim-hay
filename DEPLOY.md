# Hướng dẫn Deploy lên Vercel

## Các bước deploy:

### 1. Cấu hình biến môi trường trên Vercel:
Truy cập Vercel Dashboard → Project Settings → Environment Variables và thêm:

```
BASE_URL = https://ophim1.com
NEXT_PUBLIC_BASE_URL = https://ophim1.com  
IMG_URL = https://img.ophim.live/uploads/movies/
```

### 2. Build và Deploy:
```bash
npm run build
```

### 3. Kiểm tra các vấn đề thường gặp:

#### Lỗi không có dữ liệu:
- Kiểm tra biến môi trường đã được cấu hình đúng chưa
- Kiểm tra API endpoint có hoạt động không
- Xem logs trên Vercel để debug

#### Lỗi build:
- Đảm bảo tất cả dependencies đã được cài đặt
- Kiểm tra syntax lỗi trong code
- Xem build logs để tìm lỗi cụ thể

### 4. Tối ưu hóa:
- Sử dụng ISR (Incremental Static Regeneration) cho cache
- Thêm error boundaries cho các component
- Implement loading states

## Các file đã được cập nhật:
- `package.json` - Thêm dotenv dependency
- `next.config.mjs` - Cấu hình dotenv và env variables
- `jsconfig.json` - Cấu hình path aliases
- `src/lib/config.js` - Quản lý tất cả config và API endpoints
- `src/app/page.js` - Sử dụng config thay vì hardcode
- `src/components/Header.js` - Sử dụng config và path aliases
- `vercel.json` - Cấu hình deployment với functions

## Cài đặt dependencies:
```bash
npm install
```