# Firebase UI 登录集成指南

本项目已集成 Google Firebase UI，提供完整的认证系统。

## 📋 项目结构

```
src/
  ├── app/
  │   ├── login/           # 登录页面
  │   ├── dashboard/       # 受保护的仪表板页面
  │   ├── layout.tsx       # 根布局
  │   └── page.tsx         # 首页
  ├── components/
  │   └── FirebaseUIComponent.tsx  # Firebase UI 组件
  └── lib/
      ├── firebase.ts              # Firebase 初始化
      └── useAuth.ts               # Auth 自定义钩子
```

## 🚀 快速开始

### 1. 创建 Firebase 项目

1. 访问 [Firebase Console](https://console.firebase.google.com)
2. 点击 "创建项目" 或 "添加项目"
3. 填写项目名称和配置选项
4. 选择或创建 Google Cloud 项目
5. 点击 "继续" 完成创建

### 2. 启用 Authentication

1. 在 Firebase 控制台中，进入左侧菜单的 "构建" > "Authentication"
2. 点击 "开始使用"
3. 在 "Sign-in method" 标签下，启用你想要的登录方式：
   - **Google** ✅ （已配置）
   - **GitHub** ✅ （已配置）
   - **Facebook** ✅ （已配置）
   - **Email/Password** ✅ （已配置）

#### Google 登录配置

1. 点击 "Google" 提供商
2. 启用它
3. 设置项目支持电子邮件
4. 保存

#### GitHub 配置

1. 点击 "GitHub" 提供商
2. 启用它
3. 获取 OAuth 应用程序凭证：
   - 访问 https://github.com/settings/developers
   - 创建新的 OAuth App
   - 使用以下值：
     - Authorization callback URL: `https://your-domain.firebaseapp.com/__/auth/handler`
   - 复制 Client ID 和 Client Secret 到 Firebase
4. 保存

#### Facebook 配置

1. 点击 "Facebook" 提供商
2. 启用它
3. 访问 [Facebook Developers](https://developers.facebook.com)
4. 创建或选择应用程序
5. 添加 Facebook Login 产品
6. 配置 OAuth 重定向 URL
7. 获取 App ID 和 App Secret，输入到 Firebase
8. 保存

### 3. 获取项目凭证

1. 在 Firebase 控制台，点击项目设置（齿轮图标）
2. 进入 "General" 标签
3. 向下滚动到 "Your apps" 部分
4. 选择 Web 应用或创建一个新的
5. 复制 Firebase 配置对象中的值

示例配置如下所示：

```javascript
{
  apiKey: "AIzaSyD...",
  authDomain: "myproject-12345.firebaseapp.com",
  projectId: "myproject-12345",
  storageBucket: "myproject-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef..."
}
```

### 4. 配置环境变量

在项目根目录创建或编辑 `.env.local` 文件：

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

**注意**：环境变量必须以 `NEXT_PUBLIC_` 开头，这样才能在浏览器中使用。

### 5. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 📄 页面说明

### 首页 (`/`)

- 显示 Firebase UI 集成的说明
- 有链接到登录页面

### 登录页面 (`/login`)

- 显示 Firebase UI 登录表单
- 支持多种登录方式
- 成功登录后自动重定向到仪表板

### 仪表板页面 (`/dashboard`)

- 受保护的页面（需要登录）
- 显示用户信息
- 提供登出功能

## 🔒 进阶功能

### 自定义 Auth 钩子

`useAuth()` 钩子提供以下功能：

```tsx
const { user, loading, error } = useAuth();

// user: Firebase User 对象 | null
// loading: boolean - 正在加载认证状态
// error: Error | null - 认证错误
```

### 在组件中保护路由

```tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/useAuth";

export default function ProtectedPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) return <div>Loading...</div>;

  return <div>Protected content for {user?.email}</div>;
}
```

### 获取 ID Token

```tsx
import { auth } from "@/lib/firebase";

const token = await auth.currentUser?.getIdToken();
```

## 🎨 自定义 FirebaseUI 样式

编辑 `src/components/FirebaseUIComponent.tsx` 中的配置对象。

## 🚨 常见问题

### "Firebase config is empty"

确保 `.env.local` 中的所有环境变量都已正确设置，并且变量名以 `NEXT_PUBLIC_` 开头。

### 登录时出现 CORS 错误

1. 检查 Firebase 控制台的 "Already have a project?" 下的授权域列表
2. 添加你的域名（如果是本地开发，添加 `localhost:3000`）

### 页面刷新时用户信息丢失

这是正常的，`useAuth()` 钩子会重新检查认证状态。加载状态会设置为 `true` 直到验证完成。

## 📚 更多资源

- [Firebase 文档](https://firebase.google.com/docs)
- [Firebase Auth 文档](https://firebase.google.com/docs/auth)
- [FirebaseUI 文档](https://github.com/firebase/firebaseui-web)
- [Next.js 文档](https://nextjs.org/docs)

## 🔐 安全建议

1. **不要在代码中硬编码凭证** - 使用环境变量
2. **启用 Firebase Security Rules** - 保护数据库
3. **使用 HTTPS** - 在生产环境中强制使用 HTTPS
4. **定期审计** - 检查未使用的认证方式和权限

## 📝 许可证

MIT License
