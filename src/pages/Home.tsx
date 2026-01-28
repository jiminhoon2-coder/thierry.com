import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  GraduationCap, 
  Users, 
  BookOpen, 
  CheckCircle2, 
  Calendar,
  Phone,
  MapPin
} from 'lucide-react';
import { IMAGES } from '@/assets/images';
import { ProgramCard, TestimonialCard } from '@/components/Cards';
import { programs, testimonials } from '@/data/index';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/index';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.CLASSROOM_1} 
            alt="Thierry Language School Hero" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springPresets.smooth}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-semibold text-sm mb-6 border border-accent/30 backdrop-blur-sm">
              Global Leaders Start Here
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              미래를 여는 영어의 힘, <br />
              <span className="text-accent">티에리어학원</span>
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl leading-relaxed">
              유치부 파닉스부터 중등 입시 영어까지, <br />
              체계적인 커리큘럼과 전문 강사진이 함께하는 프리미엄 어학 교육 플랫폼입니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 h-14 text-lg rounded-full shadow-lg hover:scale-105 transition-transform">
                <Link to={ROUTES.PROGRAMS}>
                  수업 안내 보기 <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 h-14 text-lg rounded-full backdrop-blur-sm">
                <Link to={ROUTES.CONTACT}>입학 상담 신청</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPresets.gentle, delay: 0.5 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 translate-y-1/2 z-20 hidden md:block"
        >
          <div className="grid grid-cols-3 gap-6 bg-card border border-border rounded-2xl shadow-2xl p-8">
            <div className="flex flex-col items-center text-center space-y-2 border-r border-border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Users className="h-6 w-6" />
              </div>
              <span className="text-3xl font-bold text-primary">98%</span>
              <span className="text-muted-foreground text-sm">학부모 만족도</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 border-r border-border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-3xl font-bold text-primary">15+</span>
              <span className="text-muted-foreground text-sm">전문 교수진</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="text-3xl font-bold text-primary">50+</span>
              <span className="text-muted-foreground text-sm">독자 커리큘럼</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img src={IMAGES.STUDENTS_1} alt="Happy Students" className="w-full aspect-[4/3] object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-accent/20 rounded-2xl -z-10 animate-pulse" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.span variants={staggerItem} className="text-primary font-bold tracking-widest uppercase text-sm">About Thierry</motion.span>
              <motion.h2 variants={staggerItem} className="text-4xl font-bold text-foreground leading-tight">
                아이들의 생각을 깨우는 <br />
                <span className="text-primary">살아있는 영어 교육</span>
              </motion.h2>
              <motion.p variants={staggerItem} className="text-muted-foreground text-lg leading-relaxed">
                티에리어학원은 단순한 언어 습득을 넘어, 아이들이 비판적 사고력을 갖추고 자신의 의견을 논리적으로 표현할 수 있는 진정한 글로벌 인재로 성장하도록 돕습니다. 
              </motion.p>
              <motion.ul variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[ 
                  '100% 원어민 환경 수업', 
                  '사고력 중심 디베이트', 
                  '철저한 개인별 로드맵', 
                  '창의적 액티비티 융합'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-2 text-foreground font-medium">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </motion.ul>
              <motion.div variants={staggerItem} className="pt-6">
                <Button asChild variant="link" className="text-primary font-bold p-0 text-lg hover:no-underline">
                  <Link to={ROUTES.ABOUT} className="group">
                    브랜드 스토리 자세히 보기 <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Programs Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">연령별 맞춤형 프로그램</h2>
            <p className="text-muted-foreground">
              유치부부터 중등부까지, 각 단계에 최적화된 학습 경로를 제공하여 흔들리지 않는 실력을 완성합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, idx) => (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <ProgramCard program={program} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">티에리와 함께하는 성장의 기록</h2>
              <p className="text-muted-foreground">
                실제 학부모님들과 학생들의 생생한 후기를 통해 티에리의 교육 가치를 확인하세요.
              </p>
            </div>
            <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5">
              모든 후기 보기
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-primary p-12 md:p-20 shadow-2xl">
            <div className="absolute inset-0 z-0 opacity-10">
              <img src={IMAGES.STUDENTS_2} alt="Background" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                  우리 아이 영어 자신감, <br />
                  지금 바로 상담받으세요.
                </h2>
                <p className="text-primary-foreground/70 text-lg mb-8">
                  티에리어학원만의 전문적인 레벨 테스트와 상담을 통해 <br className="hidden md:block" />
                  최적의 학습 솔루션을 제안해 드립니다.
                </p>
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center space-x-3 text-white/90">
                    <Phone className="h-6 w-6 text-accent" />
                    <span className="text-xl font-bold">02-123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/90">
                    <MapPin className="h-6 w-6 text-accent" />
                    <span>서울특별시 강남구 대치동 123-45 티에리 빌딩 2-4층</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/90">
                    <Calendar className="h-6 w-6 text-accent" />
                    <span>월~금 13:00 - 22:00 / 토 10:00 - 17:00</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-foreground mb-6">상담 신청 예약</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">학부모 성함</label>
                      <input type="text" placeholder="홍길동" className="w-full p-3 rounded-lg border border-border focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">연락처</label>
                      <input type="tel" placeholder="010-0000-0000" className="w-full p-3 rounded-lg border border-border focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">학생 학년</label>
                    <select className="w-full p-3 rounded-lg border border-border focus:ring-2 focus:ring-primary outline-none bg-white">
                      <option>유치부 (6-7세)</option>
                      <option>초등 저학년 (1-3학년)</option>
                      <option>초등 고학년 (4-6학년)</option>
                      <option>중등부</option>
                    </select>
                  </div>
                  <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90">
                    예약 신청하기
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    신청 시 담당 선생님이 확인 후 24시간 이내에 연락드립니다.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;