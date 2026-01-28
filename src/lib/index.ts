export const ROUTES = {
  HOME: '/',
  PROGRAMS: '/programs',
  TEACHERS: '/teachers',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

export type StudentLevel = 'Kindergarten' | 'Elementary' | 'Middle';

export interface SchoolProgram {
  id: string;
  title: string;
  target: StudentLevel;
  targetKr: string;
  description: string;
  shortDescription: string;
  features: string[];
  imageKey: string;
  iconName: string;
  schedule?: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageKey: string;
  qualifications: string[];
  specialty: string;
}

export interface Testimonial {
  id: string;
  author: string;
  relation: string;
  targetProgram: string;
  content: string;
  rating: number;
  date: string;
}

export const SCHOOL_INFO = {
  name: '티에리어학원',
  englishName: 'Thierry Language School',
  address: '서울특별시 강남구 대치동 학원가빌딩 4층',
  phone: '02-1234-5678',
  email: 'info@thierry-edu.com',
  businessHours: {
    weekdays: '13:00 - 22:00',
    weekends: '10:00 - 18:00',
    closed: '공휴일 휴무',
  },
  social: {
    instagram: 'thierry_language',
    blog: 'naver.com/thierry_edu',
    youtube: 'thierry_tv',
  },
} as const;