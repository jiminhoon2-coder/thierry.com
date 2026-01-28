import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Heart, Award, CheckCircle2 } from 'lucide-react';
import { TeacherCard } from '@/components/Cards';
import { teachers } from '@/data/index';
import { Button } from '@/components/ui/button';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const Teachers: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_0%,transparent_70%)]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium mb-6 border border-white/20">
                Expert Faculty
              </span>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              최고의 교육을 만드는 <br />
              <span className="text-accent">티에리 교수진</span>을 소개합니다
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-8"
            >
              티에리어학원은 검증된 실력과 교육에 대한 열정을 겸비한 최고의 강사진과 함께합니다.
              아이들의 미래를 책임지는 진정한 멘토가 되겠습니다.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-card border border-border shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">탁월한 전문성</h3>
              <p className="text-muted-foreground leading-relaxed">
                국내외 명문대 출신 및 영어 교육 자격증(TESOL, CELTA 등)을 보유한 검증된 전문가 그룹입니다.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-card border border-border shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-4">학생 중심 지도</h3>
              <p className="text-muted-foreground leading-relaxed">
                단순한 지식 전달을 넘어, 아이들의 눈높이에서 공감하고 잠재력을 이끌어내는 인성 중심 교육을 지향합니다.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-card border border-border shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">지속적인 연구</h3>
              <p className="text-muted-foreground leading-relaxed">
                매주 진행되는 교수 세미나와 커리큘럼 연구를 통해 최신 입시 경향과 교육 트렌드를 선도합니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Thierry Faculty Members</h2>
            <p className="text-muted-foreground">각 분야별 최고의 실력을 자랑하는 티에리 선생님들입니다.</p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {teachers.map((teacher) => (
              <motion.div 
                key={teacher.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <TeacherCard teacher={teacher} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Recruitment / Commitment */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">티에리의 약속</h2>
              <div className="space-y-4">
                {[ 
                  "모든 수업은 꼼꼼한 피드백과 함께 기록됩니다.",
                  "학생 개개인의 성향을 파악한 맞춤형 관리를 제공합니다.",
                  "원어민과 한국인 교사의 유기적인 협동 시스템을 운영합니다.",
                  "아이들이 질문하는 것을 두려워하지 않는 환경을 만듭니다."
                ].map((text, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <p className="text-foreground font-medium">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 bg-primary rounded-3xl p-8 text-primary-foreground">
              <h3 className="text-2xl font-bold mb-4">함께 성장하는 파트너</h3>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                티에리어학원은 선생님과 학생, 그리고 학부모님이 함께 소통하며 성장하는 교육 공동체를 꿈꿉니다. 
                궁금한 점이 있으시다면 언제든 선생님과 상담을 요청하세요.
              </p>
              <Button 
                variant="secondary" 
                className="w-full py-6 text-lg font-bold rounded-xl"
                onClick={() => window.location.href = '/contact'}
              >
                선생님과 1:1 상담 예약하기
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Teachers;