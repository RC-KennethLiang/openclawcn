"use client";

import { Quote } from "lucide-react";

const quotes = [
  {
    text: "OpenClaw 是有史以来最重要的软件发布之一。",
    author: "Jensen Huang",
    role: "英伟达 CEO",
    avatar: "🎓",
  },
  {
    text: "这是一个真正的突破——AI 智能体时代已经到来，比任何预期都要早。",
    author: "科技分析师",
    role: "Bloomberg Law",
    avatar: "⚖️",
  },
  {
    text: "从 9000 到 60000 颗 GitHub Star，仅用了几天。这说明了一切。",
    author: "开源社区",
    role: "GitHub Trending",
    avatar: "⭐",
  },
  {
    text: "OpenClaw 让普通人也能拥有一个 24/7 全天候的 AI 助手，就像钢铁侠的 Jarvis。",
    author: "DigitalOcean",
    role: "技术评测",
    avatar: "🚀",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-dark-600 bg-dark-700/30 text-xs font-medium text-dark-200 mb-4">
            <Quote size={11} className="text-brand-400" />
            媒体评价
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            全球开发者和媒体的高度认可
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quotes.map((q) => (
            <div
              key={q.author}
              className="glass-card rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="text-brand-400/60">
                <Quote size={20} />
              </div>
              <p className="text-sm text-dark-100 leading-relaxed flex-1 italic">
                &ldquo;{q.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-dark-700/50">
                <div className="w-9 h-9 rounded-full bg-dark-600 flex items-center justify-center text-lg">
                  {q.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    {q.author}
                  </div>
                  <div className="text-xs text-dark-400">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
