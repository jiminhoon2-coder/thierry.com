import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Baby, CheckCircle2, ArrowRight } from 'lucide-react';
import { ProgramCard } from '@/components/Cards';
import { programs } from '@/data/index';
import { IMAGES } from '@/assets/images';
import { Button } from '@/components/ui/button';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

const Programs: React.FC = () => {
  const kindergartenPrograms = programs.filter((p) => p.target === 'Kindergarten');
  const elementaryPrograms = programs.filter((p) => p.target === 'Elementary');
  const middlePrograms = programs.filter((p) => p.target === 'Middle');

  const sections = [
    {
      id: 'kindergarten',
      title: '유치부 커리큘럼',
      subtitle: 'Play, Learn, and Grow in English',
      icon: <Baby className="w-8 h-8 text-accent" />,
      data: kindergartenPrograms,
      bg: 'bg-accent/5',
    },
    {
      id: 'elementary',
      title: '초등부 커리큘럼',
      subtitle: 'Build a Strong Foundation for Global Leadership',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      data: elementaryPrograms,
      bg: 'bg-primary/5',
    },
    {
      id: 'middle',
      title: '중등부 커리큘럼',
      subtitle: 'Academic Excellence and Future Success',
      icon: <GraduationCap className="w-8 h-8 text-primary" />,
      data: middlePrograms,
      bg: 'bg-secondary',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={IMAGES.CLASSROOM_1}
            alt="Classroom Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-transparent to-primary/80" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-accent-foreground bg-accent rounded-full uppercase">
              Curriculum
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              티에리어학원 교육 프로그램
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              유치부부터 중등부까지, 단계별 체계적인 학습을 통해<br />
              영어에 대한 자신감과 아카데믹한 실력을 동시에 완성합니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Philosophy Section */}
      <section className="py-16 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[ 
              { title: '체계적인 관리', desc: '1:1 밀착 관리 시스템으로 낙오 없는 학습' },
              { title: '검증된 교재', desc: '미국 교과서 및 자체 제작 프리미엄 교구 활용' },
              { title: '실전 중심 교육', desc: '토론과 에세이를 통한 능동적 언어 발달' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex items-start gap-4 p-6 rounded-xl border border-border bg-card shadow-sm"
              >
                <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Sections */}
      {sections.map((section, idx) => (
        <section
          key={section.id}
          id={section.id}
          className={`py-24 ${section.bg}`}
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="max-w-2xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  {section.icon}
                  <h2 className="text-3xl font-bold">{section.title}</h2>
                </div>
                <p className="text-muted-foreground text-lg">
                  {section.subtitle}
                </p>
              </motion.div>
              <Button variant="outline" className="hidden md:flex gap-2 group">
                상담 예약하기
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {section.data.map((program) => (
                <motion.div key={program.id} variants={staggerItem}>
                  <ProgramCard program={program} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      ))}

      {/* Learning Environment */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl font-bold mb-6">최적의 교육 환경을 약속합니다</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                티에리어학원은 학생들의 안전과 집중을 최우선으로 생각합니다. <br />
                최신 멀티미디어 시설과 쾌적한 학습 공간, 그리고 아이들이 영감을 받을 수 있는 인테리어까지 세심하게 설계되었습니다.
              </p>
              <ul className="space-y-4">
                {[ 
                  '전 강의실 공기청정기 및 냉난방 시스템 완비',
                  '학습 효율을 높이는 스마트 보드 및 멀티미디어 교구',
                  '정기적인 원내 소독 및 안전 점검 실시',
                  '등하원 안심 알림 서비스 제공'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src={IMAGES.SCHOOL_INTERIOR_1}
                alt="Interior 1"
                className="rounded-2xl w-full aspect-square object-cover shadow-lg hover:scale-[1.02] transition-transform duration-300"
              />
              <img
                src={IMAGES.STUDENTS_1}
                alt="Students 1"
                className="rounded-2xl w-full aspect-square object-cover shadow-lg translate-y-8 hover:scale-[1.02] transition-transform duration-300"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              내 아이를 위한 최상의 선택, 지금 시작하세요.
            </h2>
            <p className="text-white/70 mb-10 text-lg">
              무료 레벨 테스트 및 심층 상담을 통해 학생에게 가장 적합한 커리큘럼을 안내해 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-10 rounded-full">
                레벨 테스트 예약하기
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-14 px-10 rounded-full">
                전화 상담 연결
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Programs;