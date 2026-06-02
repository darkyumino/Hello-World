/**
 * Page Component - Trang chủ của ứng dụng (Home Page)
 * 
 * File này là trang chính được hiển thị khi truy cập root URL "/"
 * Trong Next.js 14 App Router, tất cả file "page.tsx" là các route
 * 
 * Nội dung:
 * - Hiển thị tiêu đề "Hello, World!"
 * - Thêm một đoạn mô tả ngắn
 * - Sử dụng CSS classes từ globals.css
 */

export default function Home() {
  return (
    <main>
      {/* Container chính cho nội dung */}
      <div className="content-container">
        
        {/* Tiêu đề chính - "Hello, World!" */}
        <h1 className="title">Hello, World!</h1>
        
        {/* Đường trang trí - Accent line */}
        <div className="accent-line"></div>
        
        {/* Đoạn mô tả */}
        <p className="description">
          Chào mừng bạn đến với trang web Next.js đơn giản này. 
          Được xây dựng với Next.js 14, App Router, TypeScript 
          và CSS thuần (vanilla CSS) - không có Tailwind hay CSS-in-JS.
        </p>
      </div>
    </main>
  );
}
