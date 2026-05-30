import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
  Method,
} from 'axios';
import store, {RootState} from '@shared/state/store.ts';
import {BASE_URL} from '@services/url.ts';
import {ENDPOINTS} from '@services/endpoints.ts';
import {setTokens, setLogout} from '@features/auth/slices/authSlice.ts';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
});

// Tracks an in-flight token refresh so concurrent 401s wait on a single call.
let isRefreshing = false;
let pendingQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null) => {
  pendingQueue.forEach(({resolve, reject}) => {
    if (token) {
      resolve(token);
    } else {
      reject(error);
    }
  });
  pendingQueue = [];
};

// Renews the access token using the stored refresh token. Uses a bare axios
// call so it bypasses the interceptors below (avoids recursive refresh loops).
const refreshAccessToken = async (): Promise<string> => {
  const state = store.getState() as RootState;
  const refresh = state?.auth?.refreshToken;

  if (!refresh) {
    throw new Error('No refresh token available');
  }

  const {data} = await axios.post(
    `${BASE_URL}${ENDPOINTS.auth.refreshToken}`,
    {refresh},
    {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'x-language-code': 'en',
        'x-affiliate-code': 'ENG',
      },
    },
  );

  // The backend wraps responses in {success, data}; unwrap if present.
  const payload = data?.data ?? data;
  const newAccess = payload?.tokens?.access ?? payload?.access;
  const newRefresh = payload?.tokens?.refresh ?? payload?.refresh;

  if (!newAccess) {
    throw new Error('Token refresh failed');
  }

  store.dispatch(setTokens({token: newAccess, refreshToken: newRefresh}));
  return newAccess;
};

axiosInstance.interceptors.request.use(
  config => {
    const state = store.getState() as RootState;
    const token = state?.auth?.token;

    // Let axios/RN set the multipart boundary for file uploads; only force
    // JSON for regular requests.
    if (config.data instanceof FormData) {
      config.headers.set('Content-Type', 'multipart/form-data');
    } else {
      config.headers.set('Content-Type', 'application/json');
    }
    config.headers.set('Accept', 'application/json');
    config.headers.set('x-language-code', 'en');
    config.headers.set('x-affiliate-code', 'ENG');

    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }

    console.log('FULL REQUEST OBJECT:', JSON.stringify(config, null, 2));

    return config;
  },
  error => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  response => {
    console.log(
      'FULL RESPONSE OBJECT: <==>',
      `URL: ${response?.config?.url}`,
      JSON.stringify(response?.data, null, 2),
    );
    if (
      response.data &&
      typeof response.data === 'object' &&
      'success' in response.data &&
      'data' in response.data
    ) {
      response.data = response.data.data;
    }
    return response;
  },
  async (
    error: AxiosError<{
      success?: boolean;
      message?: string;
      detail?: string;
      errors?: {detail?: string};
    }>,
  ) => {
    const originalRequest = error.config as
      | (InternalAxiosRequestConfig & {_retry?: boolean})
      | undefined;
    const status = error.response?.status;
    const state = store.getState() as RootState;

    // On an expired/invalid access token, try to renew it once and replay the
    // original request. The refresh endpoint and login itself are excluded.
    const isAuthEndpoint =
      originalRequest?.url?.includes(ENDPOINTS.auth.refreshToken) ||
      originalRequest?.url?.includes(ENDPOINTS.auth.login);

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint &&
      state?.auth?.refreshToken
    ) {
      if (isRefreshing) {
        // A refresh is already running; queue this request until it resolves.
        return new Promise((resolve, reject) => {
          pendingQueue.push({
            resolve: () => resolve(axiosInstance(originalRequest)),
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();
        processQueue(null, newToken);
        // The request interceptor reads the fresh token from the store.
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        store.dispatch(setLogout());
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    const serverMessage =
      error.response?.data?.message ||
      error.response?.data?.errors?.detail ||
      error.response?.data?.detail ||
      error.message ||
      'An error occurred';

    console.log(
      'FULL ERROR OBJECT: <==>',
      `URL: ${error.response?.config?.url}`,
      JSON.stringify(error.response?.data, null, 2),
    );

    return Promise.reject(new Error(serverMessage));
  },
);

export const axiosBaseQuery = async ({
  url,
  method,
  body,
  baseUrl = BASE_URL,
}: {
  url: string;
  method?: string;
  body?: object;
  baseUrl?: string;
}) => {
  try {
    const result = await axiosInstance({
      url,
      method: method as Method,
      data: body,
      baseURL: baseUrl,
    });
    return {data: result.data};
  } catch (axiosError: any) {
    return {
      error: {
        status: axiosError.response?.status,
        data: axiosError.response?.data || axiosError.message,
      },
    };
  }
};

export default axiosInstance;
