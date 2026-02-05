# Gartner 魔力象限可视化

一个基于 React 的交互式 Gartner 魔力象限可视化工具，支持多个技术领域的魔力象限分析和对比。

## ✨ 特性

- 🎯 **三个独立魔力象限**
  - **Xray 协议魔力象限** - 代理协议生态分析
  - **容器与云服务魔力象限** - 云服务平台市场格局
  - **网络安全技术板块魔力象限** - 安全技术能力域分析

- 🔄 **实时切换**
  - 一键切换不同魔力象限
  - 自动更新标题、数据和策略建议
  - 流畅的交互体验

- 📊 **交互式可视化**
  - SVG 矢量图表，清晰美观
  - 点击节点查看详细分析
  - 快速选择按钮，方便对比

- 📱 **响应式设计**
  - 完美适配桌面端和移动端
  - 基于 Tailwind CSS 的现代化 UI
  - 暗色主题导航栏

## 🚀 快速开始

### 环境要求

- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm run dev
```

访问 http://localhost:3000 查看应用。

### 构建生产版本

```bash
pnpm run build
```

### 预览生产构建

```bash
pnpm run preview
```

## 📦 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite 6** - 构建工具
- **Tailwind CSS 3** - 样式框架
- **PostCSS** - CSS 处理

## 📂 项目结构

```
├── index.html          # HTML 入口
├── index.tsx          # React 主应用
├── index.css          # 样式文件
├── package.json       # 项目配置
├── tsconfig.json      # TypeScript 配置
├── vite.config.ts     # Vite 配置
├── tailwind.config.js # Tailwind 配置
├── postcss.config.js  # PostCSS 配置
└── README.md         # 项目文档
```

## 🎨 数据结构

每个魔力象限包含以下数据：

```typescript
interface QuadrantData {
  id: string;           // 唯一标识
  title: string;        // 标题
  subtitle: string;    // 副标题
  badge: string;        // 徽章文字
  technologies: Technology[];  // 技术列表
  summary: {           // 策略建议
    core: string;       // 核心首选
    future: string;     // 未来投资
    niche: string;      // 场景化选择
  };
}

interface Technology {
  id: string;          // 唯一标识
  name: string;        // 完整名称
  shortName: string;   // 简短名称
  x: number;          // 愿景完整性 (0-100)
  y: number;          // 执行能力 (0-100)
  quadrant: string;    // 象限分类
  summary: string;     // 概述
  details: string[];   // 详细分析
  recommendation: string;  // 战略建议
}
```

## 📊 魔力象限说明

### 象限分类

- **领导者 (Leaders)** - 高执行能力 + 高愿景完整性
- **挑战者 (Challengers)** - 高执行能力 + 中等愿景完整性
- **有远见者 (Visionaries)** - 中等执行能力 + 高愿景完整性
- **特定领域者 (Niche Players)** - 中等执行能力 + 低愿景完整性

### 坐标轴说明

- **X 轴**：愿景完整性（Completeness of Vision）
  - 左侧：愿景保守/狭窄
  - 右侧：愿景前瞻/完整

- **Y 轴**：执行能力（Ability to Execute）
  - 底部：执行能力弱
  - 顶部：执行能力强

## 🎯 使用场景

1. **技术选型决策** - 通过可视化对比不同技术的执行能力和愿景完整性
2. **战略规划** - 基于象限位置制定技术投资优先级
3. **团队培训** - 直观展示技术格局和市场趋势
4. **方案演示** - 在技术汇报中使用魔力象限可视化

## 📝 魔力象限内容

### 1. Xray 协议魔力象限

基于 2026 年技术背景，分析 Xray-core 协议生态：

- **领导者**：VLESS + REALITY、VLESS + XTLS-Vision
- **挑战者**：Trojan、Hysteria2
- **有远见者**：XHTTP (SplitHTTP)、TUIC v5
- **特定领域者**：VMess、Shadowsocks

### 2. 容器与云服务魔力象限

2025 年容器与云服务平台全景分析：

- **领导者**：AWS (ECS/EKS)、Azure (AKS)、GCP (GKE)
- **挑战者**：阿里云 (ACK)、IBM/Red Hat (OpenShift)
- **有远见者**：Cloudflare、Railway/Render/Fly.io
- **特定领域者**：Oracle/VMware (Tanzu)

### 3. 网络安全技术板块魔力象限

基于 Gartner 魔力象限方法论的安全技术能力域分析：

- **领导者**：IAM、ZTNA、CNAPP、NDR/XDR、SSE
- **有远见者**：威胁情报 (TI)、去 IP 化身份
- **特定领域者**：传统 IP 基础访问控制

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**Made with ❤️ using React & Tailwind CSS**
