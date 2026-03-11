"use client";

import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  产品: [
    { label: "功能介绍", href: "#features" },
    { label: "平台支持", href: "#platforms" },
    { label: "集成列表", href: "#integrations" },
    { label: "更新日志", href: "#" },
  ],
  开发者: [
    { label: "快速开始", href: "#" },
    { label: "API 文档", href: "#" },
    { label: "插件开发", href: "#" },
    { label: "贡献代码", href: "https://github.com/openclaw/openclaw" },
  ],
  社区: [
    { label: "GitHub", href: "https://github.com/openclaw/openclaw" },
    { label: "Discord 社区", href: "#" },
    { label: "Telegram 群组", href: "#" },
    { label: "Twitter", href: "#" },
  ],
  关于: [
    { label: "关于项目", href: "#" },
    { label: "使用条款", href: "#" },
    { label: "隐私政策", href: "#" },
    { label: "开源协议", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-dark-700/50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-800/30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-base">
                🦞
              </div>
              <span className="text-lg font-bold text-white">
                Open<span className="gradient-text">Claw</span>
              </span>
            </Link>
            <p className="text-sm text-dark-300 leading-relaxed mb-5 max-w-xs">
              您的专属开源 AI 智能助手。任意操作系统，任意平台，龙虾精神。
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-xs text-dark-200 hover:text-white rounded-lg border border-dark-600 hover:border-dark-500 hover:bg-dark-700/50 transition-all"
              >
                <Github size={13} />
                <span>GitHub</span>
                <ExternalLink size={10} className="opacity-50" />
              </a>
              <div className="flex items-center gap-1 px-3 py-2 text-xs text-dark-200 rounded-lg border border-dark-700/50 bg-dark-800/30">
                <span className="text-yellow-400">★</span>
                <span>60K+</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="col-span-1">
              <h4 className="text-xs font-bold text-dark-100 uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-sm text-dark-400 hover:text-dark-100 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-dark-700/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-dark-400">
            © {new Date().getFullYear()} OpenClaw. 采用{" "}
            <a
              href="#"
              className="text-dark-300 hover:text-white underline underline-offset-2 transition-colors"
            >
              MIT 协议
            </a>{" "}
            开源发布。
          </p>
          <div className="flex items-center gap-4 text-xs text-dark-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              全系统正常运行
            </span>
            <span>简体中文</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
