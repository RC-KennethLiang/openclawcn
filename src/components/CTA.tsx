"use client";

import { Github, ArrowRight, Terminal, BookOpen } from "lucide-react";

const installCommands = [
  {
    label: "Homebrew (macOS)",
    cmd: "brew install openclaw/tap/openclaw",
  },
  {
    label: "Docker",
    cmd: "docker run -it --rm openclaw/openclaw",
  },
  {
    label: "npm",
    cmd: "npx openclaw@latest start",
  },
];

export default function CTA() {
  return (
    <section id="docs" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-brand-500/8 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA block */}
        <div className="relative rounded-3xl overflow-hidden border border-dark-600/50 p-8 sm:p-12 text-center mb-12">
          {/* Inner gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 via-dark-800/50 to-dark-900 -z-0" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

          <div className="relative z-10">
            <div className="text-5xl mb-6 float-animation inline-block">
              🦞
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              立即开启您的
              <br />
              <span className="gradient-text">AI 智能助手之旅</span>
            </h2>
            <p className="text-base sm:text-lg text-dark-300 max-w-xl mx-auto mb-8 leading-relaxed">
              加入全球数十万开发者的行列，用 OpenClaw
              打造属于您自己的个人AI助手。完全免费，完全开源。
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href="https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 shadow-2xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Github size={18} />
                <span>在 GitHub 上获取</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#"
                className="group flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-dark-100 hover:text-white rounded-xl border border-dark-600 hover:border-dark-400 bg-dark-800/50 hover:bg-dark-700/50 transition-all duration-300 hover:-translate-y-0.5"
              >
                <BookOpen size={18} />
                <span>查看文档</span>
              </a>
            </div>

            {/* Install commands */}
            <div className="max-w-lg mx-auto">
              <div className="text-xs text-dark-400 mb-3 flex items-center gap-2 justify-center">
                <Terminal size={11} />
                快速安装
              </div>
              <div className="space-y-2">
                {installCommands.map((cmd) => (
                  <div
                    key={cmd.label}
                    className="flex items-center gap-3 bg-dark-900/80 border border-dark-700/60 rounded-xl px-4 py-3 text-left group hover:border-dark-600 transition-colors cursor-pointer"
                    onClick={() =>
                      navigator.clipboard?.writeText(cmd.cmd)
                    }
                  >
                    <span className="text-xs text-dark-400 min-w-[110px] font-medium">
                      {cmd.label}
                    </span>
                    <span className="font-mono text-xs text-brand-300 flex-1 truncate">
                      {cmd.cmd}
                    </span>
                    <span className="text-xs text-dark-500 group-hover:text-dark-300 transition-colors flex-shrink-0">
                      复制
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Secondary links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: "📖",
              title: "快速入门指南",
              desc: "10 分钟内完成部署和配置",
              href: "#",
            },
            {
              icon: "💬",
              title: "加入社区",
              desc: "与全球开发者交流经验",
              href: "#",
            },
            {
              icon: "🔧",
              title: "开发者 API",
              desc: "自定义扩展和插件开发",
              href: "#",
            },
          ].map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-brand-500/20"
            >
              <div className="text-2xl group-hover:scale-110 transition-transform flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-sm font-bold text-white mb-1 group-hover:text-brand-300 transition-colors">
                  {item.title}
                </div>
                <div className="text-xs text-dark-400">{item.desc}</div>
              </div>
              <ArrowRight
                size={14}
                className="ml-auto text-dark-500 group-hover:text-brand-400 group-hover:translate-x-1 transition-all flex-shrink-0 mt-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
