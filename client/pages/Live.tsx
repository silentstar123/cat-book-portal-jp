import { useState, useEffect, useRef } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/use-toast";
import {
  Heart,
  Radio,
  Users,
  MessageCircle,
  Share2,
  Settings,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  Maximize,
  Eye,
  Gift,
  Send,
  Star,
  Clock,
  Search,
  Filter,
  Play,
  Camera,
} from "lucide-react";

export default function Live() {
  const [currentView, setCurrentView] = useState<"list" | "room" | "streaming">(
    "list",
  );
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [streamSettings, setStreamSettings] = useState({
    title: "",
    description: "",
    category: "",
    isPrivate: false,
  });
  const [streamControls, setStreamControls] = useState({
    audioEnabled: true,
    videoEnabled: true,
    volume: 100,
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  const liveRooms = [
    {
      id: 1,
      title: "みーちゃんのお昼寝ライブ 😴",
      streamer: {
        name: "猫ママ太郎",
        avatar: "👩",
        followers: 1250,
        isVerified: true,
      },
      viewers: 89,
      category: "daily",
      thumbnail: "🐱",
      isLive: true,
      duration: "1:23:45",
      tags: ["お昼寝", "癒し", "日常"],
      description: "みーちゃんの平和なお昼寝をライブ配信中です。とても静かで癒される時間をお過ごしください。",
    },
    {
      id: 2,
      title: "子猫の遊び時間！おもちゃで大はしゃぎ 🎾",
      streamer: {
        name: "ねこ好きさん",
        avatar: "😊",
        followers: 856,
        isVerified: false,
      },
      viewers: 156,
      category: "kitten",
      thumbnail: "🐾",
      isLive: true,
      duration: "0:45:12",
      tags: ["子猫", "遊び", "おもちゃ"],
      description: "生後3ヶ月の子猫ちゃんが元気いっぱいに遊んでいます！",
    },
    {
      id: 3,
      title: "猫のブラッシング講座 - プロが教えるコツ ✨",
      streamer: {
        name: "プログルーマー田中",
        avatar: "👨‍💼",
        followers: 2100,
        isVerified: true,
      },
      viewers: 234,
      category: "tutorial",
      thumbnail: "🪄",
      isLive: true,
      duration: "0:28:56",
      tags: ["ブラッシング", "ケア", "プロ技"],
      description: "正しいブラッシング方法をプロがライブで解説します。",
    },
    {
      id: 4,
      title: "多頭飼いの猫たちの晩ご飯タイム 🍽️",
      streamer: {
        name: "多頭飼い愛好家",
        avatar: "🏠",
        followers: 945,
        isVerified: false,
      },
      viewers: 78,
      category: "family",
      thumbnail: "🍽️",
      isLive: true,
      duration: "0:15:23",
      tags: ["多頭飼い", "ご飯", "家族"],
      description: "5匹の猫ちゃんたちの賑やかな晩ご飯時間です！",
    },
  ];

  const categories = [
    { id: "all", name: "すべて", icon: "📺", count: liveRooms.length },
    { id: "daily", name: "日常", icon: "🏠", count: 1 },
    { id: "kitten", name: "子猫", icon: "🐱", count: 1 },
    { id: "tutorial", name: "チュートリアル", icon: "📚", count: 1 },
    { id: "family", name: "多頭飼い", icon: "👨‍👩‍👧‍👦", count: 1 },
    { id: "care", name: "ケア", icon: "✨", count: 0 },
    { id: "funny", name: "面白い", icon: "😸", count: 0 },
  ];

  // Sample chat messages
  useEffect(() => {
    if (currentView === "room" && selectedRoom) {
      const sampleMessages = [
        {
          id: 1,
          user: "猫好きユーザー1",
          avatar: "😺",
          message: "とても癒されます〜",
          timestamp: "14:23",
          isSuper: false,
        },
        {
          id: 2,
          user: "ねこママ",
          avatar: "👩",
          message: "可愛すぎます！😍",
          timestamp: "14:24",
          isSuper: false,
        },
        {
          id: 3,
          user: "猫愛好家",
          avatar: "🐱",
          message: "うちの猫もこんな感じです",
          timestamp: "14:25",
          isSuper: true,
        },
      ];
      setChatMessages(sampleMessages);

      // Simulate new messages
      const interval = setInterval(() => {
        if (Math.random() > 0.7) {
          const newMsg = {
            id: Date.now(),
            user: `ユーザー${Math.floor(Math.random() * 100)}`,
            avatar: ["😺", "🐱", "😸", "👩", "👨"][Math.floor(Math.random() * 5)],
            message: [
              "可愛い〜",
              "癒されます",
              "すごい！",
              "勉強になります",
              "ありがとうございます",
            ][Math.floor(Math.random() * 5)],
            timestamp: new Date().toLocaleTimeString("ja-JP", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            isSuper: Math.random() > 0.8,
          };
          setChatMessages((prev) => [...prev, newMsg]);
        }
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [currentView, selectedRoom]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const filteredRooms = liveRooms.filter((room) => {
    const matchesSearch =
      room.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.streamer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || room.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStartStream = () => {
    if (!streamSettings.title) {
      toast({
        title: "入力エラー",
        description: "配信タイトルを入力してください。",
        variant: "destructive",
      });
      return;
    }
    setIsStreaming(true);
    setCurrentView("streaming");
    toast({
      title: "配信開始！",
      description: "ライブ配信が開始されました。",
    });
  };

  const handleJoinRoom = (roomId: number) => {
    setSelectedRoom(roomId);
    setCurrentView("room");
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        user: "あなた",
        avatar: "😊",
        message: newMessage,
        timestamp: new Date().toLocaleTimeString("ja-JP", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isSuper: false,
      };
      setChatMessages((prev) => [...prev, message]);
      setNewMessage("");
    }
  };

  const handleEndStream = () => {
    setIsStreaming(false);
    setCurrentView("list");
    toast({
      title: "配信終了",
      description: "ライブ配信を終了しました。",
    });
  };

  if (currentView === "streaming") {
    return (
      <div className="min-h-screen bg-black">
        {/* Streaming Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-4 h-screen">
          {/* Main Stream Area */}
          <div className="lg:col-span-3 relative bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-8xl mb-4">📹</div>
              <h2 className="text-2xl font-bold mb-2">ライブ配信中</h2>
              <p className="text-lg opacity-80">{streamSettings.title}</p>
            </div>

            {/* Stream Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/50 backdrop-blur rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-red-500 text-white">
                      🔴 LIVE
                    </Badge>
                    <div className="text-white text-sm">
                      配信時間: {new Date().toLocaleTimeString()}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant={streamControls.audioEnabled ? "default" : "secondary"}
                      onClick={() =>
                        setStreamControls((prev) => ({
                          ...prev,
                          audioEnabled: !prev.audioEnabled,
                        }))
                      }
                    >
                      {streamControls.audioEnabled ? (
                        <Mic className="h-4 w-4" />
                      ) : (
                        <MicOff className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant={streamControls.videoEnabled ? "default" : "secondary"}
                      onClick={() =>
                        setStreamControls((prev) => ({
                          ...prev,
                          videoEnabled: !prev.videoEnabled,
                        }))
                      }
                    >
                      {streamControls.videoEnabled ? (
                        <Video className="h-4 w-4" />
                      ) : (
                        <VideoOff className="h-4 w-4" />
                      )}
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={handleEndStream}
                    >
                      配信終了
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="bg-gray-900 border-l border-gray-700 flex flex-col">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-white font-semibold">ライブチャット</h3>
              <div className="text-gray-400 text-sm">
                視聴者: {Math.floor(Math.random() * 100) + 50}人
              </div>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex space-x-2 ${msg.isSuper ? "bg-yellow-900/20 p-2 rounded" : ""}`}
                  >
                    <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs">
                      {msg.avatar}
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="text-gray-300 font-medium">{msg.user}</div>
                      <div className="text-white">{msg.message}</div>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-gray-700">
              <div className="flex space-x-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="メッセージを入力..."
                  className="bg-gray-800 border-gray-600 text-white"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button size="sm" onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === "room" && selectedRoom) {
    const room = liveRooms.find((r) => r.id === selectedRoom)!;
    return (
      <div className="min-h-screen bg-black">
        {/* Viewing Room Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-4 h-screen">
          {/* Main Video Area */}
          <div className="lg:col-span-3 relative bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-8xl mb-4">{room.thumbnail}</div>
              <h2 className="text-2xl font-bold mb-2">{room.title}</h2>
              <div className="flex items-center justify-center space-x-4 text-lg">
                <div className="flex items-center space-x-2">
                  <Eye className="h-5 w-5" />
                  <span>{room.viewers}人視聴中</span>
                </div>
                <Badge className="bg-red-500 text-white">
                  🔴 LIVE
                </Badge>
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/50 backdrop-blur rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-sm">
                        {room.streamer.avatar}
                      </div>
                      <div className="text-white">
                        <div className="font-medium">{room.streamer.name}</div>
                        <div className="text-xs opacity-80">
                          {room.streamer.followers}人のフォロワー
                        </div>
                      </div>
                      {room.streamer.isVerified && (
                        <Badge className="bg-blue-500 text-white text-xs">
                          認証済み
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Heart className="h-4 w-4 mr-1" />
                      フォロー
                    </Button>
                    <Button size="sm" variant="outline">
                      <Gift className="h-4 w-4 mr-1" />
                      ギフト
                    </Button>
                    <Button size="sm" variant="outline">
                      <Share2 className="h-4 w-4 mr-1" />
                      シェア
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setCurrentView("list")}
                    >
                      戻る
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="bg-gray-900 border-l border-gray-700 flex flex-col">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-white font-semibold">ライブチャット</h3>
              <div className="text-gray-400 text-sm">
                {room.viewers}人視聴中
              </div>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex space-x-2 ${msg.isSuper ? "bg-yellow-900/20 p-2 rounded" : ""}`}
                  >
                    <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs">
                      {msg.avatar}
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-300 font-medium">
                          {msg.user}
                        </span>
                        {msg.isSuper && (
                          <Badge className="bg-yellow-500 text-black text-xs">
                            スーパーチャット
                          </Badge>
                        )}
                      </div>
                      <div className="text-white">{msg.message}</div>
                      <div className="text-gray-500 text-xs">{msg.timestamp}</div>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-gray-700">
              <div className="flex space-x-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="チャットメッセージ..."
                  className="bg-gray-800 border-gray-600 text-white"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button size="sm" onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">📺</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            猫ライブ配信
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫のリアルタイム配信を楽しんだり、自分の猫ちゃんをライブで紹介しましょう
          </p>
        </div>

        {/* Controls */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="ライブ配信を検索..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-red-500 hover:bg-red-600 text-white">
                  <Radio className="mr-2 h-4 w-4" />
                  ライブ配信を開始
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>ライブ配信を開始</DialogTitle>
                  <DialogDescription>
                    愛猫の配信設定を行い、ライブ配信を開始しましょう
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="border-2 border-dashed border-primary/50 rounded-lg p-8 text-center">
                    <Camera className="h-12 w-12 text-primary mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      カメラとマイクのアクセスを許可してください
                    </p>
                    <Button variant="outline" className="mt-2">
                      <Video className="mr-2 h-4 w-4" />
                      カメラをテスト
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>配信タイトル *</Label>
                      <Input
                        value={streamSettings.title}
                        onChange={(e) =>
                          setStreamSettings((prev) => ({
                            ...prev,
                            title: e.target.value,
                          }))
                        }
                        placeholder="みーちゃんのお昼寝ライブ"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>カテゴリ</Label>
                      <select
                        value={streamSettings.category}
                        onChange={(e) =>
                          setStreamSettings((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="">カテゴリを選択</option>
                        {categories.slice(1).map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.icon} {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>配信説明</Label>
                    <Textarea
                      value={streamSettings.description}
                      onChange={(e) =>
                        setStreamSettings((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      placeholder="配信の内容を説明してください"
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="private"
                      checked={streamSettings.isPrivate}
                      onChange={(e) =>
                        setStreamSettings((prev) => ({
                          ...prev,
                          isPrivate: e.target.checked,
                        }))
                      }
                    />
                    <Label htmlFor="private">プライベート配信（フォロワーのみ）</Label>
                  </div>

                  <div className="flex justify-end space-x-4">
                    <DialogTrigger asChild>
                      <Button variant="outline">キャンセル</Button>
                    </DialogTrigger>
                    <Button
                      onClick={handleStartStream}
                      className="bg-red-500 hover:bg-red-600"
                    >
                      <Radio className="mr-2 h-4 w-4" />
                      配信開始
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
                  filterCategory === category.id ? "default" : "outline"
                }
                onClick={() => setFilterCategory(category.id)}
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

        {/* Live Rooms Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">現在ライブ中</h2>
            <p className="text-muted-foreground">
              {filteredRooms.length}件のライブ配信
              {searchTerm && (
                <span className="ml-2">
                  「<strong>{searchTerm}</strong>」の検索結果
                </span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRooms.map((room) => (
              <Card
                key={room.id}
                className="border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group cursor-pointer"
                onClick={() => handleJoinRoom(room.id)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-t-lg flex items-center justify-center text-4xl group-hover:bg-red-500/30 transition-colors">
                      {room.thumbnail}
                    </div>
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-red-500 text-white">
                        🔴 LIVE
                      </Badge>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      {room.duration}
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>{room.viewers}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-t-lg flex items-center justify-center">
                      <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-80 transition-opacity" />
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                      {room.title}
                    </h3>

                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-6 h-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-xs">
                        {room.streamer.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-1">
                          <span className="text-xs font-medium">
                            {room.streamer.name}
                          </span>
                          {room.streamer.isVerified && (
                            <Badge className="bg-blue-100 text-blue-800 text-xs">
                              ✓
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {room.streamer.followers}人のフォロワー
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                      {room.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {room.tags.slice(0, 2).map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          categories.find((c) => c.id === room.category)
                            ?.id === "daily"
                            ? "border-green-200 text-green-700"
                            : categories.find((c) => c.id === room.category)
                                ?.id === "kitten"
                              ? "border-pink-200 text-pink-700"
                              : "border-blue-200 text-blue-700"
                        }`}
                      >
                        {
                          categories.find((c) => c.id === room.category)
                            ?.icon
                        }{" "}
                        {
                          categories.find((c) => c.id === room.category)
                            ?.name
                        }
                      </Badge>

                      <Button variant="ghost" size="sm" className="h-6 px-2">
                        <Play className="h-3 w-3 mr-1" />
                        視聴
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className="text-center py-12">
              <Radio className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                ライブ配信が見つかりませんでした
              </h3>
              <p className="text-muted-foreground mb-4">
                検索条件を変更するか、新しいライブ配信を開始してみてください
              </p>
              <Button variant="outline" onClick={() => setSearchTerm("")}>
                検索をリセット
              </Button>
            </div>
          )}
        </div>

        {/* Featured Streamers */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              人気ストリーマー
            </h2>
            <p className="text-muted-foreground">
              コミュニティで人気の配信者をフォローしよう
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {liveRooms.slice(0, 3).map((room) => (
              <Card key={room.id}>
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                    {room.streamer.avatar}
                  </div>
                  <h3 className="font-semibold mb-1">{room.streamer.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {room.streamer.followers}人のフォロワー
                  </p>
                  <div className="flex justify-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Heart className="h-3 w-3 mr-1" />
                      フォロー
                    </Button>
                    {room.isLive && (
                      <Button
                        size="sm"
                        onClick={() => handleJoinRoom(room.id)}
                      >
                        <Play className="h-3 w-3 mr-1" />
                        視聴
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="mt-16 bg-cat-light/50 rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              ライブ配信ガイドライン
            </h2>
            <p className="text-muted-foreground">
              安全で楽しい配信環境のため、以下のルールをお守りください
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                🐱
              </div>
              <h3 className="font-semibold mb-2">猫関連コンテンツ</h3>
              <p className="text-sm text-muted-foreground">
                猫に関する配信のみ許可されています
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                💝
              </div>
              <h3 className="font-semibold mb-2">愛情あるコンテンツ</h3>
              <p className="text-sm text-muted-foreground">
                猫を大切に扱った配信であることを確認してください
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                🤝
              </div>
              <h3 className="font-semibold mb-2">コミュニティ精神</h3>
              <p className="text-sm text-muted-foreground">
                視聴者同士の尊重と建設的な交流を心がけましょう
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
