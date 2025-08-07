import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-cat-light border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xl font-bold text-primary">
              <Heart className="h-6 w-6 fill-current" />
              <span>ニャンニャン</span>
            </div>
            <p className="text-sm text-muted-foreground">
              愛猫のための最高のケアサービスを提供します。
              お留守番中の猫ちゃんも安心してお任せください。
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">サービス</h3>
            <ul className="space-y-2">
              <li>🐾 ペットシッター</li>
              <li>💬 ペット掲示板</li>
              {/* <li>🎬 動画ギャラリー</li> */} {/* Removed - videos are now in forum */}
              {/* <li>📺 ライブ配信</li> */} // Commented out
              <li>📚 猫の健康管理</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              クイックリンク
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/services"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  サービス詳細
                </Link>
              </li>
              <li>
                <Link
                  to="/staff"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  スタッフ紹介
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/encyclopedia"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  猫百科
                </Link>
              </li> */}
              <li>
                <Link
                  to="/forum"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  ペット掲示板
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/videos"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  動画ギャラリー
                </Link>
              </li> */} {/* Removed - videos are now in forum */}
              {/* <li>
                <Link
                  to="/live"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  ライブ配信
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">お問い合わせ</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>03-1234-5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@nyannyan.co.jp</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>東京都渋谷区</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 ニャンニャン株式会社. All rights reserved. 🐾</p>
        </div>
      </div>
    </footer>
  );
}
