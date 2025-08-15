// API client for ニャンニャン app

// 配置API基础URL - 本地服务器用于联系表单等功能，catcal后端用于其他功能
const LOCAL_API_BASE_URL = 'http://localhost:3001/api';
const CATCAL_API_BASE_URL = 'http://localhost:8082/api/v1';

// 图片URL处理函数
export const getPreviewImageUrl = (path: string, width?: number, height?: number): string => {
  if (!path || typeof path !== 'string') return '';
  
  // 检查是否是有效的图片文件
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
  const extPattern = allowedExtensions.join('|');
  const regex = new RegExp(`\\.(${extPattern})$`, 'i');
  
  if (!regex.test(path)) return '';
  
  // 构建完整的图片URL - 使用与API客户端相同的代理路径
  let url = `/api/v1/file?path=${encodeURIComponent(path)}`;
  if (width && height) {
    url += `&width=${width}&height=${height}`;
  }
  
  return url;
};

// 批量获取预览图片地址
export const getPreviewImageUrls = (paths: string[], width?: number, height?: number): string[] => {
  if (!Array.isArray(paths) || paths.length === 0) return [];
  
  return paths
    .filter(path => path && typeof path === 'string')
    .map(path => getPreviewImageUrl(path, width, height))
    .filter(url => url !== '');
};

// 判断是否是图片文件
export const isImageFile = (url: string): boolean => {
  if (!url) return false;
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
  const extension = url.split('.').pop()?.toLowerCase();
  return extension ? imageExtensions.includes(extension) : false;
};

// 判断是否是视频文件
export const isVideoFile = (url: string): boolean => {
  if (!url) return false;
  const videoExtensions = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'];
  const extension = url.split('.').pop()?.toLowerCase();
  return extension ? videoExtensions.includes(extension) : false;
};

// 后端响应格式
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  code: number;
  timestamp: number;
  data: T;
}

// Media类型
export interface Media {
  mediaType: string;
  name: string;
  path: string;
  coverUrl?: string;
}

// Types
export interface User {
  id: number;
  username: string;
  email: string;
  avatar: string;
  bio?: string;
  reputation: number;
  followers_count: number;
  is_verified: boolean;
  is_staff: boolean;
  created_at: string;
}

// Catcal后端用户类型 - 匹配后端UserView
export interface CatcalUser {
  nickname: string;
  account: string;
  phone: string;
  role: string;
  email: string;
  avatar: Media | null;
  birthday: number;
  address: string;
  signature: string;
  emailValid: boolean;
  phoneValid: boolean;
  token: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  category: string;
  tags: string[];
  likes: number;
  replies: number;
  views: number;
  isPinned: boolean;
  images: string[];
  createdAt: string;
  author: {
    id: number;
    name: string;
    avatar: string;
    reputation: number;
    isVerified: boolean;
  };
}

// Catcal后端帖子类型
export interface CatcalPost {
  postId: number;
  title: string;
  content: string;
  channelId: string;
  attachments: Media[];
  tags: string[];
  ip: string;
  likeCount: number;
  favoritedCount: number;
  status: number;
  author: CatcalUser;
  createTime: number;
  commentCount: number;
  latestComment?: any;
  city: string;
  isLiked: boolean;
  isFavorited: boolean;
}

// 服务类型
export interface ServiceTypeView {
  name: string;
  displayName: string;
  type: string;
  price: number;
}

// 订单详情
export interface OrderDetail {
  orderId: string;
  serviceType: string;
  serviceTypeDisplay: string;
  serviceDays: number;
  timeStart: number;
  timeEnd: number;
  orderStatus: string;
  price: number;
  remark: string;
  address: any;
  userInfo: any;
}

// 简单订单视图
export interface SimpleOrderView {
  orderId: string;
  serviceType: string;
  serviceTypeDisplay: string;
  serviceDays: number;
  timeStart: number;
  timeEnd: number;
  orderStatus: string;
  price: number;
  remark: string;
  createTime: number;
}

export interface Video {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  duration: string;
  views: number;
  likes: number;
  comments: number;
  tags: string[];
  videoUrl: string;
  uploadDate: string;
  uploader: {
    id: number;
    name: string;
    avatar: string;
    isVerified: boolean;
  };
}

export interface LiveStream {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  viewers: number;
  isLive: boolean;
  tags: string[];
  startTime: string;
  isPrivate: boolean;
  streamer: {
    id: number;
    name: string;
    avatar: string;
    followers: number;
    isVerified: boolean;
  };
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  isPopular: boolean;
}

export interface Staff {
  id: number;
  name: string;
  role: string;
  avatar: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  specialties: string[];
  certifications: string[];
  bio: string;
  languages: string[];
  availability: string;
  location: string;
  achievements: string[];
  personalCats: any[];
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content?: any;
  category: string;
  author: string;
  readTime: string;
  difficulty: string;
  rating: number;
  views: number;
  tags: string[];
  publishDate: string;
}

// Storage utilities
export const storage = {
  getToken: () => localStorage.getItem('auth_token'),
  setToken: (token: string) => localStorage.setItem('auth_token', token),
  removeToken: () => localStorage.removeItem('auth_token'),
  getUser: (): User | null => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  setUser: (user: User) => localStorage.setItem('user', JSON.stringify(user)),
  removeUser: () => localStorage.removeItem('user'),
  // 调试函数
  debugToken: () => {
    const token = localStorage.getItem('auth_token');
    console.log('Current token:', token);
    console.log('Token exists:', !!token);
    return token;
  },
  clearToken: () => localStorage.removeItem('auth_token')
};

// API client class
class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = storage.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    if (token) {
      headers['Authorization'] = token;
    }

    const url = `/api/v1${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        storage.clearToken();
        throw new Error('認証が必要です');
      }
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  }

  // Authentication - 适配catcal后端
  async register(data: { username: string; email: string; phone: string; password: string; avatar?: string }) {
    const response = await this.request<ApiResponse<CatcalUser>>('/user/register', {
      method: 'POST',
      body: JSON.stringify({
        nickName: data.username,
        email: data.email,
        phone: data.phone,
        password: data.password,
        userRole: 'user'
      }),
    });
    
    storage.setToken(response.data.token);
    storage.setUser(this.convertCatcalUserToUser(response.data));
    return { token: response.data.token, user: this.convertCatcalUserToUser(response.data) };
  }

  async login(data: { account: string; password: string; loginType?: 'email' | 'phone' }) {
    const response = await this.request<ApiResponse<CatcalUser>>('/login', {
      method: 'POST',
      body: JSON.stringify({
        loginType: data.loginType || 'email',
        account: data.account,
        password: data.password
      }),
    });
    
    storage.setToken(response.data.token);
    storage.setUser(this.convertCatcalUserToUser(response.data));
    return { token: response.data.token, user: this.convertCatcalUserToUser(response.data) };
  }

  async getProfile() {
    const user = storage.getUser();
    if (!user || !user.username) {
      throw new Error('User not found or incomplete user data');
    }
    
    const response = await this.request<{ user: CatcalUser }>(`/users/${user.username}`);
    return { user: this.convertCatcalUserToUser(response.user) };
  }

  async updateProfile(data: { username?: string; bio?: string; avatar?: string }) {
    const response = await this.request<{ user: CatcalUser }>('/users/update', {
      method: 'POST',
      body: JSON.stringify({
        nickName: data.username,
        bio: data.bio,
        avatar: data.avatar
      }),
    });
    
    storage.setUser(this.convertCatcalUserToUser(response.user));
    return { user: this.convertCatcalUserToUser(response.user) };
  }

  logout() {
    storage.removeToken();
    storage.removeUser();
  }

  // Forum - 适配catcal后端
  async getPosts(params?: { category?: string; search?: string; sort?: string; page?: number; pageSize?: number; myCity?: boolean }) {
    const searchParams = new URLSearchParams();
    if (params) {
      if (params.category) searchParams.append('channelId', params.category);
      if (params.search) searchParams.append('keyword', params.search);
      if (params.page) searchParams.append('page', params.page.toString());
      if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString());
      else searchParams.append('pageSize', '20');
      if (params.myCity) searchParams.append('myCity', params.myCity.toString());
    }
    
    const response = await this.request<ApiResponse<{ total: number; rows: CatcalPost[] }>>(`/forums/page/list?${searchParams}`);
    return response;
  }

  async createPost(data: { title: string; content: string; category: string; tags?: string[]; images?: string[] }) {
    const response = await this.request<ApiResponse<CatcalPost>>('/forums/display', {
      method: 'POST',
      body: JSON.stringify({
        title: data.title,
        content: data.content,
        channelId: data.category,
        attachments: data.images?.map(img => ({ path: img, mediaType: 'image' })) || []
      }),
    });
    
    return response;
  }

  async likePost(postId: number) {
    return this.request<ApiResponse<{ liked: boolean }>>(`/forums/like/${postId}`, {
      method: 'POST',
    });
  }

  async unlikePost(postId: number) {
    return this.request<ApiResponse<{ liked: boolean }>>(`/forums/like/${postId}`, {
      method: 'DELETE',
    });
  }

  // 收藏相关API
  async favoritePost(postId: number) {
    return this.request<ApiResponse<{ favorited: boolean }>>(`/forums/favorite/${postId}`, {
      method: 'POST',
    });
  }

  async unfavoritePost(postId: number) {
    return this.request<ApiResponse<{ favorited: boolean }>>(`/forums/favorite/${postId}`, {
      method: 'DELETE',
    });
  }

  async getReplies(postId: number, page?: number, pageSize?: number) {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (pageSize) params.append('pageSize', pageSize.toString());
    
    return this.request<ApiResponse<{ total: number; rows: any[] }>>(`/forums/comment/${postId}?${params}`);
  }

  async createReply(postId: number, content: string) {
    return this.request<ApiResponse<{ reply: any }>>(`/forums/comment/${postId}`, {
      method: 'POST',
      body: JSON.stringify({ 
        content: content 
      }),
    });
  }

  async getPostDetail(postId: number) {
    return this.request<ApiResponse<CatcalPost>>(`/forums/${postId}`);
  }

  async deletePost(postId: number) {
    return this.request<ApiResponse<null>>(`/forums/${postId}`, {
      method: 'DELETE',
    });
  }

  // Services
  async getServices() {
    return this.request<{ services: Service[] }>('/order/servicetypes');
  }

  async getStaff() {
    return this.request<{ staff: Staff[] }>('/staff/staffs');
  }



  // Videos
  async getVideos(params?: { category?: string; search?: string; sort?: string; page?: number }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
    }
    
    return this.request<{ videos: Video[] }>(`/videos?${searchParams}`);
  }

  async uploadVideo(data: { title: string; description: string; category: string; tags?: string[] }) {
    return this.request<{ video: Video }>('/videos', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async likeVideo(videoId: number) {
    return this.request<{ liked: boolean }>(`/videos/${videoId}/like`, {
      method: 'POST',
    });
  }

  // Live Streaming
  async getLiveStreams(params?: { category?: string; search?: string }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
    }
    
    return this.request<{ streams: LiveStream[] }>(`/live?${searchParams}`);
  }

  async startLiveStream(data: { title: string; description?: string; category: string; tags?: string[]; isPrivate?: boolean }) {
    return this.request<{ streamId: number; streamKey: string }>('/live', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async endLiveStream(streamId: number) {
    return this.request<{ message: string }>(`/live/${streamId}/end`, {
      method: 'PUT',
    });
  }

  async getChatMessages(streamId: number, page?: number) {
    const searchParams = new URLSearchParams();
    if (page) searchParams.append('page', page.toString());
    
    return this.request<{ messages: any[] }>(`/live/${streamId}/chat?${searchParams}`);
  }

  async sendChatMessage(streamId: number, message: string, isSuper?: boolean) {
    return this.request<{ chatMessage: any }>(`/live/${streamId}/chat`, {
      method: 'POST',
      body: JSON.stringify({ message, isSuper }),
    });
  }

  // Encyclopedia
  async getArticles(params?: { category?: string; search?: string; sort?: string; page?: number }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
    }
    
    return this.request<{ articles: Article[] }>(`/encyclopedia?${searchParams}`);
  }

  async getArticle(articleId: number) {
    return this.request<{ article: Article }>(`/encyclopedia/${articleId}`);
  }

  // Contact - 使用本地API
  async submitContactForm(data: {
    name: string;
    email: string;
    phone?: string;
    serviceType?: string;
    petName?: string;
    message: string;
    preferredTime?: string;
  }) {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }

  // 预约相关接口
  async getServiceTypes() {
    return await this.request<ApiResponse<ServiceTypeView[]>>('/order/servicetypes', {
      method: 'GET',
    });
  }

  async createBooking(data: {
    quantity: number;
    serviceType: string;
    serviceDays: number;
    timeStart: number;
    timeEnd: number;
    addressId: number;
    remark?: string;
    valueAddedServices?: string[];
    additionalNotes?: string;
  }) {
    return await this.request<ApiResponse<OrderDetail>>('/order/new', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getBookingPrice(data: {
    quantity: number;
    serviceType: string;
    serviceDays: number;
    valueAddedServices?: string[];
  }) {
    return await this.request<ApiResponse<number>>('/order/price', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getMyBookings(page?: number, pageSize?: number) {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (pageSize) params.append('pageSize', pageSize.toString());
    
    return await this.request<ApiResponse<{ data: SimpleOrderView[]; total: number }>>(`/order/list?${params}`, {
      method: 'GET',
    });
  }

  // 转换函数
  private convertCatcalUserToUser(catcalUser: CatcalUser): User {
    return {
      id: 0, // catcal没有用户ID
      username: catcalUser.nickname,
      email: catcalUser.email,
      avatar: catcalUser.avatar?.path || '',
      bio: catcalUser.signature,
      reputation: 0, // catcal没有reputation字段
      followers_count: 0, // catcal没有followers_count字段
      is_verified: catcalUser.role === 'admin',
      is_staff: catcalUser.role === 'admin',
      created_at: '' // catcal没有created_at字段
    };
  }

  private convertCatcalPostToPost(catcalPost: CatcalPost): Post {
    return {
      id: catcalPost.postId,
      title: catcalPost.title,
      content: catcalPost.content,
      category: catcalPost.channelId,
      tags: catcalPost.tags || [],
      likes: catcalPost.likeCount,
      replies: catcalPost.commentCount,
      views: 0, // catcal没有views字段
      isPinned: false, // catcal没有isPinned字段
      images: catcalPost.attachments?.map(att => att.path) || [],
      createdAt: new Date(catcalPost.createTime).toISOString(),
      author: {
        id: 0, // catcal没有用户ID
        name: catcalPost.author.nickname,
        avatar: catcalPost.author.avatar?.path || '',
        reputation: 0,
        isVerified: false
      }
    };
  }
}

export const api = new ApiClient();
export default api;


