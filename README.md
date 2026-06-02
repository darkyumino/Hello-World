# Hello World - Next.js 14 + Vanilla CSS

Một website đơn giản "Hello, World!" được xây dựng bằng **Next.js 14** (App Router) và **CSS thuần** (vanilla CSS).

## 📋 Yêu cầu

- Node.js 18.17+ hoặc 19+
- npm, yarn, pnpm, hoặc bun

## 🚀 Hướng dẫn cài đặt và chạy

### 1. Cài đặt dependencies
```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

### 2. Chạy ở chế độ development
```bash
npm run dev
# hoặc
yarn dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt để xem kết quả.

### 3. Build cho production
```bash
npm run build
```

### 4. Chạy ở chế độ production
```bash
npm start
```

## 📁 Cấu trúc dự án

```
Hello-World/
├── app/
│   ├── page.tsx           # Trang chủ (Home Page) - Hiển thị "Hello, World!"
│   ├── layout.tsx         # Root Layout - Cấu trúc HTML chính
│   └── globals.css        # CSS toàn cục - Styles cho tất cả trang
├── package.json           # Dependencies và scripts
├── tsconfig.json          # Cấu hình TypeScript
├── next.config.js         # Cấu hình Next.js
├── .gitignore             # File/folder bị bỏ qua bởi Git
└── README.md              # Tài liệu này
```

## 📝 Giải thích từng file

### `app/page.tsx`
**Trang chủ của ứng dụng**
- Hiển thị tiêu đề "Hello, World!" với class `title`
- Một đoạn mô tả với class `description`
- Đường trang trí (accent line) với class `accent-line`
- Tất cả nội dung được căn giữa bằng CSS Flexbox

### `app/layout.tsx`
**Layout gốc cho toàn bộ ứng dụng**
- Định nghĩa metadata (tiêu đề, mô tả) cho SEO
- Bọc toàn bộ nội dung trong HTML5 semantic structure
- Import `globals.css` để áp dụng styles toàn cục

### `app/globals.css`
**File CSS chính - Chứa tất cả các styles**

**Các thành phần chính:**

1. **CSS Variables (`:root`)**
   - Màu sắc: primary, secondary, accent
   - Font families và sizes
   - Transitions và animations

2. **Reset CSS**
   - Loại bỏ margin/padding mặc định
   - Box-sizing: border-box

3. **Animations**
   - `fadeIn`: Làm mờ dần khi trang tải
   - `slideDown`: Trượt xuống khi nội dung hiện ra
   - `glow`: Hiệu ứng sáng/tối cho tiêu đề

4. **Layout**
   - `main`: Flexbox để căn giữa nội dung (chiều dọc & ngang)
   - `.content-container`: Container cho nội dung

5. **Typography**
   - `.title`: Tiêu đề lớn với glow effect
   - `.description`: Đoạn mô tả với hover effect

6. **Responsive Design**
   - Mobile-first approach
   - Media queries cho tablets và desktop

7. **Accessibility**
   - Hỗ trợ `prefers-reduced-motion` cho người sử dụng bị chứng rối loạn động

### `package.json`
**Quản lý dependencies**
- `next`: Framework React fullstack
- `react` & `react-dom`: Libraries React
- TypeScript và type definitions
- Scripts: `dev`, `build`, `start`, `lint`

### `tsconfig.json`
**Cấu hình TypeScript**
- Cấu hình compiler options
- Path aliases (`@/*`)
- Strict mode cho type safety

### `next.config.js`
**Cấu hình Next.js**
- React Strict Mode

## ✨ Các tính năng

✅ **Next.js 14 App Router** - Routing dựa trên folder structure  
✅ **TypeScript** - Type safety cho JavaScript  
✅ **Vanilla CSS** - CSS thuần, không có framework CSS  
✅ **CSS Variables** - Dễ dàng tùy chỉnh màu sắc và fonts  
✅ **Animations** - Fade-in, slide-down, glow effects  
✅ **Responsive Design** - Hoạt động tốt trên mobile, tablet, desktop  
✅ **Accessibility** - Hỗ trợ `prefers-reduced-motion`  
✅ **Code Comments** - Code được comment chi tiết  

## 🎨 Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa các CSS variables trong `app/globals.css`:

```css
:root {
  --primary-color: #0a0e27;      /* Màu nền chính */
  --secondary-color: #1a1f3a;    /* Màu nền phụ */
  --accent-color: #00d4ff;       /* Màu nhấn - Tiêu đề */
  --text-primary: #ffffff;       /* Màu text chính */
  --text-secondary: #b0b0b0;     /* Màu text phụ */
}
```

### Thay đổi kích thước font
```css
:root {
  --font-size-h1: 3.5rem;        /* Tiêu đề lớn */
  --font-size-h2: 2rem;          /* Tiêu đề nhỏ */
  --font-size-body: 1.125rem;    /* Text thường */
}
```

### Thêm nội dung mới
Chỉnh sửa `app/page.tsx` để thêm các element mới (sections, buttons, etc.)

## 🔧 Các lệnh tiện ích

```bash
# Development
npm run dev           # Chạy ở chế độ development

# Production
npm run build         # Build cho production
npm start             # Chạy production build

# Linting
npm run lint          # Kiểm tra code quality
```

## 📚 Tài liệu tham khảo

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [MDN Web Docs - CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)

## 📄 Giấy phép

Dự án này được cấp phép dưới MIT License.

---

**Tạo bởi:** Darkyumino  
**Ngày tạo:** 2026  
**Next.js Version:** 14+  
**Node Version:** 18.17+ hoặc 19+
