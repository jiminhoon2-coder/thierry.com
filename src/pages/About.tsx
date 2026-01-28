import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '@/assets/images';
import { 
  BookOpen, 
  Target, 
  Award, 
  CheckCircle2, 
  Users, 
  Globe, 
  Compass,
  GraduationCap
} from 'lucide-react';

const About: React.FC = () => {
  const springProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { stiffness: 300, damping: 30 }
  };

  const milestones = [
    { year: '2018', title: '티에리어학원 설립', description: '유치부 및 초등 기초 과정 개설' },
    { year: '2020', title: '중등 심화 과정 런칭', description: '토플 및 특목고 대비반 운영 시작' },
    { year: '2023', title: '프리미엄 캠퍼스 리뉴얼', description: '최신 학습 시설 및 멀티미디어 센터 구축' },
    { year: '2026', title: '디지털 러닝 시스템 도입', description: 'AI 기반 맞춤형 학습 관리 프로그램 시행' },
  ];

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src={IMAGES.SCHOOL_INTERIOR_1} 
            alt="Thierry School Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary" />
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight"
          >
            About Thierry
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto"
          >
            글로벌 리더를 향한 첫 걸음, 티에리어학원이 함께합니다.
          </motion.p>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...springProps}>
              <span className="text-accent font-semibold tracking-wider uppercase mb-2 block">Our Philosophy</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                단순한 언어 학습을 넘어,<br />
                <span className="text-primary">생각의 깊이</span>를 키우는 교육
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                티에리어학원은 학생들이 영어를 자유롭게 구사하는 것을 넘어, 비판적 사고력과 창의적 문제 해결 능력을 갖춘 글로벌 시민으로 성장하도록 돕습니다. 우리는 아이들이 자신의 잠재력을 발견하고, 더 넓은 세상과 소통할 수 있는 자신감을 심어주는 것을 사명으로 합니다.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[ 
                  { icon: Target, text: '학생 중심 맞춤형 지도' },
                  { icon: Award, text: '검증된 프리미엄 커리큘럼' },
                  { icon: Users, text: '전문 원어민 강사진' },
                  { icon: CheckCircle2, text: '철저한 학습 이력 관리' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="p-2 bg-secondary rounded-lg">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              {...springProps} 
              transition={{ delay: 0.2 }}
              className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border"
            >
              <img 
                src={IMAGES.SCHOOL_INTERIOR_2} 
                alt="School Philosophy" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values - Bento Style */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Thierry Core Values</h2>
            <p className="text-muted-foreground">티에리어학원이 추구하는 4가지 핵심 가치</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[ 
              { 
                icon: BookOpen, 
                title: 'Academic Excellence', 
                desc: '탄탄한 기초부터 심화까지 체계적인 학습 로드맵을 제공합니다.',
                color: 'bg-blue-500/10 text-blue-600'
              },
              { 
                icon: Globe, 
                title: 'Global Mindset', 
                desc: '다양한 문화를 이해하고 존중하는 글로벌 리더십을 배양합니다.',
                color: 'bg-emerald-500/10 text-emerald-600'
              },
              { 
                icon: Compass, 
                title: 'Creative Thinking', 
                desc: '주입식 교육이 아닌 스스로 생각하고 표현하는 능력을 키웁니다.',
                color: 'bg-amber-500/10 text-amber-600'
              },
              { 
                icon: GraduationCap, 
                title: 'Future Readiness', 
                desc: '급변하는 미래 사회에 필요한 핵심 역량을 준비합니다.',
                color: 'bg-purple-500/10 text-purple-600'
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                {...springProps}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${value.color}`}>
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">History of Thierry</h2>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-border" />

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <motion.div 
                  key={i} 
                  {...springProps}
                  className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />
                  
                  <div className="w-full md:w-1/2 pl-8 md:px-12">
                    <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                      <span className="text-accent font-mono font-bold text-lg">{milestone.year}</span>
                      <h4 className="text-xl font-bold text-foreground mt-1 mb-2">{milestone.title}</h4>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Educational Facilities</h2>
              <p className="text-muted-foreground mt-2">학습에 최적화된 안전하고 쾌적한 환경을 제공합니다.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              {...springProps}
              className="md:col-span-2 relative aspect-[16/9] rounded-2xl overflow-hidden group shadow-md"
            >
              <img 
                src={IMAGES.SCHOOL_INTERIOR_1} 
                alt="Classroom" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-medium">최첨단 멀티미디어 시스템이 완비된 인터랙티브 교실</p>
              </div>
            </motion.div>

            <motion.div 
              {...springProps}
              transition={{ delay: 0.1 }}
              className="relative aspect-square md:aspect-auto rounded-2xl overflow-hidden group shadow-md"
            >
              <img 
                src={IMAGES.SCHOOL_INTERIOR_2} 
                alt="Library" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-medium">상상력을 자극하는 창의적 도서관 공간</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.div {...springProps}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">미래를 위한 확실한 선택</h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
              티에리어학원과 함께라면 아이들의 꿈은 현실이 됩니다.<br />
              지금 바로 입학 상담을 예약하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-accent hover:bg-accent/90 text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-accent/20"
              >
                상담 신청하기
              </a>
              <a 
                href="/programs" 
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-10 py-4 rounded-full font-bold transition-all"
              >
                커리큘럼 보기
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;