# OpenClaw 中文版 🦞

> OpenClaw 官方网站的简体中文版 Next.js 实现

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

访问 [http://localhost:3000](http://localhost:3000) 查看效果。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **样式**: Tailwind CSS v3
- **图标**: Lucide React
- **字体**: Inter + Noto Sans SC (Google Fonts)
- **语言**: TypeScript

## 项目结构

```
src/
├── app/
│   ├── layout.tsx      # 根布局，SEO 元数据
│   ├── page.tsx        # 主页
│   └── globals.css     # 全局样式，动画
├── components/
│   ├── Header.tsx      # 顶部导航栏（固定，滚动变色）
│   ├── Hero.tsx        # 英雄区域（带终端动画）
│   ├── Features.tsx    # 核心功能展示
│   ├── Integrations.tsx # 集成平台（含跑马灯）
│   ├── Testimonials.tsx # 媒体评价
│   ├── CTA.tsx         # 行动号召区域
│   └── Footer.tsx      # 页脚
```

## 设计特点

- 🌑 深色主题，橙色品牌色
- ✨ 动态终端启动动画
- 🎬 跑马灯集成展示
- 📱 完全响应式布局
- 🔤 简体中文优化排版
- ⚡ 玻璃拟态卡片效果
- 🌟 星空背景粒子效果
