"use client";

import { useState, useEffect } from "react";
import { Github, ArrowRight, Star, Terminal, Zap } from "lucide-react";

const terminalLines = [
  { prefix: "$ ", text: "openclaw start", delay: 0 },
  { prefix: "", text: "🦞 OpenClaw 正在启动...", delay: 800 },
  { prefix: "", text: "✓ 连接到 Claude 模型", delay: 1600 },
  { prefix: "", text: "✓ WhatsApp 已就绪", delay: 2200 },
  { prefix: "", text: "✓ Telegram 已就绪", delay: 2800 },
  { prefix: "", text: "✓ 50+ 集成已激活", delay: 3400 },
  { prefix: "", text: "🚀 OpenClaw 已上线，随时待命！", delay: 4000 },
];

const stats = [
  { value: "60K+", label: "GitHub Stars" },
  { value: "50+", label: "平台集成" },
  { value: "24/7", label: "全天候运行" },
  { value: "100%", label: "开源免费" },
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [stars, setStars] = useState<
    { x: number; y: number; size: number; delay: number }[]
  >([]);

  useEffect(() => {
    // Generate random stars
    const generated = Array.from({ length: 60 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
    }));
    setStars(generated);

    // Animate terminal lines
    terminalLines.forEach((line, idx) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, idx]);
      }, line.delay);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background elements */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-hero-glow" />

      {/* Animated stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: 0.3 + Math.random() * 0.4,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-600/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center">
          {/* Announcement badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 text-sm font-medium text-brand-300 mb-8 shine-badge">
            <Zap size={13} className="text-brand-400" />
            <span>全球最快速增长的开源AI项目</span>
            <span className="flex items-center gap-1 text-dark-200">
              <Star size={11} className="text-yellow-400 fill-yellow-400" />
              60K+
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
            <span className="block text-white">您的专属</span>
            <span className="block gradient-text mt-1">AI 智能助手</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl text-dark-200 max-w-3xl mx-auto leading-relaxed mb-4">
            任意操作系统 &nbsp;·&nbsp; 任意平台 &nbsp;·&nbsp; 龙虾精神 🦞
          </p>
          <p className="text-base sm:text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed mb-10">
            在您自己的设备上运行的开源AI智能体，通过您已在使用的通讯软件，
            帮您完成真实的任务——而不仅仅是聊天。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#get-started"
              id="get-started"
              className="group relative flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 shadow-2xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>免费开始使用</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-400 to-brand-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity -z-10" />
            </a>
            <a
              href="https://github.com/openclaw/openclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-dark-100 hover:text-white rounded-xl border border-dark-600 hover:border-dark-400 bg-dark-800/50 hover:bg-dark-700/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              <Github size={18} />
              <span>查看源代码</span>
              <Star
                size={14}
                className="text-yellow-400 fill-yellow-400 opacity-80"
              />
              <span className="text-sm text-dark-300">60K</span>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-700/30 rounded-2xl overflow-hidden max-w-3xl mx-auto border border-dark-700/30 mb-16">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-dark-800/50 backdrop-blur-sm px-6 py-5 text-center hover:bg-dark-700/50 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-dark-300 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Terminal preview */}
          <div className="max-w-2xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden border border-dark-600/50 shadow-2xl shadow-black/50">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-dark-700/80 border-b border-dark-600/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-2 text-xs text-dark-300 font-mono">
                    <Terminal size={11} />
                    <span>终端 — openclaw</span>
                  </div>
                </div>
              </div>
              {/* Terminal body */}
              <div className="bg-dark-900/95 p-5 text-left font-mono text-sm min-h-[220px]">
                {terminalLines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`transition-all duration-500 ${
                      visibleLines.includes(idx)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                  >
                    <span className="text-brand-400 font-bold">
                      {line.prefix}
                    </span>
                    <span
                      className={
                        idx === 0
                          ? "text-dark-100"
                          : idx === terminalLines.length - 1
                            ? "text-green-400"
                            : "text-dark-200"
                      }
                    >
                      {line.text}
                    </span>
                  </div>
                ))}
                {visibleLines.length === terminalLines.length && (
                  <div className="mt-2">
                    <span className="text-brand-400 font-bold">$ </span>
                    <span className="inline-block w-2 h-4 bg-brand-400 cursor-blink align-middle" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-dark-400" />
        <div className="w-1.5 h-1.5 rounded-full bg-dark-400" />
      </div>
    </section>
  );
}
