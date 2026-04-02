import axios from 'axios';
import type { AxiosInstance } from 'axios';

// TODO: Set base URL from environment/config
const API_BASE_URL = 'http://localhost:3000/api/v1';

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// TODO: Add request interceptor to inject auth token from authStore
// TODO: Add response interceptor to handle 401 → refresh token or logout
