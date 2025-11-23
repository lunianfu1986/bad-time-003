# 🚀 部署指南

## 快速开始 - 从现有项目迁移

### 步骤 1: 备份现有项目
```bash
# 在你当前的项目目录中
git add .
git commit -m "Backup before optimization"
git push
```

### 步骤 2: 替换文件

#### 方案 A: 完全替换（推荐）
1. 下载优化后的完整项目
2. 删除旧项目的以下文件/文件夹：
   - `app/` 目录
   - `package.json`
   - `next.config.js`
   - `tsconfig.json`（如果有）
3. 复制新项目的所有文件到你的项目目录
4. 保留 `.git/` 目录和 `.env` 文件（如果有）

#### 方案 B: 逐步迁移
按以下顺序替换文件：

**第一批 - 配置文件：**
```
✅ package.json
✅ next.config.js
✅ tsconfig.json（新增）
```

**第二批 - 公共文件：**
```
✅ public/robots.txt
✅ public/sitemap.xml
✅ public/manifest.json
```

**第三批 - 应用核心：**
```
✅ app/layout.tsx
✅ app/page.tsx
✅ app/globals.css
✅ app/components/（新增目录）
✅ app/utils/（新增目录）
```

**第四批 - 子页面：**
```
✅ app/about-us/page.js → 保持或迁移到 .tsx
✅ app/copyright/page.js → 保持或迁移到 .tsx
✅ app/terms/page.js → 保持或迁移到 .tsx
✅ app/privacy-policy/page.js → 保持或迁移到 .tsx
```

### 步骤 3: 安装依赖
```bash
# 删除旧的依赖
rm -rf node_modules package-lock.json yarn.lock pnpm-lock.yaml

# 安装新依赖
npm install
# 或
yarn install
# 或
pnpm install
```

### 步骤 4: 本地测试
```bash
# 开发模式
npm run dev

# 访问 http://localhost:3000
# 测试所有功能：
# ✓ 导航链接
# ✓ 搜索功能
# ✓ 游戏加载
# ✓ 全屏模式
# ✓ 响应式布局
# ✓ 所有子页面
```

### 步骤 5: 构建测试
```bash
# 生产构建
npm run build

# 如果构建失败，检查：
# 1. TypeScript 错误
# 2. 缺失的图片文件
# 3. 导入路径错误
```

### 步骤 6: 本地预览生产版本
```bash
npm run start
# 访问 http://localhost:3000
# 测试性能和功能
```

---

## 📝 必须配置的内容

### 1. 图片文件
在 `public/` 目录中添加以下图片：

```
public/
├── og-image.png          # 1200x630 (OpenGraph)
├── twitter-image.png     # 1200x600 (Twitter Card)
├── icon-192.png          # 192x192 (PWA Icon)
├── icon-512.png          # 512x512 (PWA Icon)
├── favicon.ico           # 32x32 (网站图标)
├── apple-icon.png        # 180x180 (iOS Icon)
└── screenshot1.png       # 1280x720 (PWA Screenshot)
```

**创建这些图片的方法：**
1. 使用游戏截图
2. 使用 Sans 的官方图片
3. 使用在线图片生成工具（如 Canva）
4. 临时使用占位图片

**临时占位图片命令：**
```bash
cd public/

# 创建简单的占位图片（需要 ImageMagick）
convert -size 1200x630 -background "#000000" \
  -fill "#00e5ff" -pointsize 72 -gravity center \
  label:"Bad Time\nSimulator" og-image.png

convert -size 1200x600 -background "#000000" \
  -fill "#00e5ff" -pointsize 72 -gravity center \
  label:"Bad Time\nSimulator" twitter-image.png

convert -size 192x192 -background "#000000" \
  -fill "#00e5ff" -pointsize 48 -gravity center \
  label:"💀" icon-192.png

convert -size 512x512 -background "#000000" \
  -fill "#00e5ff" -pointsize 128 -gravity center \
  label:"💀" icon-512.png
```

### 2. Google Analytics
编辑 `app/layout.tsx` 第 93 行：

```typescript
// 替换这行
<Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" />

// 改为你的 GA ID
<Script src="https://www.googletagmanager.com/gtag/js?id=G-YOUR-ID-HERE" />

// 同时在第 99 行替换
gtag('config', 'G-YOUR-ID-HERE', {
```

**如何获取 Google Analytics ID：**
1. 访问 https://analytics.google.com
2. 创建账户和属性
3. 获取 "G-" 开头的测量 ID

### 3. 网站 URL（如果不是 Vercel）
如果你部署到其他平台，更新：

**app/layout.tsx (第 11 行):**
```typescript
metadataBase: new URL('https://your-domain.com'),
```

**app/utils/constants.ts:**
```typescript
export const SITE_URL = 'https://your-domain.com'
```

**public/sitemap.xml:**
```xml
<loc>https://your-domain.com/</loc>
```

### 4. 社交媒体链接
编辑 `app/utils/constants.ts`:

```typescript
export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/your-account',
  facebook: 'https://facebook.com/your-page',
  reddit: 'https://reddit.com/r/your-subreddit'
}
```

---

## 🚀 部署到 Vercel

### 方法 1: GitHub 自动部署（推荐）

1. **推送到 GitHub**
```bash
git add .
git commit -m "Optimized version"
git push origin main
```

2. **连接 Vercel**
   - 访问 https://vercel.com
   - 点击 "New Project"
   - 选择你的 GitHub 仓库
   - 点击 "Import"

3. **配置项目**
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: .next
   - Install Command: `npm install`

4. **环境变量（可选）**
   添加以下环境变量：
   ```
   NEXT_PUBLIC_GA_ID=G-YOUR-ID
   NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
   ```

5. **部署**
   - 点击 "Deploy"
   - 等待 2-5 分钟
   - 获取部署 URL

### 方法 2: Vercel CLI

1. **安装 CLI**
```bash
npm i -g vercel
```

2. **登录**
```bash
vercel login
```

3. **部署**
```bash
vercel

# 按提示操作：
# ? Set up and deploy "~/your-project"? [Y/n] y
# ? Which scope do you want to deploy to? Your Account
# ? Link to existing project? [y/N] n
# ? What's your project's name? bad-time-simulator
# ? In which directory is your code located? ./
```

4. **生产部署**
```bash
vercel --prod
```

---

## 🔍 部署后检查清单

### 基础功能
- [ ] 网站可以正常访问
- [ ] 游戏 iframe 正常加载
- [ ] 所有导航链接工作正常
- [ ] 搜索功能正常
- [ ] 全屏模式正常
- [ ] 刷新按钮正常
- [ ] 页脚链接正常
- [ ] 子页面可以访问

### SEO 验证
- [ ] robots.txt 可访问 (your-domain/robots.txt)
- [ ] sitemap.xml 可访问 (your-domain/sitemap.xml)
- [ ] manifest.json 可访问 (your-domain/manifest.json)
- [ ] 使用 [Google Rich Results Test](https://search.google.com/test/rich-results) 测试结构化数据
- [ ] 使用 [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) 测试 OG 标签
- [ ] 使用 [Twitter Card Validator](https://cards-dev.twitter.com/validator) 测试 Twitter Cards

### 性能测试
- [ ] 使用 [PageSpeed Insights](https://pagespeed.web.dev/) 测试
- [ ] 使用 [GTmetrix](https://gtmetrix.com/) 测试
- [ ] 使用 Chrome DevTools Lighthouse 测试
- [ ] 目标: Performance > 90, Accessibility > 95

### 移动端测试
- [ ] 在真实移动设备上测试
- [ ] 使用 Chrome DevTools 设备模拟
- [ ] 测试横屏和竖屏
- [ ] 测试不同屏幕尺寸

### 浏览器兼容性
- [ ] Chrome (最新版)
- [ ] Firefox (最新版)
- [ ] Safari (最新版)
- [ ] Edge (最新版)

---

## 🐛 常见问题解决

### 问题 1: TypeScript 编译错误

**错误信息：**
```
Type error: Cannot find module '@/components/...'
```

**解决方案：**
检查 `tsconfig.json` 中的路径配置：
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### 问题 2: 图片 404 错误

**错误信息：**
```
Failed to load resource: /og-image.png (404)
```

**解决方案：**
1. 确保所有图片都在 `public/` 目录中
2. 创建占位图片（见上面的命令）
3. 或暂时注释掉 `app/layout.tsx` 中的图片引用

### 问题 3: 游戏无法加载

**症状：**
- 显示 "Loading..." 但从不完成
- 出现错误消息

**解决方案：**
1. 检查 iframe URL 是否正确
2. 检查是否有 CORS 问题
3. 尝试刷新页面
4. 检查浏览器控制台的错误信息

### 问题 4: Build 失败

**错误信息：**
```
Error: Cannot find module 'next'
```

**解决方案：**
```bash
# 清除缓存并重新安装
rm -rf node_modules .next
rm package-lock.json
npm install
npm run build
```

### 问题 5: Vercel 部署失败

**常见原因：**
1. Node.js 版本不兼容
2. 构建超时
3. 环境变量缺失

**解决方案：**
1. 在 Vercel 项目设置中设置 Node.js 版本为 18.x
2. 检查构建日志的具体错误
3. 添加必要的环境变量

---

## 📊 性能优化建议

### 1. 图片优化
```bash
# 使用 next/image 组件（已实现）
# 压缩图片文件
# 推荐工具: TinyPNG, Squoosh
```

### 2. 字体优化
```typescript
// 已在 layout.tsx 中实现
import { Inter } from 'next/font/google'
```

### 3. 代码分割
```typescript
// 使用 dynamic import 懒加载组件
import dynamic from 'next/dynamic'
const HeavyComponent = dynamic(() => import('./HeavyComponent'))
```

### 4. 缓存策略
在 `next.config.js` 中配置：
```javascript
headers: async () => [
  {
    source: '/static/:path*',
    headers: [
      {
        key: 'Cache-Control',
        value: 'public, max-age=31536000, immutable',
      },
    ],
  },
]
```

---

## 🔐 安全检查

### 1. 环境变量
- [ ] 不要提交 `.env` 文件到 Git
- [ ] 在 Vercel 中配置生产环境变量
- [ ] API 密钥使用 `NEXT_PUBLIC_` 前缀（如需要）

### 2. 依赖安全
```bash
# 检查已知漏洞
npm audit

# 自动修复
npm audit fix
```

### 3. HTTPS
- [ ] Vercel 自动提供 SSL
- [ ] 配置强制 HTTPS 重定向（已在 next.config.js 中）

---

## 📞 获取帮助

如果遇到问题：

1. **查看日志**
   - 本地: 终端输出
   - Vercel: 部署日志

2. **检查文档**
   - [Next.js 文档](https://nextjs.org/docs)
   - [Vercel 文档](https://vercel.com/docs)

3. **社区支持**
   - [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
   - [Vercel Discord](https://discord.gg/vercel)

4. **调试技巧**
   - 使用 Chrome DevTools
   - 查看 Network 面板
   - 查看 Console 错误
   - 使用 React DevTools

---

## ✅ 最终确认

部署完成后，确认以下所有项目：

**功能测试**
- [x] 所有页面可访问
- [x] 游戏正常加载
- [x] 导航工作正常
- [x] 搜索功能正常
- [x] 响应式布局正常

**SEO 测试**
- [x] Google 可以抓取
- [x] 社交分享正常
- [x] 结构化数据有效

**性能测试**
- [x] Lighthouse 分数 > 90
- [x] 加载时间 < 3秒

**安全测试**
- [x] HTTPS 工作
- [x] 安全头部已配置
- [x] 无安全警告

---

**🎉 恭喜！你的优化版 Bad Time Simulator 已成功部署！**

记得：
1. 提交代码到 Git
2. 设置 Google Analytics
3. 提交到 Google Search Console
4. 监控性能和错误

祝你的网站获得成功！ 💀🎮
