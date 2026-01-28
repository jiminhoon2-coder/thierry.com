import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  GraduationCap, 
  Users, 
  Star, 
  Quote, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  SchoolProgram, 
  Teacher, 
  Testimonial, 
  ROUTES 
} from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// --- Program Card Component ---

interface ProgramCardProps {
  program: SchoolProgram;
  className?: string;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ program, className }) => {
  const getTargetColor = (target: string) => {
    switch (target) {
      case 'Kindergarten': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Elementary': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Middle': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn("h-full", className)}
    >
      <Card className="overflow-hidden h-full flex flex-col border-border shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-video relative overflow-hidden">
          <img 
            src={(IMAGES as any)[program.imageKey] || IMAGES.CLASSROOM_1}
            alt={program.title}
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
          />
          <Badge className={cn("absolute top-4 right-4 font-medium", getTargetColor(program.target))}>
            {program.targetKr}
          </Badge>
        </div>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-primary mb-2">
             <BookOpen className="w-4 h-4" />
             <span className="text-xs font-semibold tracking-wider uppercase">{program.target} Course</span>
          </div>
          <CardTitle className="text-xl font-bold text-foreground">{program.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
            {program.shortDescription}
          </p>
          <ul className="mt-4 space-y-2">
            {program.features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-xs text-foreground/80 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="pt-2">
          <Button asChild variant="ghost" className="w-full group hover:bg-primary/5 text-primary hover:text-primary">
            <Link to={ROUTES.PROGRAMS} className="flex items-center justify-center gap-2">
              자세히 보기
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

// --- Teacher Card Component ---

interface TeacherCardProps {
  teacher: Teacher;
  className?: string;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({ teacher, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("group", className)}
    >
      <div className="relative bg-card rounded-2xl border border-border overflow-hidden p-6 text-center hover:border-primary/30 transition-colors shadow-sm">
        <div className="relative w-32 h-32 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" />
          <img 
            src={(IMAGES as any)[teacher.imageKey] || IMAGES.TEACHER_1}
            alt={teacher.name}
            className="w-full h-full rounded-full object-cover border-4 border-background shadow-lg"
          />
          <div className="absolute -bottom-2 right-0 bg-accent text-white p-1.5 rounded-full shadow-md">
             <GraduationCap className="w-4 h-4" />
          </div>
        </div>
        
        <div className="space-y-2">
          <Badge variant="secondary" className="mb-1">{teacher.role}</Badge>
          <h3 className="text-lg font-bold text-foreground">{teacher.name}</h3>
          <p className="text-primary font-medium text-sm">{teacher.specialty}</p>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex flex-wrap justify-center gap-2">
            {teacher.qualifications.map((qual, idx) => (
              <span key={idx} className="text-[11px] px-2 py-1 bg-muted text-muted-foreground rounded-md font-medium">
                {qual}
              </span>
            ))}
          </div>
        </div>
        
        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none" />
      </div>
    </motion.div>
  );
};

// --- Testimonial Card Component ---

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, className }) => {
  return (
    <Card className={cn("h-full border-border/60 bg-card/50 backdrop-blur-sm relative overflow-hidden", className)}>
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Quote className="w-24 h-24 text-primary" />
      </div>
      <CardHeader className="pb-2">
        <div className="flex gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={cn("w-4 h-4", i < testimonial.rating ? "fill-accent text-accent" : "text-muted fill-muted")} 
            />
          ))}
        </div>
        <CardDescription className="text-primary font-semibold text-xs uppercase tracking-widest">
          {testimonial.targetProgram}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-foreground/90 italic leading-relaxed relative z-10">
          "{testimonial.content}"
        </p>
      </CardContent>
      <CardFooter className="flex flex-col items-start pt-4 border-t border-border/40">
        <div className="font-bold text-sm text-foreground">{testimonial.author}</div>
        <div className="text-xs text-muted-foreground">{testimonial.relation} | {testimonial.date}</div>
      </CardFooter>
    </Card>
  );
};
