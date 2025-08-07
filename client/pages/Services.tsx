import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import {
  Home,
  Clock,
  Heart,
  Shield,
  Camera,
  FileText,
  Users,
  MessageSquare,
  BookOpen,
  Stethoscope,
} from "lucide-react";

export default function Services() {
  const mainServices = [
    {
      icon: Home,
      title: "お留守番猫ちゃんサポート",
      description:
        "お仕事や旅行でお留守の間、愛猫のお世話を心を込めて行います。",
      price: "1回 3,000円〜",
      duration: "30分〜60分",
      features: [
        "🍽️ 新鮮なお食事とお水の補給",
        "🧹 トイレの清掃と管理",
        "🎾 遊び相手とコミュニケーション",
        "💊 お薬の投与（必要に応じて）",
        "📸 お世話中の写真レポート",
        "📱 お世話完了後の詳細報告",
      ],
      popular: true,
    },
    {
      icon: Users,
      title: "ペット掲示板サービス",
      description: "猫好きが集まるコミュニティで情報交換や相談ができます。",
      price: "月額 500円",
      duration: "24時間利用可能",
      features: [
        "💬 猫の健康・行動相談",
        "📷 愛猫の写真シェア",
        "🎉 地域のペットイベント情報",
        "👥 猫友達探し",
        "🏥 おすすめ獣医師情報",
        "📚 猫の飼育ノウハウ共有",
      ],
    },
    {
      icon: BookOpen,
      title: "猫プロフィール管理",
      description: "愛猫の健康状態や成長記録をデジタルで管理できます。",
      price: "月額 800円",
      duration: "データ永久保存",
      features: [
        "📊 健康状態の記録・グラフ化",
        "💉 ワクチン接種履歴管理",
        "📈 体重・成長記録",
        "🏥 医療履歴の保存",
        "📅 お世話スケジュール管理",
        "🔔 健康チェックリマインダー",
      ],
    },
  ];

  const additionalServices = [
    {
      icon: Stethoscope,
      title: "健康チェックサービス",
      description: "定期的な健康状態のチェックとアドバイス",
      price: "1回 2,000円",
    },
    {
      icon: Camera,
      title: "猫ちゃん撮影会",
      description: "プロによる愛猫の記念写真撮影",
      price: "1回 5,000円",
    },
    {
      icon: FileText,
      title: "お世話日記作成",
      description: "詳細なお世話記録とレポート作成",
      price: "月額 300円",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">🐾</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">😺</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            サービス一覧
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫と飼い主様のニーズに合わせた、様々なサービスをご提供しています
          </p>
        </div>

        {/* Main Services */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            メインサービス
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <Card
                key={index}
                className={`relative border-2 hover:shadow-xl transition-all duration-300 ${
                  service.popular
                    ? "border-primary shadow-lg"
                    : "hover:border-primary/50"
                }`}
              >
                {service.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
                    人気No.1
                  </Badge>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>

                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-primary">
                      {service.price}
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{service.duration}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <Separator className="mb-4" />
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground flex-1">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="w-full mt-6"
                    variant={service.popular ? "default" : "outline"}
                  >
                    <span className="mr-2">📱</span>
                    アプリで詳細を見る
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            追加オプションサービス
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <Card
                key={index}
                className="border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-3 p-3 bg-accent/20 rounded-full w-fit">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-xl font-bold text-primary mb-4">
                    {service.price}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    詳細を見る
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Service Guarantee */}
        <div className="bg-cat-light/50 rounded-2xl p-8 mb-16">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">安心保証</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-2">🛡️</div>
                <h4 className="font-semibold mb-2">賠償責任保険加入</h4>
                <p className="text-sm text-muted-foreground">
                  万が一の事故にも対応
                </p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📞</div>
                <h4 className="font-semibold mb-2">24時間緊急対応</h4>
                <p className="text-sm text-muted-foreground">
                  急な体調不良にも対応
                </p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h4 className="font-semibold mb-2">満足度保証</h4>
                <p className="text-sm text-muted-foreground">
                  ご満足いただけない場合は再対応
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            アプリをダウンロードして詳細を見る
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            愛猫の健康管理からペットシッター予約まで、すべてがスマートに。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <span className="mr-2">📱</span>
              App Store からダウンロード
            </Button>
            <Button variant="outline" size="lg">
              <span className="mr-2">📱</span>
              Google Play からダウンロード
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
