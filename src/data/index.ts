import { SchoolProgram, Teacher, Testimonial } from '@/lib/index';

export const programs: SchoolProgram[] = [
  {
    id: 'thierry-kids-phonics',
    title: 'Thierry Kids 파닉스',
    target: 'Kindergarten',
    targetKr: '유치부 (6-7세)',
    shortDescription: '놀이와 노래를 통해 자연스럽게 익히는 첫 영어 시작',
    description: '티에리어학원만의 놀이 중심 교수법으로 아이들이 영어에 흥미를 느끼고, 원어민의 발음을 그대로 흡수할 수 있도록 구성된 유치부 기초 과정입니다. 풍부한 시각 자료와 신체 활동을 통해 언어 감각을 깨웁니다.',
    features: [
      '원어민 교사와 함께하는 100% 영어 환경',
      '자체 제작 교구 및 멀티미디어 교재 활용',
      '월별 주제 중심 활동 (Cooking, Art, Science)',
      '소수 정예 밀착 관리 (클래스당 최대 6명)'
    ],
    imageKey: 'PRODUCT_1',
    iconName: 'Baby',
    schedule: '월/수/금 14:00 - 15:30'
  },
  {
    id: 'elementary-intensive',
    title: '초등 인텐시브 코어',
    target: 'Elementary',
    targetKr: '초등부 (1-6학년)',
    shortDescription: '4대 영역의 균형 잡힌 발달과 비판적 사고 확장',
    description: '단순 암기가 아닌 독해와 작문, 토론을 통해 자신의 생각을 영어로 표현하는 능력을 기릅니다. 초등 고학년으로 올라갈수록 아카데믹한 배경지식을 습득하며 중등 과정을 대비한 탄탄한 기본기를 구축합니다.',
    features: [
      '레벨별 맞춤형 Reading & Discussion 수업',
      '체계적인 문법(Grammar) 정리 및 문장 구조 연습',
      '미국 교과서 연계 심화 학습',
      '매주 진행되는 스피치 및 에세이 첨삭'
    ],
    imageKey: 'PRODUCT_2',
    iconName: 'BookOpen',
    schedule: '화/목 15:00 - 18:00 (셔틀 운행)'
  },
  {
    id: 'middle-academic-master',
    title: '중등 아카데믹 마스터',
    target: 'Middle',
    targetKr: '중등부 (1-3학년)',
    shortDescription: '내신 완벽 대비 및 공인 영어 성적(TOEFL/TEPS) 관리',
    description: '학교별 내신 경향 분석을 통한 철저한 시험 대비와 고난도 독해, 텝스/토플 등 공인 영어 성적 향상을 목표로 합니다. 고등 영어로 이어지는 핵심 개념을 마스터하고 대입 경쟁력을 확보합니다.',
    features: [
      '대치동 최신 입시 경향 반영 내신 집중 관리',
      '수능 대비 실전 모의고사 및 심화 어휘 학습',
      '논리적 글쓰기와 아카데믹 디베이트',
      '1:1 진로 진학 상담 및 학습 플래너 관리'
    ],
    imageKey: 'PRODUCT_3',
    iconName: 'GraduationCap',
    schedule: '월/수/금 18:30 - 21:30'
  }
];

export const teachers: Teacher[] = [
  {
    id: 'teacher-thierry-cho',
    name: 'Thierry Cho',
    role: '원장 (Director)',
    bio: '15년 이상의 영어 교육 경력을 바탕으로 티에리어학원만의 독창적인 커리큘럼을 설계했습니다. 아이들의 잠재력을 끌어내는 진정성 있는 교육을 지향합니다.',
    imageKey: 'TEACHER_1',
    qualifications: [
      '서울대학교 영어교육학 석사',
      '미국 IVY League 교육 연수 수료',
      '전 대형 어학원 수석 교수 부장'
    ],
    specialty: '중등 내신 전략 및 입시 컨설팅'
  },
  {
    id: 'teacher-sarah-j',
    name: 'Sarah Jenkins',
    role: 'Head Native Teacher',
    bio: '밝은 에너지와 세심한 지도로 아이들이 영어로 말하는 즐거움을 알게 해줍니다. 창의적인 수업 방식을 통해 학생들의 적극적인 참여를 이끌어냅니다.',
    imageKey: 'TEACHER_2',
    qualifications: [
      'University of California, Berkeley 졸업',
      'CELTA (Certificate in English Language Teaching to Adults)',
      '국제 영어 교육 자격증 보유'
    ],
    specialty: '유치/초등 회화 및 발음 교정'
  },
  {
    id: 'teacher-kim-ms',
    name: '김민수',
    role: '초등부 주임 교사',
    bio: '기초가 부족한 학생부터 심화 학습이 필요한 학생까지, 단계별 맞춤 지도로 성적 향상과 실력 증명을 동시에 이루어냅니다.',
    imageKey: 'TEACHER_3',
    qualifications: [
      '연세대학교 영어영문학과 졸업',
      'TESOL 자격증 보유',
      'EBS 교육 방송 외부 자문 위원'
    ],
    specialty: '초등 고학년 문법 및 독해 심화'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'testi-1',
    author: '이지영',
    relation: '유치부 학부모',
    targetProgram: 'Thierry Kids 파닉스',
    content: '영어를 무서워하던 아이가 이제는 집에서도 혼자 영어 노래를 불러요. 선생님들이 아이 눈높이에서 너무 잘 놀아주셔서 학원 가는 날만 기다립니다.',
    rating: 5,
    date: '2026-01-15'
  },
  {
    id: 'testi-2',
    author: '박준호',
    relation: '초등부 5학년 학생',
    targetProgram: '초등 인텐시브 코어',
    content: '전에는 영어 문장을 만드는 게 어려웠는데, 티에리에서 토론 수업을 하면서 제 생각을 영어로 말하는 게 자신 있어졌어요. 에세이 첨삭도 정말 도움이 많이 돼요!',
    rating: 5,
    date: '2026-01-20'
  },
  {
    id: 'testi-3',
    author: '최미숙',
    relation: '중등부 학부모',
    targetProgram: '중등 아카데믹 마스터',
    content: '이번 기말고사에서 영어를 만점 받았어요. 학교별 기출 분석이 정말 꼼꼼해서 믿고 맡길 수 있습니다. 고등학교 입시 상담까지 해주셔서 든든해요.',
    rating: 5,
    date: '2026-01-25'
  }
];
