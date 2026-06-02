import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "恐怖书架",
  description: "一个无登录、无数据库的个人小说阅读网站。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
