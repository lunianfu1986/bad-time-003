# 🎮 Bad Time Simulator - Optimized Version

![Bad Time Simulator](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=for-the-badge&logo=typescript)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react)

完全优化的 Bad Time Simulator 网站，基于 Next.js 14 + TypeScript 构建。

## ✨ 优化亮点

### 🚀 性能优化
- ✅ Next.js 14.2 最新版本
- ✅ TypeScript 严格类型检查
- ✅ 组件化架构，代码分离
- ✅ 图片和字体优化
- ✅ SWC 编译器加速构建
- ✅ 按需加载和代码分割

### 🔒 安全性增强
- ✅ 完整的安全头部配置
- ✅ CSP (Content Security Policy)
- ✅ XSS 防护
- ✅ HTTPS 强制
- ✅ iframe 安全策略

### 📈 SEO 优化
- ✅ 完整的 Meta 标签
- ✅ Open Graph 社交分享
- ✅ Twitter Cards
- ✅ 结构化数据 (JSON-LD)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ 语义化 HTML5

### ♿ 可访问性 (A11y)
- ✅ ARIA 标签完善
- ✅ 键盘导航支持
- ✅ 屏幕阅读器优化
- ✅ 跳转到主内容链接
- ✅ 高对比度模式支持
- ✅ 减少动画模式支持

### 🎨 用户体验
- ✅ 响应式设计 (移动端适配)
- ✅ 加载状态优化
- ✅ 错误处理机制
- ✅ 全屏模式 (原生 API)
- ✅ 平滑滚动
- ✅ 搜索功能增强
- ✅ 高亮效果

### 📱 PWA 支持
- ✅ Web App Manifest
- ✅ 离线支持基础
- ✅ 安装提示

## 📦 项目结构

```
optimized-project/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx      # 导航组件
│   │   ├── GameContainer.tsx   # 游戏容器
│   │   └── Footer.tsx          # 页脚组件
│   ├── utils/
│   │   └── constants.ts        # 常量配置
│   ├── about-us/              # 关于我们页面
│   ├── copyright/             # 版权页面
│   ├── terms/                 # 使用条款页面
│   ├── privacy-policy/        # 隐私政策页面
│   ├── globals.css            # 全局样式
│   ├── layout.tsx             # 根布局
│   └── page.tsx               # 主页
├── public/
│   ├── manifest.json          # PWA 配置
│   ├── robots.txt             # SEO 爬虫配置
│   └── sitemap.xml            # 网站地图
├── next.config.js             # Next.js 配置
├── tsconfig.json              # TypeScript 配置
└── package.json               # 依赖管理
```

## 🛠️ 安装和运行

### 前置要求
- Node.js 18.0 或更高版本
- npm 或 yarn 或 pnpm

### 安装步骤

1. **安装依赖**
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

2. **开发环境运行**
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

访问 http://localhost:3000 查看网站

3. **生产构建**
```bash
npm run build
npm run start
# 或
yarn build
yarn start
# 或
pnpm build
pnpm start
```

## 📝 配置说明

### Google Analytics
在 `app/layout.tsx` 中替换 `G-XXXXXXXXXX` 为你的 GA 追踪 ID：

```typescript
<Script
  src="https://www.googletagmanager.com/gtag/js?id=你的-GA-ID"
/>
```

### 网站 URL
如果部署到其他域名，更新以下文件：
- `app/layout.tsx` - metadataBase
- `app/utils/constants.ts` - SITE_URL
- `public/sitemap.xml` - 所有 URL

### 社交媒体链接
在 `app/utils/constants.ts` 中更新社交媒体链接：

```typescript
export const SOCIAL_LINKS = {
  twitter: '你的Twitter链接',
  facebook: '你的Facebook链接',
  reddit: '你的Reddit链接'
}
```

## 🚀 部署到 Vercel

### 方法一：通过 Vercel CLI

1. 安装 Vercel CLI
```bash
npm i -g vercel
```

2. 登录并部署
```bash
vercel login
vercel
```

### 方法二：通过 GitHub

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 选择项目并部署
4. 配置环境变量（如需要）

### 环境变量（可选）
在 Vercel 项目设置中添加：
- `NEXT_PUBLIC_GA_ID` - Google Analytics ID
- `NEXT_PUBLIC_SITE_URL` - 网站 URL

## 📋 待办事项

### 必须完成
- [ ] 替换 `/public` 目录中的图片文件：
  - `og-image.png` (1200x630)
  - `twitter-image.png` (1200x600)
  - `icon-192.png` (192x192)
  - `icon-512.png` (512x512)
  - `favicon.ico`
  - `apple-icon.png` (180x180)
  - `screenshot1.png` (1280x720)

- [ ] 更新 Google Analytics ID
- [ ] 验证 Google Search Console
- [ ] 测试所有页面链接

### 推荐完成
- [ ] 添加更多 FAQ 问题
- [ ] 优化移动端体验
- [ ] 添加更多游戏模式说明
- [ ] 创建游戏攻略视频
- [ ] 添加用户评论/反馈功能

## 🔍 SEO 检查清单

- [x] Meta 标签完整
- [x] Open Graph 标签
- [x] Twitter Cards
- [x] 结构化数据
- [x] Sitemap.xml
- [x] Robots.txt
- [x] 语义化 HTML
- [x] Alt 文本
- [x] 页面标题唯一
- [x] Meta 描述优化
- [x] 关键词优化
- [x] 移动端友好
- [x] 页面加载速度
- [x] HTTPS 支持
- [x] 规范化 URL

## 🎯 性能指标目标

- Lighthouse Performance: > 90
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1
- Total Blocking Time: < 300ms

## 📊 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)
- Opera (最新版)

## 🐛 已知问题

1. **游戏 iframe 加载**
   - 首次加载可能需要 5-10 秒
   - 已添加 20 秒超时处理

2. **全屏模式**
   - 某些浏览器可能需要用户手势才能进入全屏
   - 已提供 CSS 降级方案

3. **移动端控制**
   - 游戏需要键盘控制，移动端体验受限
   - 建议在描述中说明

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

本项目是 Undertale 的粉丝作品，仅供学习和娱乐使用。
Undertale © Toby Fox

## 🔗 相关链接

- [Next.js 文档](https://nextjs.org/docs)
- [TypeScript 文档](https://www.typescriptlang.org/docs)
- [React 文档](https://react.dev)
- [Vercel 部署指南](https://vercel.com/docs)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## 💬 联系方式

如有问题，请通过以下方式联系：
- GitHub Issues
- Email: support@badtimesimulator.com (待配置)

---

**Made with ❤️ for Undertale fans**

🎮 Are you ready for a bad time?
