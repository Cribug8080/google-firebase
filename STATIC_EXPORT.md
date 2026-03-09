# Next.js 静态导出配置说明

本项目已配置为静态导出模式，可以作为纯静态单页应用(SPA)运行。

## 📦 打包静态产物

### 1. 构建项目

```bash
npm run build
```

这将生成 `out/` 目录，包含所有静态文件。

### 输出结构

```
out/
├── index.html              # 首页
├── login/
│   └── index.html         # 登录页面
├── dashboard/
│   └── index.html         # 仪表板页面
├── _next/
│   ├── static/            # 静态资源
│   │   ├── chunks/        # JavaScript chunks
│   │   ├── css/           # CSS 文件
│   │   ├── media/         # 媒体文件
│   │   └── ...
│   └── data/              # 预加载数据
└── ...                     # 其他资源
```

## 🚀 部署方式

### 方式1：本地测试

```bash
# 安装 serve（如果没有）
npm install -g serve

# 在 out 目录启动服务器
serve -s out -l 3000
```

然后访问 `http://localhost:3000`

### 方式2：部署到静态托管服务

#### GitHub Pages

1. 将 `out` 目录中的所有文件上传到 GitHub Pages
2. 更新 `next.config.ts` 中的 `basePath`（如果在子目录）：

```typescript
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/repository-name", // GitHub Pages 子路径
  // ...
};
```

3. 重新运行 `npm run build`

#### Vercel（推荐）

```bash
# 安装 Vercel CLI
npm install -g vercel

# 部署
vercel --prod
```

#### Netlify

1. 连接 GitHub 仓库到 Netlify
2. 设置构建命令：`npm run build`
3. 设置发布目录：`out`
4. 配置重写规则（用于客户端路由）

创建 `public/_redirects` 文件：

```
/*  /index.html  200
```

或使用 `netlify.toml`：

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### AWS S3 + CloudFront

1. 创建 S3 bucket
2. 启用静态网站托管
3. 上传 `out` 目录的所有文件
4. 使用 CloudFront 作为 CDN
5. 配置错误路由到 `index.html`

#### 阿里云 OSS

1. 创建 OSS bucket
2. 上传 `out` 目录文件
3. 配置静态网站托管
4. 使用 CDN 加速

## 🔧 配置说明

### next.config.ts 关键配置

```typescript
const nextConfig: NextConfig = {
  // 启用静态导出
  output: "export",

  // 禁用 Next.js 图片优化（静态导出不支持）
  images: {
    unoptimized: true,
  },

  // 可选：子路径部署
  // basePath: "/app",
};
```

## ⚠️ 限制和注意事项

### 不支持的功能

❌ API Routes（`/api` 目录）
❌ 服务器端渲染 (SSR)
❌ 增量静态再生成 (ISR)
❌ `getServerSideProps`
❌ 某些 Next.js 中间件功能

### 支持的功能

✅ 静态生成 (SSG)
✅ 客户端渲染 (CSR) - 推荐用于 SPA
✅ `use client` 组件
✅ React Hooks 和状态管理
✅ Firebase 认证（客户端）
✅ 路由（使用 `useRouter` 客户端导航）
✅ 图片和静态资源

## 📱 客户端路由配置

由于是静态导出的 SPA，所有路由都在客户端处理。确保：

1. 所有页面使用 `"use client"` 指令
2. 导航使用 `next/link` 和 `useRouter`
3. API 调用使用客户端代码（如 Firebase）

## 🔐 环境变量

构建时需要环境变量。创建 `.env.local` 文件：

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
# ... 其他 NEXT_PUBLIC_ 变量
```

仅有 `NEXT_PUBLIC_` 前缀的变量会被包含在静态产物中。

## 📊 优化建议

### 1. 启用 Gzip 压缩

确保 Web 服务器启用 Gzip 压缩：

```bash
# 使用 serve 时
serve -s out -l 3000 -c ../.serverc.json
```

`.serverc.json`:

```json
{
  "compress": true,
  "etag": false
}
```

### 2. 缓存策略

配置 HTTP 缓存头以优化加载性能：

```
# _next/static/chunks/ - 永久缓存
Cache-Control: public, max-age=31536000, immutable

# 其他资源 - 短期缓存
Cache-Control: public, max-age=3600
```

### 3. 监控文件大小

```bash
npm run build

# 检查大小
du -sh out/
du -sh out/_next/static/
```

## 🐛 常见问题

### Q: 页面刷新后路由不工作？

A: 确保 Web 服务器配置了重写规则，将 404 重定向到 `index.html`。

### Q: Firebase 配置没有被包含？

A: 确保环境变量以 `NEXT_PUBLIC_` 开头，并在构建前设置它们。

### Q: 如何在部署后更新内容？

A: 需要重新运行 `npm run build` 并重新上传 `out` 目录。建议使用 CI/CD 自动化此过程。

### Q: out 目录之前有的文件会被覆盖吗？

A: 是的，构建时会清空 out 目录再生成新的文件。建议备份之前的 out 目录内容。

## 📚 相关文档

- [Next.js Static Exports](https://nextjs.org/docs/pages/building-your-application/deploying/static-exports)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [单页应用(SPA)部署指南](https://developer.mozilla.org/en-US/docs/Learn/Server-side/First_steps/Client-Server_overview)
