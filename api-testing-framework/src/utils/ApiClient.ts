import { APIRequestContext } from '@playwright/test';
import { apiConfig } from '../config/api.config';

/**
 * ApiClient - Wrapper around Playwright's APIRequestContext.
 * Provides typed methods for common HTTP operations.
 */
export class ApiClient {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /** GET request */
  async get<T>(endpoint: string, params?: Record<string, string>): Promise<{ status: number; body: T }> {
    const response = await this.request.get(`${apiConfig.baseUrl}${endpoint}`, {
      headers: apiConfig.headers,
      params,
    });
    const body = await response.json();
    return { status: response.status(), body: body as T };
  }

  /** POST request */
  async post<T>(endpoint: string, data: Record<string, unknown>): Promise<{ status: number; body: T }> {
    const response = await this.request.post(`${apiConfig.baseUrl}${endpoint}`, {
      headers: apiConfig.headers,
      data,
    });
    const body = await response.json();
    return { status: response.status(), body: body as T };
  }

  /** PUT request */
  async put<T>(endpoint: string, data: Record<string, unknown>): Promise<{ status: number; body: T }> {
    const response = await this.request.put(`${apiConfig.baseUrl}${endpoint}`, {
      headers: apiConfig.headers,
      data,
    });
    const body = await response.json();
    return { status: response.status(), body: body as T };
  }

  /** PATCH request */
  async patch<T>(endpoint: string, data: Record<string, unknown>): Promise<{ status: number; body: T }> {
    const response = await this.request.patch(`${apiConfig.baseUrl}${endpoint}`, {
      headers: apiConfig.headers,
      data,
    });
    const body = await response.json();
    return { status: response.status(), body: body as T };
  }

  /** DELETE request */
  async delete(endpoint: string): Promise<{ status: number }> {
    const response = await this.request.delete(`${apiConfig.baseUrl}${endpoint}`, {
      headers: apiConfig.headers,
    });
    return { status: response.status() };
  }
}
