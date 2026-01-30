# WebserviceManager - Hệ Thống Giám Sát An Toàn Đội Xe

Hệ thống quản lý toàn diện dựa trên web để giám sát và quản lý hoạt động đội xe với tính năng nhận diện khuôn mặt và an toàn lái xe theo thời gian thực.

## Tổng Quan

WebserviceManager là ứng dụng dashboard được xây dựng bằng React, được thiết kế cho quản lý đội xe doanh nghiệp. Ứng dụng cung cấp giám sát theo thời gian thực, quản lý tài xế, theo dõi sự kiện và phân tích an toàn để đảm bảo hoạt động đội xe tối ưu và an toàn cho tài xế.

## Tính Năng

- **Giám Sát Trực Tiếp**: Theo dõi và giám sát xe và tài xế theo thời gian thực
- **Quản Lý Tài Xế**: Quản lý hồ sơ tài xế toàn diện và theo dõi hiệu suất
- **Theo Dõi Sự Kiện**: Giám sát và phân tích các sự kiện và sự cố an toàn
- **Bảng Điều Khiển Phân Tích**: Thống kê trực quan và phân tích hoạt động đội xe
- **Tích Hợp Nhận Diện Khuôn Mặt**: Nhận diện tài xế và giám sát an toàn nâng cao

## Công Nghệ Sử Dụng

- **Framework Frontend**: React 19.2.4
- **Công Cụ Build**: Vite 6.2.0
- **Routing**: React Router DOM 7.13.0
- **Biểu Đồ**: Recharts 3.7.0
- **Ngôn Ngữ**: TypeScript 5.8.2

## Yêu Cầu Hệ Thống

- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn package manager

## Cài Đặt

1. Clone repository:
   ```bash
   git clone https://github.com/khangnguyenminh1501/WebManagerFacedetect.git
   cd WebserviceManager
   ```

2. Cài đặt dependencies:
   ```bash
   npm install
   ```

3. Cấu hình biến môi trường:
   - Sao chép file `.env.local` và thiết lập `GEMINI_API_KEY`
   ```bash
   GEMINI_API_KEY=your_api_key_here
   ```

## Chạy Ứng Dụng

### Chế Độ Development

Khởi động server development:
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

### Build Production

Build ứng dụng cho production:
```bash
npm run build
```

Xem trước bản build production:
```bash
npm run preview
```

## Cấu Trúc Dự Án

```
WebserviceManager/
├── components/          # Các component UI có thể tái sử dụng
│   ├── Header.tsx
│   └── Sidebar.tsx
├── pages/              # Các trang ứng dụng
│   ├── Overview.tsx
│   ├── LiveMonitoring.tsx
│   ├── DriverManagement.tsx
│   ├── Events.tsx
│   └── GenericPage.tsx
├── api.ts              # Tầng tích hợp API
├── constants.ts        # Các hằng số ứng dụng
├── types.ts            # Định nghĩa kiểu TypeScript
├── App.tsx             # Component ứng dụng chính
└── index.tsx           # Điểm khởi đầu ứng dụng
```

## Các Lệnh Có Sẵn

- `npm run dev` - Khởi động server development
- `npm run build` - Build cho production
- `npm run preview` - Xem trước bản build production

## Đóng Góp

- Tran Dinh Son
- Nguyen Minh Khang
   