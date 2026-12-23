'use client';

import Link from 'next/link';
import { getCourses } from '@/lib/courses';
import { coursePath } from '@/lib/seo';
import { useLanguage } from './LanguageContext';

const programs: Record<number, string> = { 1: 'FIRST', 2: 'FLL', 3: 'FTC', 6: 'FRC' };

export default function ProgramGuide() {
  const { language, t } = useLanguage();
  const courses = getCourses(language);

  return (
    <section id="programlar" className="bg-surface-cream py-16 md:py-24 scroll-mt-[var(--nav-height)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <p className="text-sm font-semibold text-primary mb-3">{t('hero.subtitle')}</p>
        <div className="section-heading-bar mb-4" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-text-body leading-tight max-w-3xl">
          {t('guide.title')}
        </h2>
        <p className="mt-4 text-base md:text-lg text-text-muted leading-relaxed max-w-3xl">
          {t('guide.description')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {courses.filter(({ id }) => programs[id]).map((course) => (
            <Link key={course.id} href={coursePath(course.id, language)} className="card card-hover p-6 block">
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{programs[course.id]}</p>
              <h3 className="font-display text-2xl font-bold text-text-body mb-3">{course.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{course.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          {courses.filter(({ id }) => [4, 5, 9, 10].includes(id)).map((course) => (
            <Link key={course.id} href={coursePath(course.id, language)} className="text-primary hover:text-primary-dark">
              {course.title}
            </Link>
          ))}
          <Link href="/courses" className="text-primary hover:text-primary-dark">{t('footer.allCourses')}</Link>
          <Link href="/tests" className="text-primary hover:text-primary-dark">{t('nav.quizzes')}</Link>
        </div>
      </div>
    </section>
  );
}
