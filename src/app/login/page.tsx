"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/useAuth";
import { useEmailLinkLogin } from "@/lib/useEmailLinkLogin";
// import EmailAuthForm from "@/components/EmailAuthForm";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { isProcessing, error: linkError, success } = useEmailLinkLogin();

  // 如果用户已登录，重定向到仪表板
  if (!loading && user) {
    router.replace("/dashboard");
    return null;
  }

  // 处理邮件链接登录状态
  if (isProcessing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-lg text-gray-700">正在处理邮件登录...</p>
        </div>
      </div>
    );
  }

  if (linkError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
        <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900">登录失败</h1>
          </div>
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 mb-6">
            <p className="text-sm font-medium text-red-800">{linkError}</p>
          </div>
          <button
            onClick={() => router.push("/login")}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            返回登录
          </button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="text-4xl mb-4">✓</div>
          <p className="text-lg text-gray-700">登录成功！正在跳转...</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-lg text-gray-700">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">账户登录</h1>
          <p className="mt-2 text-gray-600">选择登录方式</p>
        </div>

        {/* <EmailAuthForm /> */}
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          dashboard
        </button>
      </div>
    </div>
  );
}
