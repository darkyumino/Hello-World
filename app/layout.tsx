import type { Metadata } from 'next';
import './globals.css';

/**
 * Metadata - Thông tin meta cho trang web
 * Được sử dụng cho SEO và tiêu đề tab
 */
export const metadata: Metadata = {
  title: 'Hello World - Next.js',
  description: 'A simple Hello World website built with Next.js 14 and vanilla CSS',
  keywords: ['Next.js', 'React', 'TypeScript', 'CSS', 'Hello World'],
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
};

/**
 * RootLayout - Component layout gốc cho ứng dụng
 * 
 * Phần này:
 * - Bao quanh toàn bộ nội dung của ứng dụng
 * - Định nghĩa cấu trúc HTML chính (html, body)
 * - Áp dụng global styles (globals.css)
 * 
 * @param children - Các component con sẽ được render vào đây
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
