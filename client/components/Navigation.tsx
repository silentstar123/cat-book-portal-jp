import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Heart, Menu, X, User, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { AuthModal } from "./AuthModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function Navigation() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const navItems = [
    { href: "/", label: "ホーム", icon: "🏠" },
    { href: "/services", label: "サービス", icon: "🐾" },
    { href: "/staff", label: "スタッフ", icon: "👥" },
    // { href: "/encyclopedia", label: "猫百科", icon: "📚" },
    { href: "/forum", label: "ペット掲示板", icon: "💬" },
    // { href: "/videos", label: "動画", icon: "🎬" },
    // { href: "/live", label: "ライブ", icon: "📺" },
    { href: "/contact", label: "お問い合わせ", icon: "📞" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 text-2xl font-bold text-primary"
          >
            <Heart className="h-8 w-8 fill-current" />
            <span className="hidden sm:block">ニャンニャン</span>
            <span className="sm:hidden">🐱</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href}>
                <Button
                  variant={
                    location.pathname === item.href ? "default" : "ghost"
                  }
                  className={cn(
                    "text-sm font-medium transition-colors",
                    location.pathname === item.href &&
                      "bg-primary text-primary-foreground",
                  )}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Button>
              </Link>
            ))}

            {/* Auth Section */}
            <div className="ml-4 pl-4 border-l border-border">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2">
                      <span className="text-lg">{user?.avatar || '😊'}</span>
                      <span className="hidden lg:block">{user?.username || 'ユーザー'}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{user?.avatar || '😊'}</span>
                        <div>
                          <div className="font-medium">{user?.username || 'ユーザー'}</div>
                          <div className="text-xs text-muted-foreground">
                            レピュテーション: {user?.reputation || 0}
                          </div>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      プロフィール
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      ログアウト
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <AuthModal>
                  <Button>ログイン</Button>
                </AuthModal>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button
                    variant={
                      location.pathname === item.href ? "default" : "ghost"
                    }
                    className={cn(
                      "w-full justify-start text-sm font-medium",
                      location.pathname === item.href &&
                        "bg-primary text-primary-foreground",
                    )}
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.label}
                  </Button>
                </Link>
              ))}

              {/* Mobile Auth Section */}
              <div className="pt-4 border-t border-border">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center space-x-3 px-3 py-2 mb-2">
                      <span className="text-2xl">{user?.avatar || '😊'}</span>
                      <div>
                        <div className="font-medium">{user?.username || 'ユーザー'}</div>
                        <div className="text-xs text-muted-foreground">
                          レピュテーション: {user?.reputation || 0}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                      className="w-full justify-start"
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      ログアウト
                    </Button>
                  </>
                ) : (
                  <AuthModal>
                    <Button
                      className="w-full"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      ログイン・新規登録
                    </Button>
                  </AuthModal>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
