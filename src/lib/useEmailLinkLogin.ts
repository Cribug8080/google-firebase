'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';
import { auth } from '@/lib/firebase';

interface UseEmailLinkLoginResult {
  isProcessing: boolean;
  error: string | null;
  success: boolean;
}

export function useEmailLinkLogin(): UseEmailLinkLoginResult {
  const router = useRouter();
  // const searchParams = useSearchParams();
  const [state, setState] = useState<UseEmailLinkLoginResult>({
    isProcessing: false,
    error: null,
    success: false,
  });

  // useEffect(() => {
  //   const handleEmailLinkSignIn = async () => {
  //     try {
  //       // 检查URL是否包含邮件登录链接
  //       if (!isSignInWithEmailLink(auth, window.location.href)) {
  //         return;
  //       }

  //       setState((prev) => ({ ...prev, isProcessing: true }));

  //       // 获取保存的邮箱地址
  //       let email = searchParams.get('email');

  //       if (!email) {
  //         email = localStorage.getItem('emailForSignIn');
  //       }

  //       if (!email) {
  //         throw new Error('缺少邮箱地址');
  //       }

  //       // 使用邮件链接完成登录
  //       await signInWithEmailLink(auth, email, window.location.href);

  //       // 清除保存的邮箱
  //       localStorage.removeItem('emailForSignIn');

  //       setState({
  //         isProcessing: false,
  //         error: null,
  //         success: true,
  //       });

  //       // 登录成功，重定向到仪表板
  //       setTimeout(() => {
  //         router.push('/dashboard');
  //       }, 1500);
  //     } catch (error) {
  //       const errorMessage =
  //         error instanceof Error ? error.message : '邮件登录失败，请重试';

  //       setState({
  //         isProcessing: false,
  //         error: errorMessage,
  //         success: false,
  //       });
  //     }
  //   };

  //   handleEmailLinkSignIn();
  // }, [router, searchParams]);

  return state;
}
