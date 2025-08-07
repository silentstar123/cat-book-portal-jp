import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api, User, storage } from '../lib/api';
import { toast } from '../components/ui/use-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (account: string, password: string, loginType?: 'email' | 'phone') => Promise<void>;
  register: (username: string, email: string, phone: string, password: string, avatar?: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: { username?: string; bio?: string; avatar?: string }) => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = storage.getToken();
    const savedUser = storage.getUser();
    
    if (token && savedUser) {
      setUser(savedUser);
      // Optionally verify token with server
      api.getProfile()
        .then(response => {
          if (response.user) {
            setUser(response.user);
            storage.setUser(response.user);
          }
        })
        .catch(() => {
          // Token might be invalid, clear storage
          storage.clearToken();
          storage.removeUser();
          setUser(null);
        });
    }
    
    setLoading(false);
  }, []);

  const login = async (account: string, password: string, loginType: 'email' | 'phone' = 'email') => {
    try {
      console.log('Attempting login with:', { account, loginType });
      const response = await api.login({ account, password, loginType });
      console.log('Login response:', response);
      
      if (!response.user) {
        throw new Error('Login response missing user data');
      }
      
      console.log('Token saved:', response.token ? 'Yes' : 'No');
      console.log('Token value:', response.token);
      
      // 确保token和用户信息都被正确保存
      storage.setToken(response.token);
      storage.setUser(response.user);
      setUser(response.user);
      
      toast({
        title: "ログイン成功！",
        description: `おかえりなさい、${response.user.username}さん！`,
      });
    } catch (error) {
      console.error('Login error:', error);
      toast({
        title: "ログインエラー",
        description: error instanceof Error ? error.message : "ログインに失敗しました",
        variant: "destructive",
      });
      throw error;
    }
  };

  const register = async (username: string, email: string, phone: string, password: string, avatar?: string) => {
    try {
      const response = await api.register({ username, email, phone, password, avatar });
      setUser(response.user);
      toast({
        title: "登録完了！",
        description: `ニャンニャンへようこそ、${response.user.username}さん！`,
      });
    } catch (error) {
      toast({
        title: "登録エラー",
        description: error instanceof Error ? error.message : "登録に失敗しました",
        variant: "destructive",
      });
      throw error;
    }
  };

  const logout = () => {
    storage.clearToken();
    storage.removeUser();
    setUser(null);
    toast({
      title: "ログアウト",
      description: "またのご利用をお待ちしています！",
    });
  };

  const updateProfile = async (data: { username?: string; bio?: string; avatar?: string }) => {
    try {
      const response = await api.updateProfile(data);
      setUser(response.user);
      storage.setUser(response.user);
      toast({
        title: "プロフィール更新完了",
        description: "プロフィールが正常に更新されました。",
      });
    } catch (error) {
      toast({
        title: "更新エラー",
        description: error instanceof Error ? error.message : "更新に失敗しました",
        variant: "destructive",
      });
      throw error;
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
