"use client";

import {
  MessageSquare,
  Mic,
  Globe,
  Shield,
  Brain,
  Zap,
  Code2,
  RefreshCw,
  Layers,
} from "lucide-react";

const mainFeatures = [
  {
    icon: MessageSquare,
    title: "多平台消息集成",
    description:
      "支持 WhatsApp、Telegram、Slack、Discord、iMessage、Signal 等 20+ 通讯平台，在您习惯的渠道上与AI对话。",
    color: "from-blue-500/20 to-blue-600/10",
    iconColor: "text-blue-400",
    borderColor: "hover:border-blue-500/30",
  },
  {
    icon: Mic,
    title: "原生语音支持",
    description:
      "macOS、iOS 和 Android 上的原生语音交互，支持语音唤醒和对话模式，真正解放双手。",
    color: "from-purple-500/20 to-purple-600/10",
    iconColor: "text-purple-400",
    borderColor: "hover:border-purple-500/30",
  },
  {
    icon: Globe,
    title: "浏览器控制",
    description:
      "通过专用 Chromium 实例控制浏览器，自动化网页操作、数据提取和复杂的在线任务。",
    color: "from-green-500/20 to-green-600/10",
    iconColor: "text-green-400",
    borderColor: "hover:border-green-500/30",
  },
  {
    icon: Shield,
    title: "本地优先，隐私安全",
    description:
      "运行在您自己的设备上，数据不经过第三方服务器。完全掌控您的数据和隐私。",
    color: "from-brand-500/20 to-brand-600/10",
    iconColor: "text-brand-400",
    borderColor: "hover:border-brand-500/30",
  },
  {
    icon: Brain,
    title: "多 AI 模型支持",
    description:
      "集成 Claude、GPT-4、DeepSeek 等主流 AI 模型，根据任务需求智能切换最优模型。",
    color: "from-pink-500/20 to-pink-600/10",
    iconColor: "text-pink-400",
    borderColor: "hover:border-pink-500/30",
  },
  {
    icon: Zap,
    title: "自主执行真实任务",
    description:
      "不仅仅是聊天机器人——读取邮件、管理日历、运行终端命令、部署代码，全部自动完成。",
    color: "from-yellow-500/20 to-yellow-600/10",
    iconColor: "text-yellow-400",
    borderColor: "hover:border-yellow-500/30",
  },
];

const advancedFeatures = [
  {
    icon: Code2,
    title: "自我编程能力",
    desc: "可读取自身源码、重新配置并重启，动态扩展新能力。",
  },
  {
    icon: RefreshCw,
    title: "跨会话记忆",
    desc: "在多次对话之间保持上下文记忆，理解您的习惯和偏好。",
  },
  {
    icon: Layers,
    title: "多智能体协作",
    desc: "多智能体路由和工作区隔离，复杂任务并行处理。",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/30 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-dark-600 bg-dark-700/30 text-xs font-medium text-dark-200 mb-4">
            <Zap size={11} className="text-brand-400" />
            核心功能
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
            AI 能力的全新边界
          </h2>
          <p className="text-base sm:text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
            OpenClaw 不只是一个聊天工具——它是一个能真正执行任务的自主 AI
            智能体，
            <br className="hidden sm:block" />
            连接您的数字生活中的每一个角落。
          </p>
        </div>

        {/* Main feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {mainFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`glass-card rounded-2xl p-6 group cursor-default ${feature.borderColor}`}
              >
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}
                >
                  <Icon size={20} className={feature.iconColor} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-dark-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Advanced features row */}
        <div className="relative rounded-2xl overflow-hidden border border-dark-700/50">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 via-transparent to-brand-500/5 pointer-events-none" />
          <div className="relative grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-dark-700/50">
            {advancedFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-6 hover:bg-dark-700/20 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                    <Icon size={18} className="text-brand-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-dark-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* How it works */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
              工作原理
            </h2>
            <p className="text-dark-300 max-w-xl mx-auto text-sm sm:text-base">
              三步配置，即刻拥有您的专属 AI 智能助手
            </p>
          </div>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-brand-500/30 via-brand-400/50 to-brand-500/30" />

            {[
              {
                step: "01",
                title: "部署网关",
                desc: "在您的 Mac Mini、VPS 或任何设备上运行 OpenClaw 网关，只需一条命令。",
              },
              {
                step: "02",
                title: "连接平台",
                desc: "将您的 WhatsApp、Telegram、Slack 等通讯软件与 OpenClaw 配对，授权访问。",
              },
              {
                step: "03",
                title: "开始对话",
                desc: "直接在您的消息应用中下达指令，AI 会自主执行并实时反馈结果。",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-700 border border-dark-600 text-2xl font-black gradient-text mb-5 relative z-10">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-300 max-w-xs mx-auto leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
