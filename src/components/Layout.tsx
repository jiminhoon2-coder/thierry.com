import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, Clock, ChevronRight } from 'lucide-react';
import { SiInstagram, SiYoutube, SiNaver } from 'react-icons/si';
import { ROUTES, SCHOOL_INFO } from '@/lib/index';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: '홈', path: ROUTES.HOME },
    { name: '교육 프로그램', path: ROUTES.PROGRAMS },
    { name: '강사진', path: ROUTES.TEACHERS },
    { name: '학원 소개', path: ROUTES.ABOUT },
    { name: '상담 및 문의', path: ROUTES.CONTACT },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-border py-3 shadow-sm'
          : 'bg-transparent border-transparent py-5'
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to={ROUTES.HOME} className="flex flex-col">
          <span className="text-xl md:text-2xl font-bold text-primary tracking-tight leading-none">
            {SCHOOL_INFO.name}
          </span>
          <span className="text-[10px] md:text-xs text-muted-foreground font-medium uppercase tracking-widest">
            {SCHOOL_INFO.englishName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors hover:text-primary relative py-2',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link to={ROUTES.CONTACT}>입학 상담하기</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground hover:bg-accent rounded-md transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="메뉴 열기"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'text-lg font-semibold py-2 transition-colors border-l-4 pl-4',
                      isActive ? 'text-primary border-primary bg-primary/5' : 'text-muted-foreground border-transparent'
                    )
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="pt-4">
                <Button asChild className="w-full justify-center">
                  <Link to={ROUTES.CONTACT}>입학 상담 신청</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => {
  const currentYear = 2026;

  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Branding */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-1">{SCHOOL_INFO.name}</h2>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">{SCHOOL_INFO.englishName}</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              미래를 선도하는 글로벌 리더를 양성하는 티에리어학원입니다. 
              최고의 강사진과 체계적인 커리큘럼으로 학생들의 꿈을 응원합니다.
            </p>
            <div className="flex space-x-4">
              <a
                href={`https://instagram.com/${SCHOOL_INFO.social.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <SiInstagram size={18} />
              </a>
              <a
                href={`https://blog.naver.com/${SCHOOL_INFO.social.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <SiNaver size={16} />
              </a>
              <a
                href={`https://youtube.com/${SCHOOL_INFO.social.youtube}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <SiYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <span className="w-1 h-4 bg-primary mr-2 rounded-full" />
              주요 서비스
            </h3>
            <ul className="space-y-4">
              {['교육 프로그램', '강사진 소개', '학원 소식', '입학 안내', '오시는 길'].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center group"
                  >
                    <ChevronRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <span className="w-1 h-4 bg-primary mr-2 rounded-full" />
              연락처
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <MapPin size={18} className="mr-3 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground leading-snug group-hover:text-foreground transition-colors">
                  {SCHOOL_INFO.address}
                </span>
              </li>
              <li className="flex items-center group">
                <Phone size={18} className="mr-3 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {SCHOOL_INFO.phone}
                </span>
              </li>
              <li className="flex items-center group">
                <Mail size={18} className="mr-3 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {SCHOOL_INFO.email}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Business Hours */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <span className="w-1 h-4 bg-primary mr-2 rounded-full" />
              운영 시간
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center text-sm">
                <Clock size={18} className="mr-3 text-primary shrink-0" />
                <div>
                  <p className="text-foreground font-medium">평일</p>
                  <p className="text-muted-foreground">{SCHOOL_INFO.businessHours.weekdays}</p>
                </div>
              </li>
              <li className="flex items-center text-sm pl-[30px]">
                <div>
                  <p className="text-foreground font-medium">주말</p>
                  <p className="text-muted-foreground">{SCHOOL_INFO.businessHours.weekends}</p>
                </div>
              </li>
              <li className="text-sm text-destructive font-medium pl-[30px]">
                {SCHOOL_INFO.businessHours.closed}
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-border/50 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} {SCHOOL_INFO.name}. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="#" className="hover:text-primary transition-colors">이용약관</Link>
            <Link to="#" className="hover:text-primary transition-colors font-semibold">개인정보처리방침</Link>
            <Link to="#" className="hover:text-primary transition-colors">영상정보처리기기 운영/관리 방침</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
