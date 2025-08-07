import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Home,
  Users,
  BookOpen,
  MessageSquare,
  Star,
  Clock,
  Shield,
  Award,
  Eye,
  Download,
  Smartphone,
  Globe,
  Zap,
  CheckCircle,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const features = [
    {
      icon: Shield,
      title: "安心・安全",
      description: "認定されたプロのペットシッターが対応",
    },
    {
      icon: Clock,
      title: "24時間対応",
      description: "緊急時も含めて24時間サポート体制",
    },
    {
      icon: Award,
      title: "実績豊富",
      description: "1000匹以上の猫ちゃんのお世話実績",
    },
  ];

  const appFeatures = [
    {
      icon: Heart,
      title: "健康管理",
      description: "愛猫の健康状態を記録・管理し、ワクチン接種や健康チェックのリマインダーを設定できます。",
    },
    {
      icon: Users,
      title: "コミュニティ",
      description: "ペット掲示板で他の飼い主と情報交換や相談ができます。動画投稿も可能です。",
    },
    {
      icon: Calendar,
      title: "ペットシッター予約",
      description: "お留守番中の愛猫のお世話を簡単に予約できます。",
    },
    {
      icon: MessageSquare,
      title: "情報共有",
      description: "愛猫の写真や動画をシェアし、飼育のノウハウを共有できます。",
    },
  ];

  const downloadStats = [
    { number: "10,000+", label: "ダウンロード数" },
    { number: "4.8★", label: "アプリ評価" },
    { number: "1000+", label: "ペットシッター" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cat-light via-cat-cream to-cat-pink/20 py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center items-center space-x-4 mb-6">
              <span className="text-6xl">🐱</span>
              <Heart className="h-12 w-12 text-primary fill-current animate-pulse" />
              <span className="text-6xl">😸</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              愛猫のための
              <span className="text-primary block mt-2">スマートケア</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              ニャンニャンアプリで、愛猫の健康管理からペットシッター予約まで、
              すべてをスマートに管理できます 🐾
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
              >
                <Download className="mr-2 h-5 w-5" />
                <span>アプリをダウンロード</span>
              </Button>
              <Link to="/forum">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6"
                >
                  <MessageSquare className="mr-2 h-5 w-5" />
                  コミュニティに参加
                </Button>
              </Link>
            </div>

            <div className="flex justify-center items-center space-x-8 mt-12 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>4.8★ アプリ評価</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🏆</span>
                <span>10,000+ ダウンロード</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              アプリの主な機能
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              愛猫と飼い主様のニーズに合わせた、様々な機能をご提供しています
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {appFeatures.map((feature, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download Stats Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              多くの方に愛されています
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              全国の猫好きの方々にご利用いただいています
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {downloadStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-cat-light/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              なぜニャンニャンが選ばれるのか
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              お客様と愛猫の信頼に応える、3つの理由
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-6 p-6 bg-white rounded-full w-fit shadow-lg">
                  <feature.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-4xl mb-6">📱🐱</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              今すぐアプリをダウンロード！
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              愛猫の健康管理からペットシッター予約まで、すべてがスマートに。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
              >
                <Download className="mr-2 h-5 w-5" />
                <span>App Store からダウンロード</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6"
              >
                <Download className="mr-2 h-5 w-5" />
                <span>Google Play からダウンロード</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>無料で利用可能</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>プライバシー保護</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>24時間サポート</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
