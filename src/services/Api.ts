import axios from "axios";
import type { AxiosInstance, AxiosRequestConfig } from "axios";


const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export interface ApiResponse<T = unknown> {
  success?: boolean;
  message?: string;
  data?: T;
  total?: number;
  access_token?: string;
  token_type?: string;
  usuario?: Record<string, unknown>;
}

type HttpMethod = "get" | "post" | "put" | "delete" | "patch";

class Api {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: { "Content-Type": "application/json" },
    });

    // 🔐 Token interceptor
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("token");
        if (token) {
          config.params = { ...config.params, token };
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 🚨 Handle 401 errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );
  }

  private async request<T = unknown>(
    method: HttpMethod,
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.api({
        method,
        url: endpoint,
        data: method !== "get" && method !== "delete" ? data : undefined,
        ...config,
      });
      return response.data as ApiResponse<T>;
    } catch (error: unknown) {
      let message = "Error en la petición";
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as Record<string, unknown>;
        message =
          (errorData?.message as string) ||
          (errorData?.detail as string) ||
          error.message ||
          message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      throw new Error(message);
    }
  }

  public get<T = unknown>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("get", endpoint, undefined, config);
  }

  public post<T = unknown>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("post", endpoint, data, config);
  }

  public put<T = unknown>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("put", endpoint, data, config);
  }

  public delete<T = unknown>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("delete", endpoint, undefined, config);
  }

  public patch<T = unknown>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("patch", endpoint, data, config);
  }
}

export default new Api();

