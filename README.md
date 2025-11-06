# AI 图像生成器

一个基于 Next.js 构建的 AI 图像生成应用，复刻 raphael.app 的核心功能。

## 🌟 功能特性

- **文生图功能**: 输入文字描述，AI 生成对应图像
- **深色主题**: 现代化的黑色界面设计
- **实时生成**: 模拟真实的 AI 生成体验
- **图片下载**: 支持一键下载生成的图像
- **响应式设计**: 完美适配各种设备尺寸
- **错误处理**: 友好的错误提示和重试机制

## 🚀 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **组件**: shadcn/ui
- **图标**: Lucide React

## 📦 安装和运行

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 🎯 使用方法

1. 在输入框中输入图像描述（建议使用英文）
2. 点击"生成"按钮或按 Enter 键
3. 等待 2-4 秒的生成时间
4. 查看生成的图像结果
5. 点击"下载图像"保存图片

## 🔧 项目结构

```
ai-image-generator/
├── src/
│   ├── app/
│   │   ├── page.tsx          # 主页面组件
│   │   ├── layout.tsx        # 布局组件
│   │   └── globals.css       # 全局样式
│   ├── components/
│   │   └── ui/               # shadcn/ui 组件
│   └── lib/
│       └── utils.ts          # 工具函数
├── public/                   # 静态资源
├── package.json
├── tailwind.config.ts
└── README.md
```

## 🎨 界面预览

- 深色主题设计，紫色渐变强调色
- 简洁的卡片式布局
- 加载动画和状态反馈
- 响应式设计，移动端友好

## ⚡ 核心功能

### 模拟 API 逻辑
- 随机 2-4 秒生成时间
- 80% 成功率，20% 失败率
- 高质量示例图片展示
- 完整的错误处理机制

### 用户体验
- 键盘快捷键支持（Enter 生成）
- 禁用状态管理
- 实时加载反馈
- 图片悬停效果

## 🚀 部署

推荐使用 Vercel 部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ai-image-generator)

## 📄 许可证

MIT License

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
