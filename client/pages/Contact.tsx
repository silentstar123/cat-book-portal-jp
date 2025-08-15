import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { contactApi } from "../../shared/api";
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Calendar,
  User,
  AlertCircle,
} from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  serviceType?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    petName: "",
    message: "",
    preferredTime: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // 清除对应字段的错误
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // 验证姓名
    if (!formData.name.trim()) {
      newErrors.name = "お名前は必須です";
    } else if (formData.name.trim().length > 100) {
      newErrors.name = "お名前は100文字以内で入力してください";
    }

    // 验证邮箱
    if (!formData.email.trim()) {
      newErrors.email = "メールアドレスは必須です";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "有効なメールアドレスを入力してください";
    } else if (formData.email.trim().length > 255) {
      newErrors.email = "メールアドレスは255文字以内で入力してください";
    }

    // 验证服务类型
    if (!formData.serviceType) {
      newErrors.serviceType = "お問い合わせ内容は必須です";
    }

    // 验证消息内容
    if (!formData.message.trim()) {
      newErrors.message = "詳細・ご質問は必須です";
    } else if (formData.message.trim().length > 2000) {
      newErrors.message = "詳細・ご質問は2000文字以内で入力してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "入力エラー",
        description: "必須項目を確認してください",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await contactApi.submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        serviceType: formData.serviceType,
        petName: formData.petName.trim(),
        message: formData.message.trim(),
        preferredTime: formData.preferredTime,
      });

      setIsSubmitting(false);
      setSubmitted(true);
      toast({
        title: "お問い合わせありがとうございます！",
        description: "24時間以内にご連絡いたします。",
      });
    } catch (error: any) {
      console.error('Submit contact form error:', error);
      setIsSubmitting(false);
      
      let errorMessage = "お問い合わせの送信に失敗しました。もう一度お試しください。";
      
      // 尝试解析错误信息
      if (error.message) {
        if (error.message.includes("400")) {
          errorMessage = "入力内容に問題があります。必須項目を確認してください。";
        } else if (error.message.includes("500")) {
          errorMessage = "サーバーエラーが発生しました。しばらく時間をおいて再度お試しください。";
        }
      }
      
      toast({
        title: "送信エラー",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      serviceType: "",
      petName: "",
      message: "",
      preferredTime: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  const serviceTypes = [
    { value: "petsitting", label: "🏠 お留守番サポート" },
    { value: "emergency", label: "🚨 緊急時対応" },
    { value: "health", label: "🏥 健康相談" },
    { value: "forum", label: "💬 掲示板について" },
    { value: "other", label: "📞 その他" },
  ];

  const timeSlots = [
    "9:00-12:00",
    "12:00-15:00",
    "15:00-18:00",
    "18:00-21:00",
    "いつでも",
  ];

  if (submitted) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-foreground mb-4">
                送信完了！
              </h1>
              <p className="text-lg text-muted-foreground">
                お問い合わせありがとうございます。
                24時間以内にご連絡いたします。
              </p>
            </div>

            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="h-5 w-5 text-green-600" />
                    <span className="text-green-800">
                      確認メールを送信しました
                    </span>
                  </div>
                  <div className="text-sm text-green-700">
                    お急ぎの場合は直接お電話ください: 03-1234-5678
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 space-x-4">
              <Button onClick={resetForm} variant="outline">
                新しいお問い合わせ
              </Button>
              <Button onClick={() => window.history.back()}>
                前のページに戻る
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
        <div className="text-center mb-16">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <span className="text-4xl">📞</span>
            <Heart className="h-8 w-8 text-primary fill-current" />
            <span className="text-4xl">🐱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            お問い合わせ
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            愛猫のお世話に関するご相談、サービスのお申し込み、
            お気軽にお問い合わせください
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Phone className="mr-2 h-5 w-5 text-primary" />
                  電話でのお問い合わせ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-2xl font-bold text-primary">
                  03-1234-5678
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>平日 9:00-18:00</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>土日祝 10:00-17:00</span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800"
                >
                  24時間緊急対応可能
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="mr-2 h-5 w-5 text-primary" />
                  メールでのお問い合わせ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-medium mb-2">
                  info@nyannyan.co.jp
                </div>
                <p className="text-sm text-muted-foreground">
                  24時間以内にご返信いたします
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-primary" />
                  所在地
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>東京都渋谷区神宮前1-2-3</div>
                  <div>ニャンニャンビル 5F</div>
                  <div className="text-sm text-muted-foreground">
                    JR原宿駅より徒歩5分
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>緊急時の対応</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  猫ちゃんの体調急変など緊急時は、
                  24時間いつでもお電話ください。
                </p>
                <Button variant="destructive" className="w-full">
                  <Phone className="mr-2 h-4 w-4" />
                  緊急ダイヤル: 080-1234-5678
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="mr-2 h-6 w-6 text-primary" />
                  お問い合わせフォーム
                </CardTitle>
                <CardDescription>
                  下記フォームにご記入の上、送信してください。
                  初回のご相談は無料です。
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        お名前 <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder="山田太郎"
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && (
                        <div className="flex items-center space-x-1 text-sm text-red-500">
                          <AlertCircle className="h-4 w-4" />
                          <span>{errors.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">
                        メールアドレス <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="example@email.com"
                        className={errors.email ? "border-red-500" : ""}
                      />
                      {errors.email && (
                        <div className="flex items-center space-x-1 text-sm text-red-500">
                          <AlertCircle className="h-4 w-4" />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">電話番号</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder="090-1234-5678"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="petName">猫ちゃんのお名前</Label>
                      <Input
                        id="petName"
                        value={formData.petName}
                        onChange={(e) =>
                          handleInputChange("petName", e.target.value)
                        }
                        placeholder="ミーちゃん"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="serviceType">
                      お問い合わせ内容 <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      required
                      value={formData.serviceType}
                      onValueChange={(value) =>
                        handleInputChange("serviceType", value)
                      }
                    >
                      <SelectTrigger className={errors.serviceType ? "border-red-500" : ""}>
                        <SelectValue placeholder="お問い合わせの種類を選択してください" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceTypes.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.serviceType && (
                      <div className="flex items-center space-x-1 text-sm text-red-500">
                        <AlertCircle className="h-4 w-4" />
                        <span>{errors.serviceType}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredTime">ご希望連絡時間帯</Label>
                    <Select
                      value={formData.preferredTime}
                      onValueChange={(value) =>
                        handleInputChange("preferredTime", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="連絡可能な時間帯を選択してください" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      詳細・ご質問 <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      placeholder="猫ちゃんの年齢、性格、特別な注意事項などをお聞かせください。また、ご質問やご不明な点がございましたら、お気軽にお書きください。"
                      className={errors.message ? "border-red-500" : ""}
                    />
                    {errors.message && (
                      <div className="flex items-center space-x-1 text-sm text-red-500">
                        <AlertCircle className="h-4 w-4" />
                        <span>{errors.message}</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-cat-light/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      個人情報の取り扱いについて
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      お預かりした個人情報は、サービス提供およびお客様対応の目的のみに使用し、
                      適切に管理いたします。第三者への提供は一切行いません。
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        送信中...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        送信する
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            よくあるご質問
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "初回の相談は本当に無料ですか？",
                a: "はい、初回のご相談・お見積もりは完全無料です。お気軽にお問い合わせください。",
              },
              {
                q: "急な依頼でも対応可能ですか？",
                a: "可能な限り対応いたします。まずはお電話でご相談ください。",
              },
              {
                q: "猫が人見知りでも大丈夫ですか？",
                a: "経験豊富なスタッフが猫ちゃんのペースに合わせて対応いたします。",
              },
              {
                q: "料金の支払い方法は？",
                a: "現金、銀行振込、クレジットカードに対応しています。",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2 text-primary">
                    Q. {faq.q}
                  </h4>
                  <p className="text-sm text-muted-foreground">A. {faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
