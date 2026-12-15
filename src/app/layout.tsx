import type { Metadata } from "next";
import Navigation from "./navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "工具狂 · 实用工具箱", template: "%s · 工具狂" },
  description: "财务、生活、成长与健康工具，提供计算器和图解练习。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Navigation />
        <main className="shell py-6 md:py-8">{children}</main>
      </body>
    </html>
  );
}
