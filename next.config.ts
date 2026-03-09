import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 启用静态导出 - 生成纯静态HTML/JS/CSS
  output: "export",

  // 图片优化配置
  images: {
    unoptimized: true, // 禁用Next.js图片优化，使用标准img标签
  },

  // 可选：设置基础路径（如果部署在子目录）
  // basePath: "/app",

  // 禁用服务器端功能
  experimental: {
    // 确保使用最新的稳定特性
  },
};

export default nextConfig;
