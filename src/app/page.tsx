import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white rounded-lg shadow-lg sm:items-start sm:mx-4">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
            Firebase 认证系统已集成
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600">
            这个项目已经集成了 Google Firebase UI。请先配置你的 Firebase
            凭证，然后即可开始使用登录功能。
          </p>
          <div className="mt-4 rounded-lg bg-yellow-50 border border-yellow-200 p-4 w-full">
            <p className="text-sm font-semibold text-yellow-900 mb-2">
              ⚙️ 配置步骤：
            </p>
            <ol className="list-decimal list-inside space-y-1 text-sm text-yellow-800">
              <li>
                在{" "}
                <a
                  href="https://console.firebase.google.com"
                  className="underline font-semibold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Firebase Console
                </a>{" "}
                创建项目
              </li>
              <li>启用 Authentication 和所需的登录方式</li>
              <li>
                复制项目凭证到{" "}
                <code className="bg-yellow-100 px-2 py-1 rounded">
                  .env.local
                </code>
              </li>
            </ol>
          </div>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row mt-8">
          <Link
            href="/login"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-white transition-colors hover:bg-blue-700 md:w-[158px]"
          >
            进入登录页面 →
          </Link>
          <Link
            href="/dashboard"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-white transition-colors hover:bg-blue-700 md:w-[280px]"
          >
            进入dashboard页面 →
          </Link>
          {/* <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gray-200 px-5 text-gray-900 transition-colors hover:bg-gray-300 md:w-[158px]"
            href="https://firebase.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Firebase 文档
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] md:w-[158px]"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js 文档
          </a> */}
        </div>
      </main>
    </div>
  );
}
