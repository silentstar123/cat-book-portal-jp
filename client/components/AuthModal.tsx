import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useAuth } from "../contexts/AuthContext";

interface AuthModalProps {
  children: React.ReactNode;
  defaultTab?: 'login' | 'register';
}

export function AuthModal({ children, defaultTab = 'login' }: AuthModalProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [loading, setLoading] = useState(false);
  
  // Login form state
  const [loginData, setLoginData] = useState({
    loginType: 'email' as 'email' | 'phone',
    account: '',
    password: '',
  });

  // Register form state
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    avatar: '😊',
  });

  const { login, register } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginData.account || !loginData.password) return;

    setLoading(true);
    try {
      await login(loginData.account, loginData.password, loginData.loginType);
      setOpen(false);
      setLoginData({ loginType: 'email', account: '', password: '' });
    } catch (error) {
      // Error is handled in context
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerData.username || !registerData.email || !registerData.phone || !registerData.password) return;
    
    if (registerData.password !== registerData.confirmPassword) {
      // Show error
      return;
    }

    setLoading(true);
    try {
      await register(registerData.username, registerData.email, registerData.phone, registerData.password, registerData.avatar);
      setOpen(false);
      setRegisterData({ username: '', email: '', phone: '', password: '', confirmPassword: '', avatar: '😊' });
    } catch (error) {
      // Error is handled in context
    } finally {
      setLoading(false);
    }
  };

  const avatarOptions = ['😊', '🐱', '😸', '😺', '👩', '👨', '🧑‍⚕️', '👩‍💼', '👨‍💼'];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>ニャンニャンへようこそ 🐱</DialogTitle>
          <DialogDescription>
            アカウントにログインするか、新しいアカウントを作成してください
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'login' | 'register')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">ログイン</TabsTrigger>
            <TabsTrigger value="register">新規登録</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label>ログイン方法</Label>
                <Select 
                  value={loginData.loginType} 
                  onValueChange={(value) => setLoginData({ ...loginData, loginType: value as 'email' | 'phone' })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">メールアドレス</SelectItem>
                    <SelectItem value="phone">携帯電話番号</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-account">
                  {loginData.loginType === 'email' ? 'メールアドレス' : '携帯電話番号'}
                </Label>
                <Input
                  id="login-account"
                  type={loginData.loginType === 'email' ? 'email' : 'tel'}
                  placeholder={loginData.loginType === 'email' ? 'example@email.com' : '090-0000-0000'}
                  value={loginData.account}
                  onChange={(e) => setLoginData({ ...loginData, account: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">パスワード</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="パスワード"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading || !loginData.account || !loginData.password}
              >
                {loading ? "ログイン中..." : "ログイン"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="register" className="space-y-4">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="register-username">ユーザー名</Label>
                <Input
                  id="register-username"
                  placeholder="猫好きユーザー"
                  value={registerData.username}
                  onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-email">メールアドレス</Label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="example@email.com"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-phone">携帯電話番号</Label>
                <Input
                  id="register-phone"
                  type="tel"
                  placeholder="090-0000-0000"
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-password">パスワード</Label>
                <Input
                  id="register-password"
                  type="password"
                  placeholder="パスワード"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">パスワード確認</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="パスワードを再入力"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>アバター</Label>
                <div className="flex flex-wrap gap-2">
                  {avatarOptions.map((avatar) => (
                    <button
                      key={avatar}
                      type="button"
                      className={`w-10 h-10 text-lg border rounded ${
                        registerData.avatar === avatar ? 'border-primary bg-primary/10' : 'border-border'
                      }`}
                      onClick={() => setRegisterData({ ...registerData, avatar })}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading || !registerData.username || !registerData.email || !registerData.phone || !registerData.password || registerData.password !== registerData.confirmPassword}
              >
                {loading ? "登録中..." : "アカウント作成"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
