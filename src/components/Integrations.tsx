"use client";

import { Layers } from "lucide-react";

const categories = [
  {
    name: "通讯平台",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    items: [
      { name: "WhatsApp", emoji: "💬" },
      { name: "Telegram", emoji: "✈️" },
      { name: "Slack", emoji: "🎯" },
      { name: "Discord", emoji: "🎮" },
      { name: "iMessage", emoji: "💙" },
      { name: "Signal", emoji: "🔒" },
      { name: "微信", emoji: "💚" },
      { name: "Teams", emoji: "🏢" },
    ],
  },
  {
    name: "AI 模型",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    items: [
      { name: "Claude", emoji: "🤖" },
      { name: "GPT-4", emoji: "✨" },
      { name: "DeepSeek", emoji: "🔍" },
      { name: "Gemini", emoji: "♊" },
      { name: "Llama", emoji: "🦙" },
      { name: "Mistral", emoji: "💨" },
    ],
  },
  {
    name: "生产力工具",
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    items: [
      { name: "Gmail", emoji: "📧" },
      { name: "日历", emoji: "📅" },
      { name: "GitHub", emoji: "🐙" },
      { name: "Notion", emoji: "📝" },
      { name: "Jira", emoji: "🔷" },
      { name: "终端", emoji: "⌨️" },
    ],
  },
  {
    name: "自动化 & 设备",
    color: "text-brand-400",
    bgColor: "bg-brand-500/10",
    borderColor: "border-brand-500/20",
    items: [
      { name: "Cron 任务", emoji: "⏰" },
      { name: "Webhooks", emoji: "🪝" },
      { name: "HomeKit", emoji: "🏠" },
      { name: "Spotify", emoji: "🎵" },
      { name: "iOS", emoji: "📱" },
      { name: "Android", emoji: "🤖" },
    ],
  },
];

const platforms = [
  { name: "macOS", icon: "🍎", desc: "原生菜单栏 App" },
  { name: "Linux", icon: "🐧", desc: "完整 CLI 支持" },
  { name: "Windows", icon: "🪟", desc: "跨平台运行" },
  { name: "iOS", icon: "📱", desc: "移动端节点" },
  { name: "Android", icon: "🤖", desc: "设备指令集" },
  { name: "Docker", icon: "🐳", desc: "容器化部署" },
];

// Infinite scroll marquee rows
const row1 = [
  "WhatsApp",
  "Telegram",
  "Slack",
  "Discord",
  "Claude",
  "GPT-4",
  "iMessage",
  "Signal",
  "DeepSeek",
  "Notion",
  "GitHub",
  "Gmail",
];
const row2 = [
  "iOS",
  "Android",
  "macOS",
  "Linux",
  "Spotify",
  "HomeKit",
  "Webhooks",
  "Cron",
  "Teams",
  "Gemini",
  "Mistral",
  "Jira",
];

export default function Integrations() {
  return (
    <section
      id="integrations"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-dark-600 bg-dark-700/30 text-xs font-medium text-dark-200 mb-4">
            <Layers size={11} className="text-brand-400" />
            平台集成
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
            连接您的数字世界
          </h2>
          <p className="text-base sm:text-lg text-dark-300 max-w-2xl mx-auto">
            50+ 个集成覆盖通讯、AI模型、生产力工具和智能设备，
            <br className="hidden sm:block" />
            OpenClaw 无缝融入您的工作流。
          </p>
        </div>

        {/* Marquee rows */}
        <div className="relative mb-16 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark-900 to-transparent z-10 pointer-events-none" />

          {/* Row 1 */}
          <div className="flex gap-3 mb-3 overflow-hidden">
            <div className="flex gap-3 animate-[marquee_30s_linear_infinite] shrink-0">
              {[...row1, ...row1].map((name, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-4 py-2 rounded-full border border-dark-600/60 bg-dark-800/40 text-sm text-dark-200 font-medium whitespace-nowrap"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 (reverse) */}
          <div className="flex gap-3 overflow-hidden">
            <div className="flex gap-3 animate-[marquee_25s_linear_infinite_reverse] shrink-0">
              {[...row2, ...row2].map((name, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-4 py-2 rounded-full border border-dark-600/60 bg-dark-800/40 text-sm text-dark-200 font-medium whitespace-nowrap"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="glass-card rounded-2xl p-5 hover:border-dark-500/50"
            >
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${cat.bgColor} border ${cat.borderColor} mb-4`}
              >
                <span className={`text-xs font-bold ${cat.color}`}>
                  {cat.name}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-dark-600/30 transition-colors"
                  >
                    <span className="text-base">{item.emoji}</span>
                    <span className="text-xs text-dark-200 font-medium truncate">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Platforms */}
        <div id="platforms">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 tracking-tight">
              支持所有平台
            </h3>
            <p className="text-dark-300 text-sm sm:text-base">
              无论您使用什么设备，OpenClaw 都能完美运行
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="glass-card rounded-xl p-4 text-center group hover:border-brand-500/30"
              >
                <div className="text-3xl mb-2 float-animation group-hover:scale-110 transition-transform">
                  {platform.icon}
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  {platform.name}
                </div>
                <div className="text-xs text-dark-400">{platform.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
