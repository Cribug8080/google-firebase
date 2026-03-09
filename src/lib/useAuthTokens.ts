'use client';

import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';

interface TokenInfo {
  accessToken: string | null;
  refreshToken: string | null;
  idToken: string | null;
  loading: boolean;
  error: string | null;
}

export function useAuthTokens(user: User | null): TokenInfo {
  const [tokenInfo, setTokenInfo] = useState<TokenInfo>({
    accessToken: null,
    refreshToken: null,
    idToken: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchTokens = async () => {
      if (!user) {
        setTokenInfo({
          accessToken: null,
          refreshToken: null,
          idToken: null,
          loading: false,
          error: null,
        });
        return;
      }

      try {
        // 获取 ID Token
        const idToken = await user.getIdToken();

        // 获取 refresh token（存储在 Firebase Auth 中）
        const refreshToken = user.refreshToken;

        // 获取 access token（实际上 Firebase 不直接暴露，但可以通过 getIdToken 获得）
        // 对于 Firebase，access token 和 id token 是同一个
        const accessToken = idToken;

        setTokenInfo({
          accessToken,
          refreshToken,
          idToken,
          loading: false,
          error: null,
        });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : '获取 Token 失败';
        setTokenInfo((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchTokens();
  }, [user]);

  return tokenInfo;
}
