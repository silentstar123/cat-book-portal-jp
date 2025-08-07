import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Heart,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  PawPrint,
  CheckCircle,
  CreditCard,
  Shield,
  Loader2,
} from "lucide-react";
import { api, ServiceTypeView, storage } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

export default function Booking() {
  const { user, isAuthenticated } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serviceTypes, setServiceTypes] = useState<ServiceTypeView[]>([]);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  
  const [bookingData, setBookingData] = useState({
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    catName: "",
    catAge: "",
    catBreed: "",
    specialNotes: "",
    emergencyContact: "",
    serviceDays: 1,
    quantity: 1,
    valueAddedServices: [] as string[],
  });

  // 获取服务类型
  useEffect(() => {
    const fetchServiceTypes = async () => {
      try {
        const response = await api.getServiceTypes();
        if (response.success) {
          setServiceTypes(response.data);
        } else {
          throw new Error(response.message || '获取服务类型失败');
        }
      } catch (error) {
        console.error('获取服务类型失败:', error);
        // 使用默认服务类型
        setServiceTypes([
          {
            name: 'homeFeeding',
            displayName: 'ペットシッター',
            type: 'home_service',
            price: 3000
          },
          {
            name: 'petBeauty',
            displayName: 'ペットグルーミング',
            type: 'home_service',
            price: 5000
          },
          {
            name: 'medicalCheck',
            displayName: 'ペット健康診断',
            type: 'home_service',
            price: 4000
          }
        ]);
        toast({
          title: "注意",
          description: "サービス情報の取得に失敗しました。デフォルトサービスを表示します。",
          variant: "default",
        });
      }
    };

    fetchServiceTypes();
  }, []);

  // 计算价格
  useEffect(() => {
    const calculatePrice = async () => {
      if (!selectedService || bookingData.serviceDays === 0) {
        setEstimatedPrice(null);
        return;
      }

      // 如果用户未登录，使用默认价格计算
      if (!isAuthenticated) {
        const selectedServiceData = serviceTypes.find(s => s.name === selectedService);
        if (selectedServiceData) {
          const basePrice = selectedServiceData.price;
          const totalPrice = basePrice * bookingData.serviceDays * bookingData.quantity;
          setEstimatedPrice(totalPrice);
        }
        return;
      }

      try {
        const response = await api.getBookingPrice({
          quantity: bookingData.quantity,
          serviceType: selectedService,
          serviceDays: bookingData.serviceDays,
          valueAddedServices: bookingData.valueAddedServices,
        });
        if (response.success) {
          setEstimatedPrice(response.data);
        } else {
          throw new Error(response.message || '价格计算失败');
        }
      } catch (error) {
        console.error('价格计算失败:', error);
        // 使用默认价格
        const selectedServiceData = serviceTypes.find(s => s.name === selectedService);
        if (selectedServiceData) {
          const basePrice = selectedServiceData.price;
          const totalPrice = basePrice * bookingData.serviceDays * bookingData.quantity;
          setEstimatedPrice(totalPrice);
        }
      }
    };

    calculatePrice();
  }, [selectedService, bookingData.serviceDays, bookingData.quantity, bookingData.valueAddedServices, isAuthenticated, serviceTypes]);

  // 调试：检查token状态
  useEffect(() => {
    console.log('Booking page - isAuthenticated:', isAuthenticated);
    console.log('Booking page - user:', user);
    storage.debugToken();
  }, [isAuthenticated, user]);

  const timeSlots = [
    "9:00-10:00",
    "10:00-11:00",
    "11:00-12:00",
    "13:00-14:00",
    "14:00-15:00",
    "15:00-16:00",
    "16:00-17:00",
    "17:00-18:00",
  ];

  const handleInputChange = (field: string, value: string | number | string[]) => {
    setBookingData((prev) => ({ ...prev, [field]: value }));
  };

  const handleServiceChange = (serviceType: string) => {
    setSelectedService(serviceType);
  };

  const handleValueAddedServiceChange = (service: string, checked: boolean) => {
    setBookingData(prev => ({
      ...prev,
      valueAddedServices: checked 
        ? [...prev.valueAddedServices, service]
        : prev.valueAddedServices.filter(s => s !== service)
    }));
  };

  const handleBookingSubmit = async () => {
    if (!isAuthenticated) {
      toast({
        title: "ログインが必要です",
        description: "予約するにはログインしてください。右上の「ログイン」ボタンをクリックしてください。",
        variant: "destructive",
      });
      return;
    }

    if (!selectedService || !selectedDate || !selectedTime || !bookingData.address) {
      toast({
        title: "入力エラー",
        description: "必要な項目をすべて入力してください。",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // 计算开始和结束时间
      const startTime = new Date(selectedDate);
      const [startHour] = selectedTime.split('-')[0].split(':').map(Number);
      startTime.setHours(startHour, 0, 0, 0);

      const endTime = new Date(selectedDate);
      const [endHour] = selectedTime.split('-')[1].split(':').map(Number);
      endTime.setHours(endHour, 0, 0, 0);

      const bookingRequest = {
        quantity: bookingData.quantity,
        serviceType: selectedService,
        serviceDays: bookingData.serviceDays,
        timeStart: startTime.getTime(),
        timeEnd: endTime.getTime(),
        addressId: 1, // 临时使用固定地址ID
        remark: `${bookingData.catName} (${bookingData.catAge}歳, ${bookingData.catBreed}) - ${bookingData.specialNotes}`,
        valueAddedServices: bookingData.valueAddedServices,
        additionalNotes: bookingData.specialNotes,
      };

      const response = await api.createBooking(bookingRequest);
      
      if (response.success) {
        setIsBookingConfirmed(true);
        toast({
          title: "予約確定！",
          description: "予約が正常に受け付けられました。",
        });
      } else {
        throw new Error(response.message || '预约失败');
      }
    } catch (error) {
      console.error('预约失败:', error);
      toast({
        title: "予約エラー",
        description: "予約の処理中にエラーが発生しました",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const selectedServiceData = serviceTypes.find((s) => s.name === selectedService);

  if (isBookingConfirmed) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-foreground mb-6">
              予約が確定しました！
            </h1>

            <Card className="text-left mb-8">
              <CardHeader>
                <CardTitle>予約詳細</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>サービス</Label>
                    <p className="font-medium">{selectedServiceData?.displayName}</p>
                  </div>
                  <div>
                    <Label>料金</Label>
                    <p className="font-medium">¥{estimatedPrice?.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label>日程</Label>
                    <p className="font-medium">
                      {selectedDate?.toLocaleDateString("ja-JP")}
                    </p>
                  </div>
                  <div>
                    <Label>時間</Label>
                    <p className="font-medium">{selectedTime}</p>
                  </div>
                  <div>
                    <Label>利用日数</Label>
                    <p className="font-medium">{bookingData.serviceDays}日</p>
                  </div>
                  <div>
                    <Label>猫ちゃん</Label>
                    <p className="font-medium">{bookingData.catName}</p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">次のステップ</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• 確認メールを送信しました</li>
                    <li>• スタッフより24時間以内にご連絡いたします</li>
                    <li>• 必要に応じて事前面談を実施します</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="space-x-4">
              <Button onClick={() => setIsBookingConfirmed(false)}>
                新しい予約
              </Button>
              <Button variant="outline" onClick={() => window.history.back()}>
                ホームに戻る
              </Button>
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
            <span className="text-4xl">🐾</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            サービス予約
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫のための最高のケアを予約しましょう
          </p>
        </div>

        {/* 登录提示 */}
        {!isAuthenticated && (
          <Card className="mb-8 border-orange-200 bg-orange-50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🔐</div>
                <div>
                  <h3 className="font-semibold text-orange-800">ログインが必要です</h3>
                  <p className="text-sm text-orange-700 mt-1">
                    予約を完了するにはログインが必要です。右上の「ログイン」ボタンをクリックしてください。
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Booking Form */}
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8">
            {/* Service Selection */}
            <div className="lg:col-span-2 space-y-8">
              {/* Step 1: Service Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PawPrint className="mr-2 h-5 w-5 text-primary" />
                    Step 1: サービス選択
                  </CardTitle>
                  <CardDescription>
                    ご希望のサービスプランをお選びください
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {serviceTypes.map((service) => (
                      <div
                        key={service.name}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          selectedService === service.name
                            ? "border-primary bg-primary/5"
                            : "hover:border-primary/50"
                        }`}
                        onClick={() => handleServiceChange(service.name)}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {service.displayName}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>¥{service.price}</span>
                              <span>•</span>
                              <span>{service.type}</span>
                            </div>
                          </div>
                          <Badge variant="secondary">
                            {service.price}円
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Step 2: Date & Time Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CalendarIcon className="mr-2 h-5 w-5 text-primary" />
                    Step 2: 日程・時間選択
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-base mb-3 block">
                        ご希望日を選択
                      </Label>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date()}
                        className="rounded-md border"
                      />
                    </div>
                    <div>
                      <Label className="text-base mb-3 block">
                        時間帯を選択
                      </Label>
                      <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            variant={
                              selectedTime === time ? "default" : "outline"
                            }
                            onClick={() => setSelectedTime(time)}
                            className="text-sm"
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 3: Value Added Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PawPrint className="mr-2 h-5 w-5 text-primary" />
                    Step 3: 追加サービス
                  </CardTitle>
                  <CardDescription>
                    ご希望の追加サービスを選択してください
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="petBeauty"
                        checked={bookingData.valueAddedServices.includes('petBeauty')}
                        onCheckedChange={(checked) => 
                          handleValueAddedServiceChange('petBeauty', checked as boolean)
                        }
                      />
                      <Label htmlFor="petBeauty">ペットグルーミング</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="medicalCheck"
                        checked={bookingData.valueAddedServices.includes('medicalCheck')}
                        onCheckedChange={(checked) => 
                          handleValueAddedServiceChange('medicalCheck', checked as boolean)
                        }
                      />
                      <Label htmlFor="medicalCheck">健康診断</Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 4: Pet Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PawPrint className="mr-2 h-5 w-5 text-primary" />
                    Step 4: 猫ちゃん情報
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>飼い主様のお名前 *</Label>
                      <Input
                        value={bookingData.ownerName}
                        onChange={(e) =>
                          handleInputChange("ownerName", e.target.value)
                        }
                        placeholder="山田太郎"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>電話番号 *</Label>
                      <Input
                        value={bookingData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder="090-1234-5678"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>メールアドレス *</Label>
                      <Input
                        type="email"
                        value={bookingData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="example@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>緊急連絡先</Label>
                      <Input
                        value={bookingData.emergencyContact}
                        onChange={(e) =>
                          handleInputChange("emergencyContact", e.target.value)
                        }
                        placeholder="03-1234-5678"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>猫ちゃんのお名前 *</Label>
                      <Input
                        value={bookingData.catName}
                        onChange={(e) =>
                          handleInputChange("catName", e.target.value)
                        }
                        placeholder="みーちゃん"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>年齢</Label>
                      <Input
                        value={bookingData.catAge}
                        onChange={(e) =>
                          handleInputChange("catAge", e.target.value)
                        }
                        placeholder="3歳"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>品種</Label>
                      <Input
                        value={bookingData.catBreed}
                        onChange={(e) =>
                          handleInputChange("catBreed", e.target.value)
                        }
                        placeholder="アメリカンショートヘア"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>ご住所 *</Label>
                      <Input
                        value={bookingData.address}
                        onChange={(e) =>
                          handleInputChange("address", e.target.value)
                        }
                        placeholder="東京都渋谷区神宮前1-2-3"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>特別な注意事項・ご要望</Label>
                      <Textarea
                        value={bookingData.specialNotes}
                        onChange={(e) =>
                          handleInputChange("specialNotes", e.target.value)
                        }
                        placeholder="薬の投与、性格、好き嫌い、注意点など"
                        rows={4}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="space-y-6">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>予約内容確認</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedServiceData && (
                    <div>
                      <h4 className="font-medium mb-2">選択サービス</h4>
                      <p className="text-sm">{selectedServiceData.displayName}</p>
                      <p className="text-lg font-bold text-primary">
                        ¥{estimatedPrice?.toLocaleString()}
                      </p>
                    </div>
                  )}

                  {selectedDate && (
                    <div>
                      <h4 className="font-medium mb-2">日程</h4>
                      <p className="text-sm">
                        {selectedDate.toLocaleDateString("ja-JP")}
                      </p>
                    </div>
                  )}

                  {selectedTime && (
                    <div>
                      <h4 className="font-medium mb-2">時間</h4>
                      <p className="text-sm">{selectedTime}</p>
                    </div>
                  )}

                  {estimatedPrice !== null && (
                    <div>
                      <h4 className="font-medium mb-2">合計料金</h4>
                      <p className="text-lg font-bold text-primary">
                        ¥{estimatedPrice?.toLocaleString()}
                      </p>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms" className="text-sm">
                        利用規約に同意する
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Checkbox id="privacy" />
                      <Label htmlFor="privacy" className="text-sm">
                        個人情報保護方針に同意する
                      </Label>
                    </div>
                    <Button
                      onClick={handleBookingSubmit}
                      className="w-full bg-primary hover:bg-primary/90"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        "予約を確定する"
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="mr-2 h-5 w-5 text-green-600" />
                    安心保証
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>賠償責任保険加入済み</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>24時間緊急対応</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>満足度保証</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="mr-2 h-5 w-5 text-primary" />
                    お支払い方法
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p>• 現金（当日支払い）</p>
                  <p>• 銀行振込</p>
                  <p>• クレジットカード</p>
                  <p>• PayPay / LINE Pay</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
