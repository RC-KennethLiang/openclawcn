import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw — 您的个人AI助手",
  description:
    "OpenClaw 是一款开源自主AI智能体，运行在您自己的设备上，通过您已使用的通讯渠道与您互动。支持WhatsApp、Telegram、Slack、Discord等50+平台。",
  keywords: ["AI助手", "人工智能", "智能体", "开源", "OpenClaw", "自动化"],
  authors: [{ name: "OpenClaw" }],
  openGraph: {
    title: "OpenClaw — 您的个人AI助手",
    description: "运行在您自己设备上的开源AI智能体，支持任意操作系统，任意平台。",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenClaw — 您的个人AI助手",
    description: "运行在您自己设备上的开源AI智能体，支持任意操作系统，任意平台。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Noto+Sans+SC:wght@300;400;500;600;700;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-900 text-dark-50 antialiased">{children}</body>
    </html>
  );
}
