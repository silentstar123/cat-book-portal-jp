import { useState, useMemo, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  MessageSquare,
  Heart,
  Users,
  Calendar,
  Search,
  Plus,
  ThumbsUp,
  MessageCircle,
  Eye,
  Pin,
  Star,
  Clock,
  Filter,
  Camera,
  Send,
  Loader2,
  Tag,
  Image as ImageIcon,
  X,
  Share2,
  Bookmark,
  Flag,
  MoreHorizontal,
  User,
  MapPin,
  Award,
  TrendingUp,
  Video,
  Play,
} from "lucide-react";
import { api, CatcalPost, storage } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { toast } from "@/components/ui/use-toast";

export default function Forum() {
  const { isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("user");
  const [sortBy, setSortBy] = useState("latest");
  const [posts, setPosts] = useState<CatcalPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("user");
  const [newPostTags, setNewPostTags] = useState<string[]>([]);
  const [newPostTagInput, setNewPostTagInput] = useState("");
  const [newPostImages, setNewPostImages] = useState<File[]>([]);
  const [newPostVideo, setNewPostVideo] = useState<File | null>(null);
  const [videoUploadProgress, setVideoUploadProgress] = useState(0);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [currentTab, setCurrentTab] = useState(0);
  const [selectedPost, setSelectedPost] = useState<CatcalPost | null>(null);
  const [showPostDetail, setShowPostDetail] = useState(false);
  
  // 评论相关状态
  const [comments, setComments] = useState<any[]>([]);
  const [commentContent, setCommentContent] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);
  const [commentPage, setCommentPage] = useState(1);
  const [hasMoreComments, setHasMoreComments] = useState(true);

  const categories = [
    {
      id: "latest",
      name: "最新",
      icon: "💬",
      description: "最新の投稿",
      channelId: "user",
      color: "bg-gray-100",
    },
    {
      id: "video",
      name: "動画",
      icon: "🎬",
      description: "動画関連の投稿",
      channelId: "video",
      color: "bg-red-100",
    },
    {
      id: "farm",
      name: "農場",
      icon: "🌾",
      description: "農場関連の投稿",
      channelId: "farm",
      color: "bg-green-100",
    },
  ];

  // 加载帖子列表
  const loadPosts = async (page = 1, append = false) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const currentCategory = categories[currentTab];
      const isLocal = currentTab === 1; // 地元标签页
      
      // 根据当前标签页确定channelId和myCity参数
      let channelId = currentCategory.channelId;
      let myCity = false;
      
      if (currentTab === 0) {
        // 最新 - 获取所有用户帖子，按时间排序
        channelId = "user";
        myCity = false;
      } else if (currentTab === 1) {
        // 動画 - 获取视频帖子
        channelId = "video";
        myCity = false;
      } else if (currentTab === 2) {
        // 農場 - 获取农场帖子
        channelId = "farm";
        myCity = false;
      }
      
      const response = await api.getPosts({
        category: channelId,
        search: searchTerm,
        page: page,
        pageSize: 20,
        myCity: myCity
      });

      if (response.success) {
        const newPosts = response.data.rows || [];
        
        if (append) {
          setPosts(prev => {
            const updated = [...prev, ...newPosts];
            return updated;
          });
        } else {
          setPosts(newPosts);
        }
        setHasMore(newPosts.length === 20);
        setCurrentPage(page);
      } else {
        toast({
          title: "エラー",
          description: response.message || "投稿の読み込みに失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "エラー",
        description: "投稿の読み込みに失敗しました",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // 添加标签
  const addTag = () => {
    const tag = newPostTagInput.trim();
    if (tag && !newPostTags.includes(tag) && newPostTags.length < 5) {
      setNewPostTags([...newPostTags, tag]);
      setNewPostTagInput("");
    }
  };

  // 删除标签
  const removeTag = (tagToRemove: string) => {
    setNewPostTags(newPostTags.filter(tag => tag !== tagToRemove));
  };

  // 处理图片上传
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (newPostImages.length + files.length <= 6) {
      setNewPostImages([...newPostImages, ...files]);
    } else {
      toast({
        title: "画像エラー",
        description: "画像は最大6枚までアップロードできます",
        variant: "destructive",
      });
    }
  };

  // 删除图片
  const removeImage = (index: number) => {
    setNewPostImages(newPostImages.filter((_, i) => i !== index));
  };

  // 处理视频上传
  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // 检查文件类型
      if (!file.type.startsWith('video/')) {
        toast({
          title: "ファイル形式エラー",
          description: "動画ファイルを選択してください",
          variant: "destructive",
        });
        return;
      }
      
      // 检查文件大小（最大100MB）
      if (file.size > 100 * 1024 * 1024) {
        toast({
          title: "ファイルサイズエラー",
          description: "動画ファイルは100MB以下にしてください",
          variant: "destructive",
        });
        return;
      }
      
      setNewPostVideo(file);
    }
  };

  // 删除视频
  const removeVideo = () => {
    setNewPostVideo(null);
  };

  // 创建新帖子
  const createPost = async () => {
    if (!isAuthenticated) {
      toast({
        title: "ログインが必要です",
        description: "投稿するにはログインしてください",
        variant: "destructive",
      });
      return;
    }

    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast({
        title: "入力エラー",
        description: "タイトルと内容を入力してください",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await api.createPost({
        title: newPostTitle,
        content: newPostContent,
        category: newPostCategory,
      });

      if (response.success) {
        toast({
          title: "投稿完了",
          description: "投稿が正常に作成されました",
        });
        setShowCreateDialog(false);
        setNewPostTitle("");
        setNewPostContent("");
        setNewPostCategory("user");
        setNewPostTags([]);
        setNewPostImages([]);
        setNewPostVideo(null);
        setVideoUploadProgress(0);
        loadPosts(1, false);
      } else {
        toast({
          title: "投稿エラー",
          description: response.message || "投稿の作成に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "投稿エラー",
        description: "投稿の作成に失敗しました",
        variant: "destructive",
      });
    }
  };

  // 点赞帖子
  const toggleLike = async (postId: number) => {
    if (!isAuthenticated) {
      toast({
        title: "ログインが必要です",
        description: "いいねするにはログインしてください",
        variant: "destructive",
      });
      return;
    }

    try {
      const post = posts.find(p => p.postId === postId);
      if (!post) return;

      const response = post.isLiked 
        ? await api.unlikePost(postId)
        : await api.likePost(postId);

      if (response.success) {
        setPosts(prev => prev.map(p => 
          p.postId === postId 
            ? { 
                ...p, 
                isLiked: !p.isLiked,
                likeCount: p.isLiked ? p.likeCount - 1 : p.likeCount + 1
              }
            : p
        ));
      }
    } catch (error) {
      console.error('Failed to toggle like:', error);
      toast({
        title: "エラー",
        description: "いいねの操作に失敗しました",
        variant: "destructive",
      });
    }
  };

  // 收藏帖子
  const toggleFavorite = async (postId: number) => {
    if (!isAuthenticated) {
      toast({
        title: "ログインが必要です",
        description: "ブックマークするにはログインしてください",
        variant: "destructive",
      });
      return;
    }

    try {
      const post = posts.find(p => p.postId === postId);
      if (!post) return;

      const response = post.isFavorited 
        ? await api.unfavoritePost(postId)
        : await api.favoritePost(postId);

      if (response.success) {
        setPosts(prev => prev.map(p => 
          p.postId === postId 
            ? { 
                ...p, 
                isFavorited: !p.isFavorited,
                favoritedCount: p.isFavorited ? p.favoritedCount - 1 : p.favoritedCount + 1
              }
            : p
        ));
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      toast({
        title: "エラー",
        description: "ブックマークの操作に失敗しました",
        variant: "destructive",
      });
    }
  };

  // 搜索帖子
  const handleSearch = () => {
    loadPosts(1, false);
  };

  // 切换分类
  const handleCategoryChange = (tabIndex: number) => {
    setCurrentTab(tabIndex);
    // 清空当前帖子列表
    setPosts([]);
    setCurrentPage(1);
    setHasMore(true);
    // useEffect会自动处理重新加载
  };

  // 加载更多
  const loadMore = () => {
    if (hasMore && !loading) {
      loadPosts(currentPage + 1, true);
    }
  };

  // 点击帖子
  const handlePostClick = (post: CatcalPost) => {
    setSelectedPost(post);
    setShowPostDetail(true);
    // 加载评论
    loadComments(post.postId, 1, false);
  };

  // 加载评论
  const loadComments = async (postId: number, page = 1, append = false) => {
    if (commentLoading) return;
    
    setCommentLoading(true);
    try {
      const response = await api.getReplies(postId, page, 10);
      
      if (response.success) {
        const newComments = response.data.rows || [];
        
        if (append) {
          setComments(prev => [...prev, ...newComments]);
        } else {
          setComments(newComments);
        }
        
        setHasMoreComments(newComments.length === 10);
        setCommentPage(page);
      }
    } catch (error) {
      console.error('Failed to load comments:', error);
      toast({
        title: "エラー",
        description: "コメントの読み込みに失敗しました",
        variant: "destructive",
      });
    } finally {
      setCommentLoading(false);
    }
  };

  // 创建评论
  const createComment = async () => {
    if (!commentContent.trim() || !selectedPost) return;
    
    if (!isAuthenticated) {
      toast({
        title: "ログインが必要です",
        description: "コメントを投稿するにはログインしてください",
        variant: "destructive",
      });
      return;
    }
    
    setCommentLoading(true);
    try {
      const response = await api.createReply(selectedPost.postId, commentContent);
      
      if (response.success) {
        setCommentContent("");
        // 重新加载评论
        loadComments(selectedPost.postId, 1, false);
        // 更新帖子的评论数
        setSelectedPost(prev => prev ? {
          ...prev,
          commentCount: prev.commentCount + 1
        } : null);
        toast({
          title: "成功",
          description: "コメントを投稿しました",
        });
      }
    } catch (error) {
      console.error('Failed to create comment:', error);
      toast({
        title: "エラー",
        description: "コメントの投稿に失敗しました",
        variant: "destructive",
      });
    } finally {
      setCommentLoading(false);
    }
  };

  // 初始加载
  useEffect(() => {
    loadPosts(1, false);
  }, [currentTab]);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes}分前`;
    if (hours < 24) return `${hours}時間前`;
    if (days < 7) return `${days}日前`;
    
    return date.toLocaleDateString('ja-JP');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">💬</span>
            <MessageSquare className="h-8 w-8 text-primary" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ペット掲示板
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫の飼い主同士で情報交換や相談をしましょう
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="投稿を検索..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
              検索
            </Button>
            {isAuthenticated && (
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    投稿する
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>新しい投稿</DialogTitle>
                    <DialogDescription>
                      愛猫の話題や相談を投稿しましょう。画像やタグを追加して、より魅力的な投稿にしましょう。
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* カテゴリ選択 */}
                    <div className="space-y-2">
                      <Label htmlFor="category">カテゴリ</Label>
                      <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={category.channelId}>
                              <div className="flex items-center space-x-2">
                                <span>{category.icon}</span>
                                <span>{category.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* タイトル */}
                    <div className="space-y-2">
                      <Label htmlFor="title">タイトル *</Label>
                      <Input
                        id="title"
                        placeholder="投稿のタイトルを入力してください..."
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                        maxLength={100}
                      />
                      <div className="text-xs text-muted-foreground text-right">
                        {newPostTitle.length}/100
                      </div>
                    </div>

                    {/* 内容 */}
                    <div className="space-y-2">
                      <Label htmlFor="content">内容 *</Label>
                      <Textarea
                        id="content"
                        placeholder="投稿の内容を入力してください..."
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        rows={8}
                        maxLength={2000}
                      />
                      <div className="text-xs text-muted-foreground text-right">
                        {newPostContent.length}/2000
                      </div>
                    </div>

                    {/* タグ */}
                    <div className="space-y-2">
                      <Label htmlFor="tags">タグ (最大5個)</Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {newPostTags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                            <Tag className="h-3 w-3" />
                            <span>{tag}</span>
                            <button
                              onClick={() => removeTag(tag)}
                              className="ml-1 hover:text-red-500"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      <div className="flex space-x-2">
                        <Input
                          placeholder="タグを入力..."
                          value={newPostTagInput}
                          onChange={(e) => setNewPostTagInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && addTag()}
                          disabled={newPostTags.length >= 5}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={addTag}
                          disabled={newPostTags.length >= 5 || !newPostTagInput.trim()}
                        >
                          追加
                        </Button>
                      </div>
                    </div>

                    {/* 動画アップロード (動画カテゴリのみ) */}
                    {newPostCategory === "video" && (
                      <div className="space-y-2">
                        <Label>動画 (最大100MB)</Label>
                        {newPostVideo ? (
                          <div className="relative bg-muted rounded-lg p-4">
                            <div className="flex items-center space-x-3">
                              <div className="p-2 bg-blue-100 rounded-lg">
                                <Video className="h-6 w-6 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium">{newPostVideo.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {(newPostVideo.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                                {videoUploadProgress > 0 && videoUploadProgress < 100 && (
                                  <div className="mt-2">
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div 
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${videoUploadProgress}%` }}
                                      />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      アップロード中... {videoUploadProgress}%
                                    </p>
                                  </div>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={removeVideo}
                                className="text-red-500 hover:text-red-600"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                            <video
                              src={URL.createObjectURL(newPostVideo)}
                              className="w-full mt-3 rounded-lg"
                              controls
                              preload="metadata"
                            />
                          </div>
                        ) : (
                          <label className="block w-full aspect-video bg-muted rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center cursor-pointer hover:border-muted-foreground/50 transition-colors">
                            <div className="text-center">
                              <Video className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                              <p className="text-sm font-medium text-muted-foreground">動画をアップロード</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                MP4, AVI, MOV, WMV, FLV, WebM 形式
                              </p>
                              <p className="text-xs text-muted-foreground">
                                最大100MB
                              </p>
                            </div>
                            <input
                              type="file"
                              accept="video/*"
                              onChange={handleVideoUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    )}

                    {/* 画像アップロード */}
                    <div className="space-y-2">
                      <Label>画像 (最大6枚)</Label>
                      <div className="grid grid-cols-3 gap-2 mb-2">
                        {newPostImages.map((image, index) => (
                          <div key={index} className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                            <img
                              src={URL.createObjectURL(image)}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              onClick={() => removeImage(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                        {newPostImages.length < 6 && (
                          <label className="aspect-square bg-muted rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center cursor-pointer hover:border-muted-foreground/50 transition-colors">
                            <div className="text-center">
                              <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                              <span className="text-sm text-muted-foreground">画像を追加</span>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    {/* プレビュー */}
                    {(newPostTitle || newPostContent || newPostVideo) && (
                      <div className="space-y-2">
                        <Label>プレビュー</Label>
                        <Card className="p-4">
                          <div className="space-y-3">
                            {newPostTitle && (
                              <h3 className="text-lg font-semibold">{newPostTitle}</h3>
                            )}
                            {newPostContent && (
                              <p className="text-muted-foreground whitespace-pre-wrap">{newPostContent}</p>
                            )}
                            {newPostVideo && (
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <Video className="h-4 w-4 text-blue-500" />
                                  <span className="text-sm font-medium">動画</span>
                                </div>
                                <video
                                  src={URL.createObjectURL(newPostVideo)}
                                  className="w-full rounded-lg"
                                  controls
                                  preload="metadata"
                                />
                              </div>
                            )}
                            {newPostTags.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {newPostTags.map((tag, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </Card>
                      </div>
                    )}

                    <Separator />

                    {/* アクションボタン */}
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-muted-foreground">
                        <span className="font-medium">投稿ガイドライン:</span>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>他のユーザーを尊重してください</li>
                          <li>適切な内容を投稿してください</li>
                          <li>個人情報は共有しないでください</li>
                          {newPostCategory === "video" && (
                            <>
                              <li>動画は適切な内容であることを確認してください</li>
                              <li>著作権に注意してください</li>
                              <li>動画の品質を確認してください</li>
                            </>
                          )}
                        </ul>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                          キャンセル
                        </Button>
                        <Button 
                          onClick={createPost} 
                          disabled={loading || !newPostTitle.trim() || !newPostContent.trim()}
                        >
                          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                          投稿
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* 統計情報 */}
        {isAuthenticated && (
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <MessageSquare className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">総投稿数</p>
                    <p className="text-2xl font-bold">{posts.length}</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Heart className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">いいね数</p>
                    <p className="text-2xl font-bold">
                      {posts.reduce((sum, post) => sum + post.likeCount, 0)}
                    </p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">コメント数</p>
                    <p className="text-2xl font-bold">
                      {posts.reduce((sum, post) => sum + post.commentCount, 0)}
                    </p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">アクティブユーザー</p>
                    <p className="text-2xl font-bold">
                      {new Set(posts.map(post => post.author.nickname)).size}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="mb-8">
          <Tabs value={currentTab.toString()} onValueChange={(value) => handleCategoryChange(parseInt(value))}>
            <TabsList className="grid w-full grid-cols-3">
              {categories.map((category, index) => (
                <TabsTrigger key={category.id} value={index.toString()}>
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          
          {/* 当前标签页描述 */}
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              {currentTab === 0 && "最新の投稿を表示しています"}
              {currentTab === 1 && "動画関連の投稿を表示しています"}
              {currentTab === 2 && "農場関連の投稿を表示しています"}
            </p>
          </div>
        </div>

        {/* 未登录状态显示 */}
        {!isAuthenticated && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">ログインが必要です</h3>
            <p className="text-muted-foreground mb-6">
              投稿を表示するにはログインしてください
            </p>
            <AuthModal>
              <Button>ログイン</Button>
            </AuthModal>
          </div>
        )}



        {/* Posts List */}
        {isAuthenticated && (
          <div className="space-y-6">
            
            {posts
              .filter(post => {
                // 根据当前标签页过滤帖子
                const currentChannelId = categories[currentTab]?.channelId;
                const shouldShow = post.channelId === currentChannelId;
                return shouldShow;
              })
              .map((post) => (
              <Card key={post.postId} className="hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handlePostClick(post)}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={post.author.avatar?.path} />
                        <AvatarFallback className="bg-primary/10">
                          {post.author.nickname?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{post.author.nickname || '匿名ユーザー'}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{formatTime(post.createTime)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="flex items-center space-x-1">
                        <span>{categories.find(c => c.channelId === post.channelId)?.icon}</span>
                        <span>{categories.find(c => c.channelId === post.channelId)?.name || post.channelId}</span>
                      </Badge>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2 overflow-hidden text-ellipsis whitespace-nowrap">{post.title}</h3>
                      <p className="text-muted-foreground whitespace-pre-wrap overflow-hidden text-ellipsis leading-relaxed max-h-20">
                        {post.content}
                      </p>
                    </div>
                    
                    {/* タグ表示 */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <Tag className="h-3 w-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                        {post.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{post.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                    
                                         {/* 動画と画像プレビュー */}
                     {post.attachments && post.attachments.length > 0 && (
                       <div className="space-y-2">
                         {/* 動画プレビュー */}
                         {post.attachments.filter(att => 
                           att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                         ).slice(0, 1).map((video, index) => (
                           <div key={`video-${index}`} className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                             <video
                               src={video.path}
                               className="w-full h-full object-cover"
                               preload="metadata"
                             />
                             <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                               <Play className="h-8 w-8 text-white" />
                             </div>
                           </div>
                         ))}
                         
                         {/* 画像プレビュー */}
                         {post.attachments.filter(att => 
                           !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                         ).length > 0 && (
                           <div className="grid grid-cols-3 gap-2">
                             {post.attachments.filter(att => 
                               !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                             ).slice(0, 3).map((attachment, index) => (
                               <div key={`image-${index}`} className="aspect-square bg-muted rounded-lg overflow-hidden">
                                 <img 
                                   src={attachment.path} 
                                   alt={`Attachment ${index + 1}`}
                                   className="w-full h-full object-cover hover:scale-105 transition-transform"
                                 />
                               </div>
                             ))}
                             {post.attachments.filter(att => 
                               !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                             ).length > 3 && (
                               <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                                 <span className="text-sm text-muted-foreground">
                                   +{post.attachments.filter(att => 
                                     !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                                   ).length - 3}
                                 </span>
                               </div>
                             )}
                           </div>
                         )}
                       </div>
                     )}

                    {/* 統計情報とアクション */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(post.postId);
                          }}
                          className={`${post.isLiked ? "text-red-500" : ""} hover:bg-red-50`}
                        >
                          <Heart className={`mr-2 h-4 w-4 ${post.isLiked ? "fill-current" : ""}`} />
                          <span className="font-medium">{post.likeCount}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="hover:bg-blue-50">
                          <MessageCircle className="mr-2 h-4 w-4" />
                          <span className="font-medium">{post.commentCount}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="hover:bg-green-50">
                          <Share2 className="mr-2 h-4 w-4" />
                          <span className="font-medium">シェア</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(post.postId);
                          }}
                          className={`${post.isFavorited ? "text-yellow-500" : ""} hover:bg-yellow-50`}
                        >
                          <Bookmark className={`mr-2 h-4 w-4 ${post.isFavorited ? "fill-current" : ""}`} />
                          <span className="font-medium">{post.favoritedCount}</span>
                        </Button>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>閲覧</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Load More */}
        {isAuthenticated && hasMore && (
          <div className="text-center mt-8">
            <Button 
              onClick={loadMore} 
              disabled={loading}
              variant="outline"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  読み込み中...
                </>
              ) : (
                "もっと見る"
              )}
            </Button>
          </div>
        )}

        {/* Empty State */}
        {isAuthenticated && !loading && posts.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">投稿がありません</h3>
            <p className="text-muted-foreground">
              このカテゴリにはまだ投稿がありません。
            </p>
          </div>
        )}

                {/* 帖子详情对话框 */}
        <Dialog open={showPostDetail} onOpenChange={setShowPostDetail}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedPost && (
              <div className="space-y-6">
                <DialogHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={selectedPost.author.avatar?.path} />
                        <AvatarFallback className="bg-primary/10">
                          {selectedPost.author.nickname?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-lg">{selectedPost.author.nickname || '匿名ユーザー'}</div>
                        <div className="text-sm text-muted-foreground flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>{formatTime(selectedPost.createTime)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="flex items-center space-x-1">
                        <span>{categories.find(c => c.channelId === selectedPost.channelId)?.icon}</span>
                        <span>{categories.find(c => c.channelId === selectedPost.channelId)?.name || selectedPost.channelId}</span>
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-4">
                  {/* タイトル */}
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{selectedPost.title}</h2>
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                      {selectedPost.content}
                    </p>
                  </div>

                  {/* タグ表示 */}
                  {selectedPost.tags && selectedPost.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="flex items-center space-x-1">
                          <Tag className="h-3 w-3" />
                          <span>{tag}</span>
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* 動画と画像 */}
                  {selectedPost.attachments && selectedPost.attachments.length > 0 && (
                    <div className="space-y-4">
                      {/* 動画ファイル */}
                      {selectedPost.attachments.filter(att => 
                        att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                      ).map((video, index) => (
                        <div key={`video-${index}`} className="w-full">
                          <div className="flex items-center space-x-2 mb-2">
                            <Video className="h-5 w-5 text-blue-500" />
                            <span className="text-sm font-medium">動画 {index + 1}</span>
                            <Badge variant="outline" className="text-xs">
                              {video.path.split('.').pop()?.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="relative bg-black rounded-lg overflow-hidden">
                            <video
                              src={video.path}
                              className="w-full aspect-video"
                              controls
                              preload="metadata"
                              poster={video.path.replace(/\.(mp4|avi|mov|wmv|flv|webm)$/i, '.jpg')}
                            />
                            <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                              全画面で再生
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {/* 画像ファイル */}
                      {selectedPost.attachments.filter(att => 
                        !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                      ).length > 0 && (
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <ImageIcon className="h-5 w-5 text-green-500" />
                            <span className="text-sm font-medium">画像</span>
                            <Badge variant="outline" className="text-xs">
                              {selectedPost.attachments.filter(att => 
                                !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                              ).length}枚
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {selectedPost.attachments.filter(att => 
                              !att.path.match(/\.(mp4|avi|mov|wmv|flv|webm)$/i)
                            ).map((attachment, index) => (
                              <div key={`image-${index}`} className="aspect-square bg-muted rounded-lg overflow-hidden">
                                <img 
                                  src={attachment.path} 
                                  alt={`Attachment ${index + 1}`}
                                  className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 統計情報 */}
                  <div className="flex items-center justify-between py-4 border-t border-b">
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <Heart className={`h-5 w-5 ${selectedPost.isLiked ? "fill-current text-red-500" : "text-muted-foreground"}`} />
                        <span className="font-medium">{selectedPost.likeCount}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">{selectedPost.commentCount}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Eye className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">閲覧</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" title="シェア">
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        title="ブックマーク"
                        onClick={() => {
                          toggleFavorite(selectedPost.postId);
                          // 同时更新帖子列表中的状态
                          setPosts(prev => prev.map(p => 
                            p.postId === selectedPost.postId 
                              ? { 
                                  ...p, 
                                  isFavorited: !p.isFavorited,
                                  favoritedCount: p.isFavorited ? p.favoritedCount - 1 : p.favoritedCount + 1
                                }
                              : p
                          ));
                        }}
                        className={selectedPost.isFavorited ? "text-yellow-500" : ""}
                      >
                        <Bookmark className={`h-4 w-4 ${selectedPost.isFavorited ? "fill-current" : ""}`} />
                      </Button>
                      <Button variant="ghost" size="sm" title="報告">
                        <Flag className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* アクションボタン */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant={selectedPost.isLiked ? "default" : "outline"}
                        onClick={() => {
                          toggleLike(selectedPost.postId);
                          // 同时更新帖子列表中的状态
                          setPosts(prev => prev.map(p => 
                            p.postId === selectedPost.postId 
                              ? { 
                                  ...p, 
                                  isLiked: !p.isLiked,
                                  likeCount: p.isLiked ? p.likeCount - 1 : p.likeCount + 1
                                }
                              : p
                          ));
                        }}
                        className={selectedPost.isLiked ? "bg-red-500 hover:bg-red-600" : ""}
                      >
                        <Heart className={`mr-2 h-4 w-4 ${selectedPost.isLiked ? "fill-current" : ""}`} />
                        {selectedPost.isLiked ? "いいね済み" : "いいね"}
                      </Button>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>投稿者: {selectedPost.author.nickname || '匿名ユーザー'}</span>
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        <MapPin className="h-4 w-4" />
                        <span>カテゴリ: {categories.find(c => c.channelId === selectedPost.channelId)?.name}</span>
                      </div>
                    </div>
                  </div>

                  {/* コメントセクション */}
                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-4">コメント ({selectedPost.commentCount})</h3>
                    
                    {/* コメント入力 */}
                    <div className="mb-4">
                      <div className="flex space-x-2">
                        <Textarea
                          placeholder="コメントを入力してください..."
                          value={commentContent}
                          onChange={(e) => setCommentContent(e.target.value)}
                          className="flex-1"
                          rows={3}
                        />
                        <Button 
                          onClick={createComment}
                          disabled={!commentContent.trim() || commentLoading}
                          className="self-end"
                        >
                          {commentLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Send className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* コメントリスト */}
                    <div className="space-y-4">
                      {comments.map((comment, index) => (
                        <div key={index} className="flex space-x-3 p-3 bg-muted/50 rounded-lg">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={comment.author?.avatar?.path} />
                            <AvatarFallback className="bg-primary/10">
                              {comment.author?.nickname?.charAt(0) || 'U'}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-sm">
                                {comment.author?.nickname || '匿名ユーザー'}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {formatTime(comment.createTime)}
                              </span>
                            </div>
                            <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
                          </div>
                        </div>
                      ))}
                      
                      {commentLoading && (
                        <div className="text-center py-4">
                          <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                        </div>
                      )}
                      
                      {comments.length === 0 && !commentLoading && (
                        <div className="text-center py-8 text-muted-foreground">
                          <MessageCircle className="h-12 w-12 mx-auto mb-2" />
                          <p>まだコメントがありません</p>
                        </div>
                      )}
                      
                      {hasMoreComments && !commentLoading && (
                        <div className="text-center">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => loadComments(selectedPost.postId, commentPage + 1, true)}
                          >
                            もっと見る
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
