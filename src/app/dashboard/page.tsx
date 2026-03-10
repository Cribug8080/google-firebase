"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/useAuth";
import { useAuthTokens } from "@/lib/useAuthTokens";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { addAuth } from "@/config/firebaseAuth";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const {
    accessToken,
    refreshToken,
    loading: tokenLoading,
    error: tokenError,
  } = useAuthTokens(user);
  const [copied, setCopied] = useState<string | null>(null);
  const [currentToken, setCurrentToken] = useState<string>("");
  const [ipInfo, setIpInfo] = useState({
    localIp: "获取中...",
    proxyIp: "获取中...",
  });

  useEffect(() => {
    addAuth();

    // 获取IP信息
    const fetchIpInfo = async () => {
      try {
        // 使用ipify API获取公网IP（代理IP）
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();

        // 尝试获取本地IP（在浏览器中有限制）
        // 这里使用WebRTC API尝试获取本地IP
        const localIp = "无法获取";

        // 创建一个RTCPeerConnection来获取本地IP
        const pc: any = new RTCPeerConnection({ iceServers: [] });
        pc.createDataChannel("");

        // pc.onicecandidate = (event: any) => {
        //   if (event.candidate) {
        //     const ip = event.candidate.address;
        //     if (ip && !ip.includes(":")) {
        //       // 只获取IPv4地址
        //       localIp = ip;
        //       setIpInfo((prev) => ({ ...prev, localIp }));
        //     }
        //   }
        // };

        await pc.createOffer();
        await pc.setLocalDescription(pc.localDescription);

        // 设置代理IP
        setIpInfo((prev) => ({ ...prev, proxyIp: data.ip }));
      } catch (error) {
        setIpInfo({
          localIp: "获取失败",
          proxyIp: "获取失败",
        });
      }
    };

    fetchIpInfo();
  }, []);

  const copyToClipboard = (text: string, tokenType: string) => {
    navigator.clipboard.writeText(text);
    setCopied(tokenType);
    setTimeout(() => setCopied(null), 2000);
  };

  const truncateToken = (token: string, length: number = 50): string => {
    if (token.length <= length) return token;
    return (
      token.substring(0, length) + "..." + token.substring(token.length - 20)
    );
  };

  // 如果用户未登录，重定向到登录页面
  if (!loading && !user) {
    router.replace("/login");
    return null;
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-lg text-gray-700">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">仪表板</h1>
          <button
            onClick={() =>
              copyToClipboard(
                `refreshToken: ${refreshToken}; accessToken: ${accessToken}; public IP: ${ipInfo.proxyIp}; time: ${new Date(
                  user?.metadata.creationTime || "",
                ).toLocaleString("zh-CN")}`,
                "refreshToken",
              )
            }
            className={`ml-2 px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              copied === "refreshToken"
                ? "bg-green-600 text-white"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {copied === "refreshToken" ? "✓ 已复制" : "复制"}
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
          >
            登出
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-xl font-semibold text-gray-900">
            欢迎, {user?.displayName || user?.email}!
          </h2>

          {/* IP信息部分 */}
          <div className="mt-6 border-t pt-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              🌐 IP 信息
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">本地 IP:</p>
                <p className="text-gray-900">{ipInfo.localIp}</p>
              </div>
              <div className="rounded bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">公网 IP:</p>
                <p className="text-gray-900">{ipInfo.proxyIp}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* <div className="rounded bg-gray-50 p-4">
              <p className="text-sm font-medium text-gray-700">用户 ID:</p>
              <p className="break-all text-gray-900">{user?.uid}</p>
            </div>

            {user?.email && (
              <div className="rounded bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">电子邮件:</p>
                <p className="text-gray-900">{user.email}</p>
              </div>
            )}

            {user?.photoURL && (
              <div className="rounded bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700 mb-2">头像:</p>
                <Image
                  src={user.photoURL}
                  alt="User Avatar"
                  width={80}
                  height={80}
                  className="rounded-full"
                />
              </div>
            )} */}

            {/* Token 信息部分 */}
            <div className="mt-8 border-t pt-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                🔐 认证令牌信息
              </h3>

              {tokenError && (
                <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3">
                  <p className="text-sm font-medium text-red-800">
                    {tokenError}
                  </p>
                </div>
              )}

              {tokenLoading ? (
                <div className="rounded bg-gray-50 p-4">
                  <p className="text-sm text-gray-600">加载 Token 信息中...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Access Token / ID Token */}
                  <div className="rounded bg-gray-50 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Access Token (ID Token):
                        </p>
                        <button
                          onClick={() => {
                            user?.getIdToken().then((idToken) => {
                              setCurrentToken(idToken);
                            });
                          }}
                          className={`ml-2 px-3 py-1 text-xs font-medium rounded transition-colors bg-blue-600 text-white hover:bg-blue-700 cursor-pointer`}
                        >
                          重新获取Token
                        </button>
                        <div className="mb-2 break-all font-mono text-xs text-gray-900 bg-white p-2 rounded border border-gray-200 max-h-24 overflow-y-auto">
                          {accessToken
                            ? truncateToken(accessToken, 80)
                            : "未获取"}
                        </div>
                        <div className="mb-2 break-all font-mono text-xs text-gray-900 bg-white p-2 rounded border border-gray-200 max-h-24 overflow-y-auto">
                          {accessToken
                            ? truncateToken(currentToken, 80)
                            : "未获取"}
                        </div>
                        <div className="space-y-1 text-xs text-gray-600">
                          <p>
                            长度: {accessToken ? accessToken.length : 0} 字符
                          </p>
                          <p>类型: JWT (JSON Web Token)</p>
                        </div>
                      </div>

                      {/* {accessToken && (
                        <button
                          onClick={() =>
                            copyToClipboard(accessToken, "accessToken")
                          }
                          className={`ml-2 px-3 py-1 text-xs font-medium rounded transition-colors ${
                            copied === "accessToken"
                              ? "bg-green-600 text-white"
                              : "bg-blue-600 text-white hover:bg-blue-700"
                          }`}
                        >
                          {copied === "accessToken" ? "✓ 已复制" : "复制"}
                        </button>
                      )} */}
                    </div>
                  </div>

                  {/* Refresh Token */}
                  <div className="rounded bg-gray-50 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Refresh Token:
                        </p>
                        <div className="mb-2 break-all font-mono text-xs text-gray-900 bg-white p-2 rounded border border-gray-200 max-h-24 overflow-y-auto">
                          {refreshToken
                            ? truncateToken(refreshToken, 80)
                            : "未获取"}
                        </div>
                        <div className="space-y-1 text-xs text-gray-600">
                          <p>
                            长度: {refreshToken ? refreshToken.length : 0} 字符
                          </p>
                          <p>用途: 用于刷新访问令牌</p>
                        </div>
                      </div>
                      {/* {refreshToken && (
                        <button
                          onClick={() =>
                            copyToClipboard(refreshToken, "refreshToken")
                          }
                          className={`ml-2 px-3 py-1 text-xs font-medium rounded transition-colors ${
                            copied === "refreshToken"
                              ? "bg-green-600 text-white"
                              : "bg-blue-600 text-white hover:bg-blue-700"
                          }`}
                        >
                          {copied === "refreshToken" ? "✓ 已复制" : "复制"}
                        </button>
                      )} */}
                    </div>
                  </div>

                  {/* Token 说明 */}
                  {/* <div className="rounded bg-blue-50 border border-blue-200 p-4">
                    <p className="text-sm font-medium text-blue-900 mb-2">
                      ℹ️ Token 说明
                    </p>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>
                        <strong>Access Token / ID Token:</strong>{" "}
                        用于身份验证和授权，包含用户信息的 JWT
                      </li>
                      <li>
                        <strong>Refresh Token:</strong> 用于获取新的 Access
                        Token，长期有效
                      </li>
                      <li>
                        <strong>有效期:</strong> ID Token 通常 1 小时有效期
                      </li>
                      <li>
                        <strong>安全性:</strong> 不要在不安全的地方分享这些令牌
                      </li>
                    </ul>
                  </div> */}
                </div>
              )}
            </div>

            {user?.metadata && (
              <div className="rounded bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">
                  创建时间:{" "}
                  {new Date(user.metadata.creationTime || "").toLocaleString(
                    "zh-CN",
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
