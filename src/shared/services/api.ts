import axios, {Method} from 'axios';
import store, {RootState}  from '@shared/state/store.ts';
import {encryptData, decryptData} from '@utils';
import {BASE_URL} from '@services/url.ts';

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

// Request Interceptor: Encrypt payload and log requests
axiosInstance.interceptors.request.use(
  async config => {
    const token =
      (store.getState() as RootState)?.auth?.accessToken;

    console.log('auth token here', token);
    console.log('Request Headers:', config.headers); // Log headers
    console.log('Request Data:', config.data);
    if (config.data) {
      // config.data = {key: encryptData(config.data)};
      config.headers['x-language-code'] = 'en';
      config.headers['Content-Type'] = 'application/json'; // Set header to JSON
      config.headers.Accept = 'application/json'; // Accept JSON response
      config.headers['x-affiliate-code'] = 'ENG';
      config.timeout = 300000;
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response: any) => {
    // TODO: decrypt the response
    return response;
  },

  error => {
    let errorMessage = 'An error occurred';

    if (error.response) {
      const {status, data} = error.response;
      const errorData = data?.message;

      console.log('errorData', errorData);
    } else {
      errorMessage = 'No response from server';
    }
    // console.log('FULL ERROR OBJECT:', JSON.stringify(error, null, 2));

    return Promise.reject(new Error(errorMessage));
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
    return {data: result.data}; // Return the result
  } catch (axiosError) {
    let err = axiosError;
    return {
      error: {
        status: err.response?.status,
        data: err.response?.data || err.message,
      },
    };
  }
};

export default axiosInstance;
