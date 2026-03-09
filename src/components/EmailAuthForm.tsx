"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendSignInLinkToEmail,
  AuthError,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

type AuthMode = "login" | "register" | "reset" | "emailLink";

interface FormState {
  email: string;
  password: string;
  confirmPassword: string;
  error: string;
  success: string;
  loading: boolean;
}

export default function EmailAuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [formState, setFormState] = useState<FormState>({
    email: "",
    password: "",
    success: "",
    confirmPassword: "",
    error: "",
    loading: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
      error: "", // 清除之前的错误
    }));
  };

  const getErrorMessage = (error: AuthError): string => {
    switch (error.code) {
      case "auth/user-not-found":
        return "用户不存在，请先注册";
      case "auth/wrong-password":
        return "密码错误";
      case "auth/invalid-email":
        return "邮箱格式不正确";
      case "auth/user-disabled":
        return "该账户已被禁用";
      case "auth/too-many-requests":
        return "尝试次数过多，请稍后再试";
      case "auth/email-already-in-use":
        return "该邮箱已被注册";
      case "auth/weak-password":
        return "密码过于简单，请使用至少6个字符";
      case "auth/operation-not-allowed":
        return "此操作未被允许";
      case "auth/invalid-credential":
        return "邮箱或密码不正确";
      default:
        return `错误: ${error.message}`;
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState((prev) => ({
      ...prev,
      error: "",
      success: "",
      loading: true,
    }));

    try {
      if (!formState.email) {
        throw new Error("请输入邮箱地址");
      }

      await sendPasswordResetEmail(auth, formState.email);
      setFormState((prev) => ({
        ...prev,
        success: `密码重置链接已发送到 ${formState.email}，请检查邮箱（包括垃圾邮件文件夹）`,
        loading: false,
      }));
    } catch (error) {
      const errorMessage = getErrorMessage(error as AuthError);
      setFormState((prev) => ({
        ...prev,
        error: errorMessage,
        loading: false,
      }));
    }
  };

  const handleEmailLinkSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState((prev) => ({
      ...prev,
      error: "",
      success: "",
      loading: true,
    }));

    try {
      if (!formState.email) {
        throw new Error("请输入邮箱地址");
      }

      const actionCodeSettings = {
        url: `${window.location.origin}/login?email=${encodeURIComponent(formState.email)}`,
        handleCodeInApp: true,
      };

      await sendSignInLinkToEmail(auth, formState.email, actionCodeSettings);

      // 保存邮箱以便稍后使用
      localStorage.setItem("emailForSignIn", formState.email);

      setFormState((prev) => ({
        ...prev,
        success: `邮件登录链接已发送到 ${formState.email}，请检查邮箱并点击链接完成登录`,
        loading: false,
      }));
    } catch (error) {
      const errorMessage = getErrorMessage(error as AuthError);
      setFormState((prev) => ({
        ...prev,
        error: errorMessage,
        loading: false,
      }));
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState((prev) => ({
      ...prev,
      error: "",
      success: "",
      loading: true,
    }));

    try {
      if (!formState.email || !formState.password) {
        throw new Error("请输入邮箱和密码");
      }

      await signInWithEmailAndPassword(
        auth,
        formState.email,
        formState.password,
      );
      router.push("/dashboard");
    } catch (error) {
      const errorMessage = getErrorMessage(error as AuthError);
      setFormState((prev) => ({ ...prev, error: errorMessage }));
    } finally {
      setFormState((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState((prev) => ({
      ...prev,
      error: "",
      success: "",
      loading: true,
    }));

    try {
      if (
        !formState.email ||
        !formState.password ||
        !formState.confirmPassword
      ) {
        throw new Error("请填写所有字段");
      }

      if (formState.password !== formState.confirmPassword) {
        throw new Error("两次输入的密码不一致");
      }

      if (formState.password.length < 6) {
        throw new Error("密码至少需要6个字符");
      }

      await createUserWithEmailAndPassword(
        auth,
        formState.email,
        formState.password,
      );

      // 注册成功后自动重定向到仪表板
      router.push("/dashboard");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : getErrorMessage(error as AuthError);
      setFormState((prev) => ({ ...prev, error: errorMessage }));
    } finally {
      setFormState((prev) => ({ ...prev, loading: false }));
    }
  };

  const isLoginMode = mode === "login";
  const isResetMode = mode === "reset";
  const isEmailLinkMode = mode === "emailLink";
  const handleSubmit = isLoginMode
    ? handleLogin
    : isResetMode
      ? handleResetPassword
      : isEmailLinkMode
        ? handleEmailLinkSignIn
        : handleRegister;

  const resetForm = () => {
    setFormState((prev) => ({
      ...prev,
      error: "",
      success: "",
      password: "",
      confirmPassword: "",
    }));
  };

  return (
    <div className="w-full max-w-md">
      {/* 标签页切换 */}
      <div className="mb-6 flex gap-1 rounded-lg bg-gray-100 p-1">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            resetForm();
          }}
          className={`flex-1 rounded py-2 font-semibold transition-colors text-xs sm:text-sm ${
            mode === "login"
              ? "bg-white text-blue-600 shadow"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          密码登录
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            resetForm();
          }}
          className={`flex-1 rounded py-2 font-semibold transition-colors text-xs sm:text-sm ${
            mode === "register"
              ? "bg-white text-blue-600 shadow"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          注册
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("emailLink");
            resetForm();
          }}
          className={`flex-1 rounded py-2 font-semibold transition-colors text-xs sm:text-sm ${
            isEmailLinkMode
              ? "bg-white text-blue-600 shadow"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          邮件登录
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("reset");
            resetForm();
          }}
          className={`flex-1 rounded py-2 font-semibold transition-colors text-xs sm:text-sm ${
            isResetMode
              ? "bg-white text-blue-600 shadow"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          重置密码
        </button>
      </div>

      {/* 表单 */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 错误提示 */}
        {formState.error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3">
            <p className="text-sm font-medium text-red-800">
              {formState.error}
            </p>
          </div>
        )}

        {/* 成功提示 */}
        {formState.success && (
          <div className="rounded-lg bg-green-50 border border-green-200 p-3">
            <p className="text-sm font-medium text-green-800">
              ✓ {formState.success}
            </p>
          </div>
        )}

        {/* 邮箱输入 */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            邮箱地址
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formState.email}
            onChange={handleInputChange}
            placeholder="your@email.com"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            disabled={formState.loading}
          />
        </div>

        {/* 密码输入 - 登录和注册时显示 */}
        {!isResetMode && (
          <>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                密码
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={formState.password}
                onChange={handleInputChange}
                placeholder="至少6个字符"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                disabled={formState.loading}
              />
            </div>

            {/* 确认密码（仅注册时显示） */}
            {mode === "register" && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  确认密码
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  value={formState.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="再次输入密码"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  disabled={formState.loading}
                />
              </div>
            )}
          </>
        )}

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={formState.loading}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {formState.loading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent"></div>
              {isEmailLinkMode
                ? "发送中..."
                : isResetMode
                  ? "发送中..."
                  : isLoginMode
                    ? "登录中..."
                    : "注册中..."}
            </>
          ) : isEmailLinkMode ? (
            "发送登录链接"
          ) : isResetMode ? (
            "发送重置链接"
          ) : isLoginMode ? (
            "登录"
          ) : (
            "注册"
          )}
        </button>

        {/* 提示信息 - 登录/注册时显示 */}
        {isLoginMode && (
          <p className="text-center text-sm text-gray-600">
            还没有账户？
            <button
              type="button"
              onClick={() => {
                setMode("register");
                resetForm();
              }}
              className="font-semibold text-blue-600 hover:text-blue-700 ml-1"
            >
              点击注册
            </button>
          </p>
        )}

        {mode === "register" && (
          <p className="text-center text-sm text-gray-600">
            已有账户？
            <button
              type="button"
              onClick={() => {
                setMode("login");
                resetForm();
              }}
              className="font-semibold text-blue-600 hover:text-blue-700 ml-1"
            >
              点击登录
            </button>
          </p>
        )}

        {/* 重置密码/邮件登录返回链接 */}
        {(isResetMode || isEmailLinkMode) && (
          <p className="text-center text-sm text-gray-600">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                resetForm();
              }}
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              ← 返回登录
            </button>
          </p>
        )}
      </form>
    </div>
  );
}
