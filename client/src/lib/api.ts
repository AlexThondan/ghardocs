import axios, { type AxiosError, type AxiosRequestConfig, type InternalAxiosRequestConfig } from 'axios';
import toast from 'react-hot-toast';
import { getAccessToken, refreshAccessToken } from './auth';

const baseURL: string = (import.meta as unknown as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL ?? 'http://localhost:4000/api';

export const api = axios.create({
  baseURL,
  withCredentials: true
});

type RetriableRequestConfig = AxiosRequestConfig & { __isRetryRequest?: boolean };

let isRefreshing = false;
let pendingQueue: Array<(token: string) => void> = [];

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();
  if (token) {
    config.headers = config.headers ?? {};
    (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res: unknown) => res,
  async (err: AxiosError) => {
    const originalRequest = err.config as RetriableRequestConfig | undefined;
    const status = err.response?.status;

    if (!originalRequest) return Promise.reject(err);

    if (status === 401 && !originalRequest.__isRetryRequest) {
      originalRequest.__isRetryRequest = true;

      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const nextToken = await refreshAccessToken();
          isRefreshing = false;

          if (nextToken) {
            pendingQueue.forEach((cb) => cb(nextToken));
            pendingQueue = [];

            originalRequest.headers = originalRequest.headers ?? {};
            (originalRequest.headers as Record<string, string>).Authorization = `Bearer ${nextToken}`;

            return api(originalRequest);
          }
        } catch {
          isRefreshing = false;
        }

        return Promise.reject(err);
      }

      return new Promise((resolve) => {
        pendingQueue.push((token) => {
          originalRequest.headers = originalRequest.headers ?? {};
          (originalRequest.headers as Record<string, string>).Authorization = `Bearer ${token}`;
          resolve(api(originalRequest));
        });
      });
    }

    if (status === 403) toast.error('Access denied');
    if (status === 400 && err.response?.data && typeof (err.response.data as any).message === 'string') {
      toast.error((err.response.data as any).message);
    }

    return Promise.reject(err);
  }
);


