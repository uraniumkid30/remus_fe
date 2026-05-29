import axios, {AxiosError, Method} from 'axios';
import store, {RootState} from '@shared/state/store.ts';
import {BASE_URL} from '@services/url.ts';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
});

axiosInstance.interceptors.request.use(
  config => {
    const state = store.getState() as RootState;
    const token = state?.auth?.token;

    config.headers.set('Content-Type', 'application/json');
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
  (error: AxiosError<{ success?: boolean; message?: string; detail?: string; errors?: { detail?: string } }>) => {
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
