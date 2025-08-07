import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  BookOpen,
  Heart,
  Search,
  Star,
  Stethoscope,
  Home,
  Utensils,
  Baby,
  Scissors,
  Activity,
  Clock,
  Filter,
  Bookmark,
  Share2,
} from "lucide-react";

export default function Encyclopedia() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [bookmarkedArticles, setBookmarkedArticles] = useState<number[]>([]);

  const categories = [
    {
      id: "all",
      icon: BookOpen,
      title: "すべて",
      description: "全ての記事",
      count: 145,
      color: "bg-gray-50 text-gray-600",
    },
    {
      id: "health",
      icon: Stethoscope,
      title: "健康管理",
      description: "病気の予防から症状まで",
      count: 50,
      color: "bg-red-50 text-red-600",
    },
    {
      id: "nutrition",
      icon: Utensils,
      title: "食事・栄養",
      description: "適切な食事と栄養バランス",
      count: 30,
      color: "bg-green-50 text-green-600",
    },
    {
      id: "behavior",
      icon: Home,
      title: "しつけ・行動",
      description: "猫の行動と適切なしつけ方法",
      count: 40,
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: "lifecycle",
      icon: Baby,
      title: "成長・ライフステージ",
      description: "子猫からシニアまで",
      count: 25,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const articles = [
    {
      id: 1,
      title: "猫の健康チェックリスト：毎日確認すべき10のポイント",
      category: "health",
      excerpt:
        "愛猫の健康状態を日々チェックすることで、病気の早期発見につながります。簡単にできる健康チェックのポイントをご紹介します。",
      readTime: "5分",
      difficulty: "初級",
      rating: 4.8,
      views: 1250,
      publishDate: "2024年1月15日",
      author: "獣医師 山田太郎",
      tags: ["健康管理", "日常ケア", "病気予防"],
      content: {
        introduction:
          "猫は痛みや不調を隠すのが得意な動物です。そのため、飼い主が日々の健康チェックを行うことが非常に重要です。",
        sections: [
          {
            title: "1. 食欲と水分摂取",
            content:
              "普段と比べて食事量や水分摂取量に変化がないかチェックしましょう。急激な変化は体調不良のサインかもしれません。",
          },
          {
            title: "2. 排泄の確認",
            content:
              "尿の色、匂い、量、便の硬さや色を毎日確認しましょう。異常があれば獣医師に相談が必要です。",
          },
          {
            title: "3. 目と鼻のチェック",
            content:
              "目やにや涙が多い、鼻水が出ているなどの症状がないか確認します。透明でない分泌物は要注意です。",
          },
        ],
      },
    },
    {
      id: 2,
      title: "子猫の離乳食：段階別feeding guide",
      category: "nutrition",
      excerpt:
        "生後4-8週間の子猫の離乳食について、段階別の進め方と注意点を詳しく解説します。",
      readTime: "8分",
      difficulty: "中級",
      rating: 4.9,
      views: 890,
      publishDate: "2024年1月10日",
      author: "ペット栄養士 佐藤花子",
      tags: ["子猫", "離乳食", "栄養管理"],
      content: {
        introduction:
          "子猫の健やかな成長のために、適切な離乳食の進め方を理解することが重要です。",
        sections: [
          {
            title: "4-5週齢：離乳食の開始",
            content:
              "子猫用のウェットフードをお湯でふやかし、ペースト状にして与えます。最初は少量から始めましょう。",
          },
          {
            title: "6-7週齢：食べ物の形を覚える",
            content:
              "徐々に水分を減らし、少し固形に近い状態にしていきます。食器から自分で食べることを覚えさせます。",
          },
        ],
      },
    },
    {
      id: 3,
      title: "猫のトイレトレーニング完全ガイド",
      category: "behavior",
      excerpt:
        "子猫から成猫まで、正しいトイレの使���方を教える方法と、問題行動の解決策をご紹介します。",
      readTime: "10分",
      difficulty: "中級",
      rating: 4.7,
      views: 1100,
      publishDate: "2024年1月8日",
      author: "動物行動学専門家 鈴木一郎",
      tags: ["しつけ", "トイレ", "問題行動"],
      content: {
        introduction:
          "正しいトイレトレーニングは、猫と飼い主の快適な共生のために欠かせません。",
        sections: [
          {
            title: "トイレの設置場所",
            content:
              "静かで人通りの少ない場所に設置します。食事場所からは離れた場所を選びましょう。",
          },
          {
            title: "トイレの数と種類",
            content:
              "猫の数+1個のトイレを用意するのが理想的です。猫砂の種類も猫の好みに合わせて選びます。",
          },
        ],
      },
    },
    {
      id: 4,
      title: "シニア猫の健康管理：7歳からのケアポイント",
      category: "lifecycle",
      excerpt:
        "7歳以上のシニア猫に必要な特別なケアと、加齢による変化への対応方法を解説します。",
      readTime: "12���",
      difficulty: "上級",
      rating: 4.9,
      views: 750,
      publishDate: "2024年1月5日",
      author: "シニアペット専門獣医師 田中美智子",
      tags: ["シニア猫", "健康管理", "介護"],
      content: {
        introduction:
          "シニア期に入った猫には、若い頃とは異なる特別なケアが必要になります。",
        sections: [
          {
            title: "定���健康診断の重要性",
            content:
              "シニア猫は年2回の健康診断を推奨します。血液検査や尿検査で早期発見を心がけましょう。",
          },
          {
            title: "食事の調整",
            content:
              "消化しやすく、関節や腎臓の健康をサポートする栄養成分を含むシニア用フードに切り替えます。",
          },
        ],
      },
    },
    {
      id: 5,
      title: "猫の毛玉ケア：ブラッシングテクニックとコツ",
      category: "health",
      excerpt:
        "長毛種から短毛種まで、効果的なブラッシング方法と毛玉予防のテクニックをお教えします。",
      readTime: "6分",
      difficulty: "初級",
      rating: 4.6,
      views: 920,
      publishDate: "2024年1月3日",
      author: "プロフェッショナルグルーマー 高橋恵子",
      tags: ["グルーミング", "毛玉", "ブラッシング"],
      content: {
        introduction:
          "適切なブラッシングは、猫の健康と美しい被毛を保つために重要なケアです。",
        sections: [
          {
            title: "ブラシの選び方",
            content:
              "猫の毛質と長さに応じて適切なブラシを選びます。スリッカーブラシ、ピンブラシ、コームなどを使い分けます。",
          },
          {
            title: "ブラッシングの手順",
            content:
              "毛の流れに沿って優しくブラッシングします。毛玉ができやすい部分は特に注意深くケアしましょう。",
          },
        ],
      },
    },
  ];

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase()),
        );
      const matchesCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const toggleBookmark = (articleId: number) => {
    setBookmarkedArticles((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId],
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "初級":
        return "bg-green-100 text-green-800";
      case "中級":
        return "bg-yellow-100 text-yellow-800";
      case "上級":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">📚</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            猫百科
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫との生活に役立つ情報を、専門家監修のもとお届けします
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="猫に関する情報を検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 text-base"
            />
          </div>

          {/* Categories */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="h-auto p-3 flex flex-col items-center space-y-2"
              >
                <category.icon className="h-5 w-5" />
                <div className="text-center">
                  <div className="font-medium text-sm">{category.title}</div>
                  <div className="text-xs opacity-70">{category.count}記事</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Search Results Info */}
        <div className="mb-8 text-center">
          <p className="text-muted-foreground">
            {filteredArticles.length}件の記事が見つかりました
            {searchTerm && (
              <span className="ml-2">
                「<strong>{searchTerm}</strong>」の検索結果
              </span>
            )}
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group h-full flex flex-col"
            >
              <CardHeader className="flex-1">
                <div className="flex justify-between items-start mb-3">
                  <Badge
                    variant="secondary"
                    className={getDifficultyColor(article.difficulty)}
                  >
                    {article.difficulty}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleBookmark(article.id)}
                    className="p-1 h-auto"
                  >
                    <Bookmark
                      className={`h-4 w-4 ${
                        bookmarkedArticles.includes(article.id)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </Button>
                </div>

                <CardTitle className="text-lg leading-tight mb-3 line-clamp-2">
                  {article.title}
                </CardTitle>

                <CardDescription className="text-sm leading-relaxed mb-4 flex-1">
                  {article.excerpt}
                </CardDescription>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{article.rating}</span>
                      </div>
                    </div>
                    <div>{article.views}回閲覧</div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {article.tags.slice(0, 3).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground">
                    {article.publishDate} · {article.author}
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full" variant="outline">
                        記事を読む
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1 pr-4">
                            <DialogTitle className="text-2xl leading-tight mb-3">
                              {article.title}
                            </DialogTitle>
                            <DialogDescription className="text-base">
                              {article.excerpt}
                            </DialogDescription>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleBookmark(article.id)}
                            >
                              <Bookmark
                                className={`h-4 w-4 ${
                                  bookmarkedArticles.includes(article.id)
                                    ? "fill-primary text-primary"
                                    : "text-muted-foreground"
                                }`}
                              />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 items-center text-sm text-muted-foreground mb-6">
                          <Badge
                            className={getDifficultyColor(article.difficulty)}
                          >
                            {article.difficulty}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{article.readTime}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{article.rating}</span>
                          </div>
                          <div>{article.views}回閲覧</div>
                        </div>
                      </DialogHeader>

                      <div className="space-y-6">
                        <div className="prose max-w-none">
                          <p className="text-muted-foreground leading-relaxed">
                            {article.content.introduction}
                          </p>
                        </div>

                        {article.content.sections.map((section, idx) => (
                          <div key={idx} className="space-y-3">
                            <h3 className="text-lg font-semibold">
                              {section.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                              {section.content}
                            </p>
                          </div>
                        ))}

                        <div className="border-t pt-6">
                          <div className="flex flex-wrap gap-2 mb-4">
                            {article.tags.map((tag, idx) => (
                              <Badge key={idx} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="text-sm text-muted-foreground">
                            <div className="mb-1">著者: {article.author}</div>
                            <div>公開日: {article.publishDate}</div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t">
                          <div className="text-sm text-muted-foreground">
                            この記事は役に立ちましたか？
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              👍 はい ({Math.floor(article.views * 0.85)})
                            </Button>
                            <Button variant="outline" size="sm">
                              👎 いいえ ({Math.floor(article.views * 0.15)})
                            </Button>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Expert Team */}
        <div className="bg-cat-light/50 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              専門家チーム
            </h2>
            <p className="text-muted-foreground">
              当百科の記事は以下の専門家によって監修されています
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                👨‍⚕️
              </div>
              <h3 className="font-semibold mb-1">獣医師チーム</h3>
              <p className="text-sm text-muted-foreground">
                臨床経験豊富な獣医師が健康情報を監修
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                👩‍🔬
              </div>
              <h3 className="font-semibold mb-1">動物栄養士</h3>
              <p className="text-sm text-muted-foreground">
                最適な栄養管理の情報を提供
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                👨‍🎓
              </div>
              <h3 className="font-semibold mb-1">行動学専門家</h3>
              <p className="text-sm text-muted-foreground">
                猫の行動としつけの専門知識を提供
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            最新記事をお届け
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            新しい記事の公開情報や、猫の健康に関する最新情報をメールでお送りします
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              type="email"
              placeholder="メールアドレスを入力"
              className="flex-1"
            />
            <Button className="bg-primary hover:bg-primary/90">購読する</Button>
          </div>
          <div className="text-xs text-muted-foreground mt-4">
            いつでも配信停止できます
          </div>
        </div>
      </div>
    </div>
  );
}
