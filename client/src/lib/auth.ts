import toast from 'react-hot-toast';
import { api } from './api';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

const ACCESS_KEY = 'ghardocs_access_token';
const REFRESH_KEY = 'ghardocs_refresh_token';

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(tokens: AuthTokens) {
  localStorage.setItem(ACCESS_KEY, tokens.accessToken);
  localStorage.setItem(REFRESH_KEY, tokens.refreshToken);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

export async function login(email: string, password: string): Promise<void> {
  const { data } = await api.post('/auth/login', { email, password });
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
}

export async function register(familyName: string, name: string, email: string, password: string): Promise<void> {
  const { data } = await api.post('/auth/register', { familyName, name, email, password });
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
}


export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await api.post('/auth/refresh', { refreshToken });
    const nextAccessToken = res.data.accessToken as string | undefined;
    if (nextAccessToken) {
      // server may return only access token; keep old refresh unless server also returns it
      if (res.data.refreshToken) {
        localStorage.setItem(REFRESH_KEY, res.data.refreshToken);
      }
      localStorage.setItem(ACCESS_KEY, nextAccessToken);
      return nextAccessToken;
    }
    return null;
  } catch (e) {
    clearTokens();
    toast.error('Session expired. Please sign in again.');
    return null;
  }
}

