import axios from 'axios';

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = window.localStorage.getItem('auth-token');

    if (token) {
      config.headers["auth-token"]=  token
    }
  }
  console.log(process.env.NEXT_PUBLIC_API_URL)
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Request failed';

    return Promise.reject(new Error(message));
  }
);

export default API;