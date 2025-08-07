import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import {
  Heart,
  Upload,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Share2,
  ThumbsUp,
  MessageCircle,
  Eye,
  Calendar,
  User,
  Filter,
  Search,
  Video,
  Camera,
  Star,
  Clock,
} from "lucide-react";

export default function Videos() {
  const [videos, setVideos] = useState([
    {
      id: 1,
      title: "みーちゃんの朝のルーティン",
      description:
        "我が家のみーちゃんの可愛い朝の様子です。毎朝お気に入りの窓辺で日向ぼっこをしています。",
      thumbnail: "🎬",
      category: "daily",
      duration: "2:34",
      views: 1250,
      likes: 89,
      comments: 23,
      uploadDate: "2024年1月15日",
      uploader: {
        name: "猫ママ太郎",
        avatar: "👩",
      },
      tags: ["朝ルーティン", "日向ぼっこ", "可愛い"],
      videoUrl: "sample-video-1.mp4",
    },
    {
      id: 2,
      title: "子猫の初めてのおもちゃ遊び",
      description:
        "生後3ヶ月の子猫ちゃんが初めてのおもちゃで遊んでいる様子です。とても活発で見ていて癒されます！",
      thumbnail: "🎥",
      category: "kitten",
      duration: "4:12",
      views: 2180,
      likes: 156,
      comments: 34,
      uploadDate: "2024年1月12日",
      uploader: {
        name: "ねこ好きさん",
        avatar: "😊",
      },
      tags: ["子猫", "おもちゃ", "遊び"],
      videoUrl: "sample-video-2.mp4",
    },
    {
      id: 3,
      title: "猫の正しいブラッシング方法",
      description:
        "プロのグルーマーが教える、猫ちゃんの正しいブラッシング方法を詳しく解説します。",
      thumbnail: "📹",
      category: "care",
      duration: "6:45",
      views: 3450,
      likes: 234,
      comments: 67,
      uploadDate: "2024年1月10日",
      uploader: {
        name: "プログルーマー田中",
        avatar: "👨‍💼",
      },
      tags: ["ブラッシング", "ケア", "プロ技"],
      videoUrl: "sample-video-3.mp4",
    },
    {
      id: 4,
      title: "多頭飼いの猫たちの仲良しタイム",
      description:
        "5匹の猫ちゃんたちが一緒にお昼寝している癒しの動画です。みんなで寄り添う姿がとても微笑ましいです。",
      thumbnail: "🎞️",
      category: "family",
      duration: "3:28",
      views: 1876,
      likes: 178,
      comments: 45,
      uploadDate: "2024年1月8日",
      uploader: {
        name: "多頭飼い愛好家",
        avatar: "🏠",
      },
      tags: ["多頭飼い", "お昼寝", "癒し"],
      videoUrl: "sample-video-4.mp4",
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [currentVideo, setCurrentVideo] = useState<number | null>(null);
  const [likedVideos, setLikedVideos] = useState<number[]>([]);
  const [uploadData, setUploadData] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
  });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: "all", name: "すべて", icon: "🎬", count: videos.length },
    { id: "daily", name: "日常", icon: "🏠", count: 1 },
    { id: "kitten", name: "子猫", icon: "🐱", count: 1 },
    { id: "care", name: "ケア・しつけ", icon: "✨", count: 1 },
    { id: "family", name: "多頭飼い", icon: "👨‍👩‍👧‍👦", count: 1 },
    { id: "funny", name: "面白い", icon: "😸", count: 0 },
    { id: "tutorial", name: "チュートリアル", icon: "📚", count: 0 },
  ];

  const filteredVideos = videos.filter((video) => {
    const matchesSearch =
      video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesCategory =
      selectedCategory === "all" || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedVideos = [...filteredVideos].sort((a, b) => {
    switch (sortBy) {
      case "latest":
        return (
          new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
        );
      case "popular":
        return b.views - a.views;
      case "likes":
        return b.likes - a.likes;
      default:
        return 0;
    }
  });

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Simulate file upload
      setIsUploading(true);
      setUploadProgress(0);

      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            toast({
              title: "アップロード完了！",
              description: "動画が正常にアップロードされました。",
            });
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleUploadSubmit = () => {
    if (!uploadData.title || !uploadData.description || !uploadData.category) {
      toast({
        title: "入力エラー",
        description: "すべての���須項目を入力してください。",
        variant: "destructive",
      });
      return;
    }

    const newVideo = {
      id: videos.length + 1,
      title: uploadData.title,
      description: uploadData.description,
      thumbnail: "🎬",
      category: uploadData.category,
      duration: "0:00",
      views: 0,
      likes: 0,
      comments: 0,
      uploadDate: new Date().toLocaleDateString("ja-JP"),
      uploader: {
        name: "あなた",
        avatar: "😊",
      },
      tags: uploadData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag),
      videoUrl: "new-video.mp4",
    };

    setVideos((prev) => [newVideo, ...prev]);
    setUploadData({ title: "", description: "", category: "", tags: "" });
    toast({
      title: "動画を投稿しました！",
      description: "動画が正常に投稿されました。",
    });
  };

  const toggleLike = (videoId: number) => {
    setLikedVideos((prev) =>
      prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [...prev, videoId],
    );

    setVideos((prev) =>
      prev.map((video) =>
        video.id === videoId
          ? {
              ...video,
              likes: likedVideos.includes(videoId)
                ? video.likes - 1
                : video.likes + 1,
            }
          : video,
      ),
    );
  };

  const VideoPlayer = ({ video }: { video: (typeof videos)[0] }) => (
    <div className="relative bg-black rounded-lg overflow-hidden">
      <div className="aspect-video flex items-center justify-center">
        <div className="text-6xl">{video.thumbnail}</div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-4">
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Play className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
            <span className="text-sm">{video.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">🎬</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            猫動画ギャラリー
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫の可愛い瞬間や、役立つケア方法など、猫に関する動画を投稿・視聴できます
          </p>
        </div>

        {/* Upload and Controls */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="動画を検索..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">最新順</SelectItem>
                  <SelectItem value="popular">人気順</SelectItem>
                  <SelectItem value="likes">いいね順</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90">
                  <Upload className="mr-2 h-4 w-4" />
                  動画をア���プロード
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>動画をアップロード</DialogTitle>
                  <DialogDescription>
                    猫に関する動画をアップロードして、コミュニティとシェアしましょう
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="border-2 border-dashed border-primary/50 rounded-lg p-8 text-center">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <Video className="h-12 w-12 text-primary mx-auto mb-4" />
                    <Button onClick={handleFileUpload} variant="outline">
                      <Upload className="mr-2 h-4 w-4" />
                      ファイルを選択
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">
                      MP4, MOV, AVI形式に対応 (最大100MB)
                    </p>

                    {isUploading && (
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          アップロード中... {uploadProgress}%
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>タイトル *</Label>
                      <Input
                        value={uploadData.title}
                        onChange={(e) =>
                          setUploadData((prev) => ({
                            ...prev,
                            title: e.target.value,
                          }))
                        }
                        placeholder="動画のタイトルを入力"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>カテゴリ *</Label>
                      <Select
                        value={uploadData.category}
                        onValueChange={(value) =>
                          setUploadData((prev) => ({
                            ...prev,
                            category: value,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="カテゴリを選択" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.slice(1).map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.icon} {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>説明 *</Label>
                    <Textarea
                      value={uploadData.description}
                      onChange={(e) =>
                        setUploadData((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      placeholder="動画の説明を入力し���ください"
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>タグ (カンマ区切り)</Label>
                    <Input
                      value={uploadData.tags}
                      onChange={(e) =>
                        setUploadData((prev) => ({
                          ...prev,
                          tags: e.target.value,
                        }))
                      }
                      placeholder="可愛い, 面白い, ケア"
                    />
                  </div>

                  <div className="flex justify-end space-x-4">
                    <DialogTrigger asChild>
                      <Button variant="outline">キャンセル</Button>
                    </DialogTrigger>
                    <Button onClick={handleUploadSubmit} disabled={isUploading}>
                      投稿する
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="text-sm"
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
                <Badge variant="secondary" className="ml-2">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="max-w-6xl mx-auto">
          {currentVideo ? (
            /* Video Player View */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-2">
                <VideoPlayer
                  video={videos.find((v) => v.id === currentVideo)!}
                />

                <div className="mt-4">
                  <h2 className="text-2xl font-bold mb-2">
                    {videos.find((v) => v.id === currentVideo)?.title}
                  </h2>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-sm">
                          {
                            videos.find((v) => v.id === currentVideo)?.uploader
                              .avatar
                          }
                        </div>
                        <div>
                          <div className="font-medium text-sm">
                            {
                              videos.find((v) => v.id === currentVideo)
                                ?.uploader.name
                            }
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {
                              videos.find((v) => v.id === currentVideo)
                                ?.uploadDate
                            }
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleLike(currentVideo)}
                        className={
                          likedVideos.includes(currentVideo)
                            ? "text-red-500"
                            : ""
                        }
                      >
                        <ThumbsUp
                          className={`h-4 w-4 mr-1 ${likedVideos.includes(currentVideo) ? "fill-current" : ""}`}
                        />
                        {videos.find((v) => v.id === currentVideo)?.likes}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-1" />
                        シェア
                      </Button>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    {videos.find((v) => v.id === currentVideo)?.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {videos
                      .find((v) => v.id === currentVideo)
                      ?.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary">
                          #{tag}
                        </Badge>
                      ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg">関連動画</h3>
                {videos
                  .filter((v) => v.id !== currentVideo)
                  .slice(0, 4)
                  .map((video) => (
                    <Card
                      key={video.id}
                      className="cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => setCurrentVideo(video.id)}
                    >
                      <CardContent className="p-3">
                        <div className="flex space-x-3">
                          <div className="w-24 h-16 bg-gray-100 rounded flex items-center justify-center text-2xl">
                            {video.thumbnail}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm line-clamp-2 mb-1">
                              {video.title}
                            </h4>
                            <div className="text-xs text-muted-foreground">
                              {video.uploader.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {video.views}回視聴 • {video.uploadDate}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                <Button
                  variant="outline"
                  onClick={() => setCurrentVideo(null)}
                  className="w-full"
                >
                  ギャラリーに戻る
                </Button>
              </div>
            </div>
          ) : (
            /* Video Grid View */
            <>
              <div className="mb-6">
                <p className="text-muted-foreground">
                  {sortedVideos.length}本の動画
                  {searchTerm && (
                    <span className="ml-2">
                      「<strong>{searchTerm}</strong>」の検索結果
                    </span>
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedVideos.map((video) => (
                  <Card
                    key={video.id}
                    className="border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group cursor-pointer"
                  >
                    <CardContent className="p-0">
                      <div
                        className="relative"
                        onClick={() => setCurrentVideo(video.id)}
                      >
                        <div className="aspect-video bg-gray-100 rounded-t-lg flex items-center justify-center text-4xl group-hover:bg-gray-200 transition-colors">
                          {video.thumbnail}
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                          {video.duration}
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-t-lg flex items-center justify-center">
                          <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-80 transition-opacity" />
                        </div>
                      </div>

                      <div className="p-4">
                        <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                          {video.title}
                        </h3>

                        <div className="flex items-center space-x-2 mb-3">
                          <div className="w-6 h-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-xs">
                            {video.uploader.avatar}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {video.uploader.name}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                          <div className="flex items-center space-x-1">
                            <Eye className="h-3 w-3" />
                            <span>{video.views}</span>
                          </div>
                          <span>{video.uploadDate}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLike(video.id);
                              }}
                              className={`h-6 px-2 ${likedVideos.includes(video.id) ? "text-red-500" : ""}`}
                            >
                              <ThumbsUp
                                className={`h-3 w-3 mr-1 ${likedVideos.includes(video.id) ? "fill-current" : ""}`}
                              />
                              <span className="text-xs">{video.likes}</span>
                            </Button>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                              <MessageCircle className="h-3 w-3" />
                              <span>{video.comments}</span>
                            </div>
                          </div>

                          <Badge variant="secondary" className="text-xs">
                            {
                              categories.find((c) => c.id === video.category)
                                ?.icon
                            }{" "}
                            {
                              categories.find((c) => c.id === video.category)
                                ?.name
                            }
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {sortedVideos.length === 0 && (
                <div className="text-center py-12">
                  <Video className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    動画が見つかりませんでした
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    検索条件を変更するか、新しい動画をアップロードしてみてください
                  </p>
                  <Button variant="outline" onClick={() => setSearchTerm("")}>
                    検索をリセット
                  </Button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Community Guidelines */}
        <div className="mt-16 bg-cat-light/50 rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              動画投稿ガイドライン
            </h2>
            <p className="text-muted-foreground">
              皆様に楽しんでいただくため、以下のガイドラインをお守りください
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                🐱
              </div>
              <h3 className="font-semibold mb-2">猫関連コンテンツ</h3>
              <p className="text-sm text-muted-foreground">
                猫に関する動画のみ投稿してください
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                💝
              </div>
              <h3 className="font-semibold mb-2">愛情あるコンテンツ</h3>
              <p className="text-sm text-muted-foreground">
                猫を大切に扱った内容であることを確認してください
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                ✨
              </div>
              <h3 className="font-semibold mb-2">高品質</h3>
              <p className="text-sm text-muted-foreground">
                クリアで見やすい動画の投稿をお願いします
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
