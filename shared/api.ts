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

// 视频相关类型定义
export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  category: string;
  duration: string;
  views: number;
  likes: number;
  comments: number;
  uploadDate: string;
  uploader: {
    name: string;
    avatar?: string;
  };
  tags: string[];
  videoUrl?: string;
  postId?: string;
  videoId?: string;
  status?: string;
}

export interface VideoUploadRequest {
  title: string;
  description: string;
  category: string;
  tags: string;
  postId?: string;
  account?: string;
}

export interface VideoUploadResponse {
  code: number;
  message: string;
  data?: {
    videoId: string;
    postId: string;
    status: string;
  };
}

export interface VideoListResponse {
  code: number;
  message: string;
  data?: {
    list?: Video[];
    rows?: Video[];
    total?: number;
    page?: number;
    pageSize?: number;
  };
}

export interface VideoComment {
  id: string;
  content: string;
  nickname: string;
  avatar?: string;
  createdAt: string;
  userId?: string;
}

export interface VideoCommentRequest {
  content: string;
}

export interface VideoCommentResponse {
  code: number;
  message: string;
  data?: {
    list?: VideoComment[];
    rows?: VideoComment[];
    total?: number;
  };
}

// API基础URL - 连接到catcal后端
export const API_BASE_URL = 'http://localhost:8082/api/v1';

// 获取token的辅助函数
function getToken(): string | null {
  return localStorage.getItem('auth_token');
}

// 通用请求函数
async function request(url: string, options: RequestInit = {}) {
  try {
    const token = getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    if (token) {
      headers['Authorization'] = token;
    }

    const response = await fetch(url, {
      headers,
      mode: 'cors', // 启用CORS
      ...options,
    });

    if (!response.ok) {
      // 尝试解析错误响应
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {
        // 如果无法解析JSON，使用默认错误消息
      }
      
      // 如果是401错误，清除token
      if (response.status === 401) {
        localStorage.removeItem('auth_token');
        errorMessage = '登録が必要です';
      }
      
      const error = new Error(errorMessage);
      (error as any).status = response.status;
      throw error;
    }

    return response.json();
  } catch (error) {
    console.error('API请求失败:', error);
    throw error;
  }
}

// 文件上传请求函数
async function uploadRequest(url: string, formData: FormData) {
  try {
    const token = getToken();
    const headers: Record<string, string> = {};

    if (token) {
      headers['Authorization'] = token;
    }

    const response = await fetch(url, {
      method: 'POST',
      body: formData,
      headers,
      mode: 'cors',
    });

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {
        // 如果无法解析JSON，使用默认错误消息
      }
      
      // 如果是401错误，清除token
      if (response.status === 401) {
        localStorage.removeItem('auth_token');
        errorMessage = '登録が必要です';
      }
      
      const error = new Error(errorMessage);
      (error as any).status = response.status;
      throw error;
    }

    return response.json();
  } catch (error) {
    console.error('文件上传失败:', error);
    throw error;
  }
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

// 视频API
export const videoApi = {
  // 获取视频列表
  getVideoList: (params: {
    page?: number;
    pageSize?: number;
    category?: string;
    search?: string;
    sortBy?: string;
  } = {}): Promise<VideoListResponse> => {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString());
    if (params.category && params.category !== 'all') searchParams.append('channelId', params.category);
    if (params.search) searchParams.append('keyword', params.search);
    if (params.sortBy) searchParams.append('sortBy', params.sortBy);
    
    return request(`${API_BASE_URL}/forums/page/list?${searchParams.toString()}`);
  },

  // 获取单个视频信息
  getVideo: (postId: string): Promise<{ code: number; data?: Video; message: string }> => {
    return request(`${API_BASE_URL}/forums/${postId}`);
  },

  // 上传视频
  uploadVideo: (file: File, data: VideoUploadRequest): Promise<VideoUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('tags', data.tags);
    if (data.postId) formData.append('postId', data.postId);
    if (data.account) formData.append('account', data.account);
    
    return uploadRequest(`${API_BASE_URL}/video/upload`, formData);
  },

  // 获取视频评论
  getVideoComments: (postId: string, params: {
    page?: number;
    pageSize?: number;
  } = {}): Promise<VideoCommentResponse> => {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString());
    
    return request(`${API_BASE_URL}/comments/${postId}?${searchParams.toString()}`);
  },

  // 发送视频评论
  postVideoComment: (postId: string, data: VideoCommentRequest): Promise<{ code: number; message: string }> => {
    return request(`${API_BASE_URL}/comments/${postId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // 点赞视频
  likeVideo: (postId: string): Promise<{ code: number; message: string }> => {
    return request(`${API_BASE_URL}/posts/${postId}/like`, {
      method: 'POST',
    });
  },

  // 取消点赞视频
  unlikeVideo: (postId: string): Promise<{ code: number; message: string }> => {
    return request(`${API_BASE_URL}/posts/${postId}/unlike`, {
      method: 'DELETE',
    });
  },

  // 收藏视频
  favoriteVideo: (postId: string): Promise<{ code: number; message: string }> => {
    return request(`${API_BASE_URL}/posts/${postId}/favorite`, {
      method: 'POST',
    });
  },

  // 取消收藏视频
  unfavoriteVideo: (postId: string): Promise<{ code: number; message: string }> => {
    return request(`${API_BASE_URL}/posts/${postId}/unfavorite`, {
      method: 'DELETE',
    });
  },

  // 获取视频播放URL
  getVideoPlayUrl: (videoId: string): string => {
    return `${API_BASE_URL}/video/${videoId}/stream`;
  },

  // 获取视频缩略图URL
  getVideoThumbnailUrl: (videoId: string): string => {
    return `${API_BASE_URL}/video/${videoId}/thumbnail`;
  },
};
