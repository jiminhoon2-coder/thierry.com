import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "문의가 접수되었습니다",
      description: "담당 선생님께서 확인 후 곧 연락드리겠습니다.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
            className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6"
          >
            상담 및 문의
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springPresets.gentle, delay: 0.1 }}
            className="text-lg text-primary-foreground/80 max-w-2xl mx-auto"
          >
            티에리어학원은 아이들의 미래를 함께 고민합니다.<br />
            커리큘럼 상담 및 레벨 테스트 예약은 아래 폼이나 전화로 문의주세요.
          </motion.p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-8 text-foreground">찾아오시는 길 & 연락처</h2>
              <div className="grid gap-6">
                <motion.div variants={staggerItem}>
                  <Card className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="text-primary w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">학원 위치</h3>
                        <p className="text-muted-foreground">서울특별시 강남구 에듀타워 7층, 티에리어학원</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Phone className="text-primary w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">전화 상담</h3>
                        <p className="text-muted-foreground">02-1234-5678</p>
                        <p className="text-xs text-accent font-medium mt-1">* 부재 시 메시지를 남겨주시면 연락드립니다.</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <Card className="border-none shadow-md bg-card hover:shadow-lg transition-shadow">
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Clock className="text-primary w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">운영 시간</h3>
                        <p className="text-muted-foreground">평일: 13:00 - 21:00</p>
                        <p className="text-muted-foreground">토요일: 10:00 - 15:00 (일요일/공휴일 휴무)</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            <motion.div variants={staggerItem} className="pt-8">
              <h3 className="text-xl font-bold mb-4">SNS 채널</h3>
              <div className="flex gap-4">
                <Button variant="outline" size="lg" className="rounded-full gap-2 hover:bg-accent hover:text-white">
                  <SiInstagram className="w-5 h-5" />
                  Instagram
                </Button>
                <Button variant="outline" size="lg" className="rounded-full gap-2 hover:bg-yellow-400 hover:border-yellow-400">
                  <MessageSquare className="w-5 h-5" />
                  KakaoTalk
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
          >
            <Card className="p-8 border-border shadow-xl bg-card">
              <h3 className="text-2xl font-bold mb-6">온라인 상담 신청</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="parentName">학부모 성함</Label>
                    <Input id="parentName" placeholder="성함을 입력해주세요" required className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">연락처</Label>
                    <Input id="phone" type="tel" placeholder="010-0000-0000" required className="bg-background" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentName">자녀 이름</Label>
                    <Input id="studentName" placeholder="자녀 이름을 입력해주세요" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">자녀 학년</Label>
                    <select 
                      id="grade" 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      required
                    >
                      <option value="">학년 선택</option>
                      <option value="preschool">유치부</option>
                      <option value="elementary">초등부</option>
                      <option value="middle">중등부</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">문의 내용</Label>
                  <Textarea 
                    id="message" 
                    placeholder="문의하시고자 하는 내용을 적어주세요. (예: 레벨테스트 예약, 수강료 문의 등)" 
                    className="min-h-[150px] bg-background"
                    required
                  />
                </div>

                <Button type="submit" className="w-full h-12 text-lg font-bold gap-2 bg-primary hover:bg-primary/90">
                  <Send className="w-5 h-5" />
                  상담 신청하기
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  개인정보는 상담 목적으로만 사용되며 안전하게 보호됩니다.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="h-[500px] w-full bg-muted relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center flex-col text-muted-foreground p-4 text-center">
          <MapPin className="w-12 h-12 mb-4 opacity-20" />
          <p className="text-xl font-medium">지도 API 연동 영역</p>
          <p className="text-sm mt-2 max-w-md">서울 강남구 에듀타워 빌딩 7층 (강남역 5번 출구 도보 5분)</p>
        </div>
        {/* In production, this would be a Google Maps / Kakao Maps component */}
        <div className="absolute bottom-8 right-8 z-10">
          <Button 
            variant="secondary" 
            className="shadow-lg"
            onClick={() => window.open('https://maps.google.com', '_blank')}
          >
            큰 지도로 보기
          </Button>
        </div>
      </section>

      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 티에리어학원 (Thierry Language School). All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
