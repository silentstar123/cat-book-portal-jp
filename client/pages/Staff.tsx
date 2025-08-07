import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Heart,
  Star,
  Award,
  Clock,
  MessageSquare,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Users,
  CheckCircle,
} from "lucide-react";

export default function Staff() {
  const [selectedStaff, setSelectedStaff] = useState<number | null>(null);

  const staffMembers = [
    {
      id: 1,
      name: "田中 みかん",
      role: "シニアペットシッター",
      avatar: "🧑‍⚕️",
      experience: "8年",
      rating: 4.9,
      reviews: 156,
      specialties: ["シニア猫ケア", "医療サポート", "行動分析"],
      certifications: [
        "認定ペットシッター",
        "動物看護師補",
        "キャットケアスペシャリスト",
      ],
      bio: "8年間で200匹以上の猫ちゃんのお世話をしてきました。特にシニア猫の健康管理と医療サポートを得意としており、飼い主様が安心してお留守にできるよう心がけています。",
      languages: ["日本語", "英語"],
      availability: "月〜金 9:00-18:00",
      location: "渋谷区・新宿区",
      achievements: [
        "ペットシッター年間優秀賞 2023",
        "顧客満足度98%達成",
        "緊急対応実績50件以上",
      ],
      personalCats: [
        { name: "しろ", age: "12歳", breed: "ペルシャ" },
        { name: "くろ", age: "6歳", breed: "アメリカンショートヘア" },
      ],
      recentReviews: [
        {
          customer: "佐藤様",
          rating: 5,
          comment: "みかんさんのおかげで老猫のタロウが元気に過ごせました。",
          date: "2024年1���",
        },
        {
          customer: "山田様",
          rating: 5,
          comment: "医療知識が豊富で安心してお任せできます。",
          date: "2024年1月",
        },
      ],
    },
    {
      id: 2,
      name: "鈴木 さくら",
      role: "ペットシッター",
      avatar: "👩‍💼",
      experience: "5年",
      rating: 4.8,
      reviews: 98,
      specialties: ["子猫ケア", "多頭飼い", "写真撮影"],
      certifications: ["認定ペットシッター", "動物行動学認定"],
      bio: "子猫から成猫まで、どんな性格の猫ちゃんとも仲良くなるのが得意です。お世話中の可愛い写真もたくさん撮影してお送りします！",
      languages: ["日本語"],
      availability: "火〜土 8:00-19:00",
      location: "世田谷区・目黒区",
      achievements: [
        "新人ペットシッター指導担当",
        "写真撮影コンテスト入賞",
        "多頭飼い専門ケア実績",
      ],
      personalCats: [
        { name: "みー", age: "3歳", breed: "スコティッシュフォールド" },
      ],
      recentReviews: [
        {
          customer: "田中様",
          rating: 5,
          comment: "子���の世話が本当に上手で、写真も素敵でした。",
          date: "2024年1月",
        },
        {
          customer: "高橋様",
          rating: 4,
          comment: "3匹の猫を丁寧にお世話していただきました。",
          date: "2024年1月",
        },
      ],
    },
    {
      id: 3,
      name: "佐藤 ゆず",
      role: "ペットシッター",
      avatar: "👩‍🎓",
      experience: "3年",
      rating: 4.7,
      reviews: 67,
      specialties: ["初回カウンセリング", "不安な猫のケア", "健康チェック"],
      certifications: ["認定ペットシッター", "ペット栄養管理士"],
      bio: "飼い主様との丁寧なコミュニケーションを大切にし、猫ちゃん一匹一匹の個性に合わせたお世話を心がけています。",
      languages: ["日本語"],
      availability: "月〜木 10:00-17:00",
      location: "品川区・大田区",
      achievements: [
        "カスタマーサービス賞",
        "初回利用満足度95%",
        "栄養管理指導実績",
      ],
      personalCats: [
        { name: "ももちゃん", age: "8歳", breed: "ラグドール" },
        { name: "はなちゃん", age: "2歳", breed: "���ンガル" },
      ],
      recentReviews: [
        {
          customer: "小林様",
          rating: 5,
          comment:
            "初めてのお願いでしたが、とても丁寧に対応していただきました。",
          date: "2024年1月",
        },
      ],
    },
  ];

  const teamStats = [
    { label: "総経験年数", value: "16年+", icon: Clock },
    { label: "お世話実績", value: "1,000匹+", icon: Heart },
    { label: "平均評価", value: "4.8★", icon: Star },
    { label: "お客様満足度", value: "97%", icon: Award },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">👥</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            スタッフ紹介
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫のお世話を心を込めて行う、経験豊富で資格を持ったスタッフをご紹介します
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {teamStats.map((stat, index) => (
            <Card key={index} className="text-center border-primary/20">
              <CardContent className="pt-6">
                <div className="mx-auto mb-3 p-3 bg-primary/10 rounded-full w-fit">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Staff Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {staffMembers.map((staff) => (
            <Card
              key={staff.id}
              className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl group"
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-4xl mb-3 mx-auto">
                      {staff.avatar}
                    </div>
                    <Badge className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-green-500">
                      オンライン
                    </Badge>
                  </div>
                </div>

                <CardTitle className="text-xl mb-2">{staff.name}</CardTitle>
                <CardDescription className="text-base mb-3">
                  {staff.role}
                </CardDescription>

                <div className="flex justify-center items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>経験{staff.experience}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{staff.rating}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 justify-center mb-4">
                  {staff.specialties.slice(0, 3).map((specialty, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-2">
                    📍 {staff.location}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {staff.reviews}件のレビュー
                  </div>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full" variant="outline">
                      詳細プロフィール
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-3xl">
                          {staff.avatar}
                        </div>
                        <div>
                          <DialogTitle className="text-2xl">
                            {staff.name}
                          </DialogTitle>
                          <DialogDescription className="text-lg">
                            {staff.role}
                          </DialogDescription>
                        </div>
                      </div>
                    </DialogHeader>

                    <Tabs defaultValue="profile" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="profile">プロフィール</TabsTrigger>
                        <TabsTrigger value="reviews">レビュー</TabsTrigger>
                        <TabsTrigger value="schedule">スケジュール</TabsTrigger>
                        <TabsTrigger value="cats">愛猫紹介</TabsTrigger>
                      </TabsList>

                      <TabsContent value="profile" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="font-semibold mb-3 flex items-center">
                              <Users className="h-5 w-5 mr-2 text-primary" />
                              基本情報
                            </h3>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  経験年数:
                                </span>
                                <span>{staff.experience}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  評価:
                                </span>
                                <span className="flex items-center">
                                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                                  {staff.rating} ({staff.reviews}件)
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  対応エリア:
                                </span>
                                <span>{staff.location}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  対応時間:
                                </span>
                                <span>{staff.availability}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-3 flex items-center">
                              <Award className="h-5 w-5 mr-2 text-primary" />
                              資格・認定
                            </h3>
                            <div className="space-y-2">
                              {staff.certifications.map((cert, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center space-x-2"
                                >
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                  <span className="text-sm">{cert}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold mb-3">自己紹介</h3>
                          <p className="text-muted-foreground">{staff.bio}</p>
                        </div>

                        <div>
                          <h3 className="font-semibold mb-3">専門分野</h3>
                          <div className="flex flex-wrap gap-2">
                            {staff.specialties.map((specialty, idx) => (
                              <Badge key={idx} variant="outline">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold mb-3">実績・受賞歴</h3>
                          <div className="space-y-2">
                            {staff.achievements.map((achievement, idx) => (
                              <div
                                key={idx}
                                className="flex items-center space-x-2"
                              >
                                <Star className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm">{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="reviews" className="space-y-4">
                        <div className="text-center mb-6">
                          <div className="text-3xl font-bold text-primary mb-2">
                            {staff.rating}
                          </div>
                          <div className="flex justify-center items-center space-x-1 mb-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-5 w-5 ${
                                  star <= Math.floor(staff.rating)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {staff.reviews}件のレビュー
                          </div>
                        </div>

                        <div className="space-y-4">
                          {staff.recentReviews.map((review, idx) => (
                            <Card key={idx}>
                              <CardContent className="pt-4">
                                <div className="flex justify-between items-start mb-2">
                                  <div className="font-medium">
                                    {review.customer}
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        className={`h-3 w-3 ${
                                          star <= review.rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-gray-300"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {review.comment}
                                </p>
                                <div className="text-xs text-muted-foreground">
                                  {review.date}
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="schedule" className="space-y-4">
                        <div className="text-center mb-6">
                          <h3 className="text-lg font-semibold mb-2">
                            今週の空き状況
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            アプリで詳細スケジュールを確認できます
                          </p>
                        </div>

                        <div className="grid grid-cols-7 gap-2 text-center text-sm">
                          {["月", "火", "水", "木", "金", "土", "日"].map(
                            (day, idx) => (
                              <div key={idx} className="font-medium p-2">
                                {day}
                              </div>
                            ),
                          )}
                          {Array.from({ length: 7 }, (_, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="bg-green-100 text-green-800 text-xs p-1 rounded">
                                9:00-12:00
                              </div>
                              <div
                                className={`text-xs p-1 rounded ${
                                  Math.random() > 0.5
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100 text-gray-500"
                                }`}
                              >
                                13:00-17:00
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="text-center">
                          <Button className="mt-4" variant="outline">
                            <span className="mr-2">📱</span>
                            アプリで詳細を見る
                          </Button>
                        </div>
                      </TabsContent>

                      <TabsContent value="cats" className="space-y-4">
                        <h3 className="text-lg font-semibold mb-4">
                          {staff.name}さんの愛猫紹介
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {staff.personalCats.map((cat, idx) => (
                            <Card key={idx}>
                              <CardContent className="pt-4">
                                <div className="text-center mb-3">
                                  <div className="text-4xl mb-2">🐱</div>
                                  <h4 className="font-semibold">{cat.name}</h4>
                                </div>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                      年齢:
                                    </span>
                                    <span>{cat.age}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                      品種:
                                    </span>
                                    <span>{cat.breed}</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>

                <Button className="w-full" variant="outline">
                  <span className="mr-2">📱</span>
                  アプリで詳細を見る
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            アプリをダウンロードして詳細を見る
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            スタッフの詳細なご紹介や、愛猫に最適なスタッフのご提案をアプリでご確認いただけます。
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
