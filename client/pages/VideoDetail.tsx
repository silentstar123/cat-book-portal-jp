import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import {
  Heart,
  Share2,
  MessageCircle,
  Eye,
  Calendar,
  User,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ArrowLeft,
  Loader2,
  ThumbsUp,
  Send,
  Video,
} from "lucide-react";
import { videoApi, Video as VideoType, VideoComment } from "../../shared/api";
import { getPreviewImageUrl, isImageFile } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";

export default function VideoDetail() {
  const { videoId } = useParams<{ videoId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [video, setVideo] = useState<VideoType | null>(null);
  const [comments, setComments] = useState<VideoComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // 加载视频信息
  const loadVideo = async () => {
    if (!videoId) return;
    
    try {
      setLoading(true);
      const response = await videoApi.getVideo(videoId);
      
      if (response.code === 200 && response.data) {
        const post = response.data;
        
        // 转换数据结构，使其与用户端保持一致
        const transformedVideo: VideoType = {
          id: (post as any).postId || (post as any).id,
          title: (post as any).title || '動画タイトル',
          description: (post as any).content || '動画の説明がありません',
          category: (post as any).category || 'video',
          tags: (post as any).tags || [],
          uploader: {
            name: (post as any).author?.nickname || '投稿者',
            avatar: (post as any).author?.avatar?.path || (post as any).author?.avatar || '👤'
          },
          uploadDate: (post as any).createTime ? new Date((post as any).createTime).toLocaleDateString('ja-JP') : '最近',
          views: (post as any).viewCount || 0,
          likes: (post as any).likeCount || 0,
          comments: (post as any).commentCount || 0,
          duration: '00:00',
          // 根据videoId构建视频URL
                           videoUrl: (post as any).videoId ? videoApi.getVideoPlayUrl((post as any).videoId) : '',
                 thumbnail: (post as any).attachments && (post as any).attachments.length > 0 
                   ? getPreviewImageUrl((post as any).attachments[0].path) 
                   : (post as any).videoId ? videoApi.getVideoThumbnailUrl((post as any).videoId) : '',
          postId: (post as any).postId || (post as any).id,
          videoId: (post as any).videoId
        };
        
        setVideo(transformedVideo);
        setIsLiked((post as any).isLiked || false);
        
        // 加载评论
        await loadComments();
      } else {
        toast({
          title: "エラー",
          description: "動画の読み込みに失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("加载视频失败:", error);
      toast({
        title: "エラー",
        description: "動画の読み込みに失敗しました",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // 加载评论
  const loadComments = async () => {
    if (!videoId) return;
    
    try {
      const response = await videoApi.getVideoComments(videoId, {
        page: 1,
        pageSize: 50,
      });
      
      if (response.code === 200 && response.data) {
        const commentList = response.data.list || response.data.rows || [];
        setComments(commentList);
      }
    } catch (error) {
      console.error("加载评论失败:", error);
    }
  };

  // 发送评论
  const sendComment = async () => {
    if (!videoId || !newComment.trim() || commentLoading) return;
    
    try {
      setCommentLoading(true);
      const response = await videoApi.postVideoComment(videoId, {
        content: newComment.trim(),
      });
      
      if (response.code === 200) {
        setNewComment("");
        await loadComments();
        toast({
          title: "コメント送信完了",
          description: "コメントが正常に送信されました",
        });
      } else {
        toast({
          title: "エラー",
          description: "コメントの送信に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("发送评论失败:", error);
      toast({
        title: "エラー",
        description: "コメントの送信に失敗しました",
        variant: "destructive",
      });
    } finally {
      setCommentLoading(false);
    }
  };

  // 点赞/取消点赞
  const toggleLike = async () => {
    if (!videoId) return;
    
    try {
      let response;
      if (isLiked) {
        response = await videoApi.unlikeVideo(videoId);
      } else {
        response = await videoApi.likeVideo(videoId);
      }
      
      if (response.code === 200) {
        setIsLiked(!isLiked);
        if (video) {
          setVideo({
            ...video,
            likes: isLiked ? video.likes - 1 : video.likes + 1,
          });
        }
      }
    } catch (error) {
      console.error("点赞操作失败:", error);
      toast({
        title: "エラー",
        description: "いいねの操作に失敗しました",
        variant: "destructive",
      });
    }
  };

  // 分享视频
  const shareVideo = () => {
    if (navigator.share) {
      navigator.share({
        title: video?.title || "動画",
        text: video?.description || "",
        url: window.location.href,
      });
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "リンクをコピーしました",
        description: "動画のリンクがクリップボードにコピーされました",
      });
    }
  };

  // 视频时间更新
  const handleTimeUpdate = (event: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    setCurrentTime(video.currentTime);
    setDuration(video.duration);
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (isAuthenticated && videoId) {
      loadVideo();
    }
  }, [videoId, isAuthenticated]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-orange-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">動画を読み込み中...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-4">ログインが必要です</h1>
          <p className="text-muted-foreground mb-6">
            動画を表示するにはログインしてください
          </p>
          <AuthModal>
            <Button>ログイン</Button>
          </AuthModal>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">動画が見つかりません</h1>
          <Button onClick={() => navigate("/videos")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            動画一覧に戻る
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* 顶部导航 */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-orange-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate("/videos")}
              className="text-orange-600 hover:text-orange-700"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              戻る
            </Button>
            <h1 className="text-lg font-semibold text-gray-800 truncate max-w-md">
              {video.title}
            </h1>
            <Button
              variant="ghost"
              onClick={shareVideo}
              className="text-orange-600 hover:text-orange-700"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主视频区域 */}
          <div className="lg:col-span-2">
            {/* 视频播放器 */}
            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl mb-6">
              <div className="relative aspect-video">
                {video.videoUrl ? (
                  <video
                    src={video.videoUrl}
                    className="w-full h-full object-cover"
                    controls
                    onTimeUpdate={handleTimeUpdate}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-900">
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4">🎬</div>
                      <p>動画URLがありません</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 视频信息 */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-gray-800 mb-2">
                      {video.title}
                    </CardTitle>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{video.views} 回視聴</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{video.uploadDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{video.uploader.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant={isLiked ? "default" : "outline"}
                      size="sm"
                      onClick={toggleLike}
                      className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
                    >
                      <Heart className={`h-4 w-4 mr-1 ${isLiked ? "fill-current" : ""}`} />
                      {video.likes}
                    </Button>
                    <Button variant="outline" size="sm" onClick={shareVideo}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {video.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {video.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-700">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 评论区 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>コメント ({comments.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* 评论输入 */}
                <div className="flex space-x-3 mb-6">
                  <div className="flex-1">
                    <Textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="コメントを入力..."
                      className="resize-none"
                      rows={2}
                    />
                  </div>
                  <Button
                    onClick={sendComment}
                    disabled={!newComment.trim() || commentLoading}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {commentLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {/* 评论列表 */}
                <div className="space-y-4">
                  {comments.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>まだコメントがありません</p>
                    </div>
                  ) : (
                    comments.map((comment) => (
                      <div key={comment.id} className="flex space-x-3">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-sm font-semibold text-orange-600">
                          {comment.nickname.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-sm text-gray-800">
                                {comment.nickname}
                              </span>
                              <span className="text-xs text-gray-500">
                                {comment.createdAt}
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm">{comment.content}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 侧边栏 */}
          <div className="space-y-6">
            {/* 上传者信息 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">投稿者情報</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-lg font-semibold text-orange-600">
                    {typeof video.uploader.avatar === 'string' ? video.uploader.avatar.charAt(0) : video.uploader.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{video.uploader.name}</h3>
                    <p className="text-sm text-gray-600">投稿者</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 视频统计 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">統計情報</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">視聴回数</span>
                    <span className="font-semibold">{video.views}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">いいね</span>
                    <span className="font-semibold">{video.likes}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">コメント</span>
                    <span className="font-semibold">{video.comments}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">カテゴリ</span>
                    <Badge variant="outline">{video.category}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
