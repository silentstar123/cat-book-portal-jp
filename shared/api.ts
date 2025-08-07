/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

// 联系表单相关类型
export interface ContactFormRequest {
  name: string;
  email: string;
  phone?: string;
  serviceType: string;
  petName?: string;
  message: string;
  preferredTime?: string;
}

export interface ContactFormResponse {
  message: string;
  data?: any;
}

// API基础URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8082/api/v1';

// 通用请求函数
async function request(url: string, options: RequestInit = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// 联系表单API
export const contactApi = {
  submitContactForm: (data: ContactFormRequest): Promise<ContactFormResponse> => {
    return request(`${API_BASE_URL}/contact/submit`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};
