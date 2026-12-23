'use client';

import Link from 'next/link';
import { getCourses } from '@/lib/courses';
import { coursePath } from '@/lib/seo';
import { useLanguage } from './LanguageContext';

export default function CatalogIntro({ kind }: { kind: 'courses' | 'quizzes' | 'submit' }) {
  const { language, t } = useLanguage();

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-10">
        <p className="text-sm font-semibold text-primary mb-3">{t('hero.subtitle')}</p>
        <div className="section-heading-bar mb-4" />
        <h1 className="font-display text-3xl md:text-4xl font-bold text-text-body leading-tight max-w-3xl">
          {t(`${kind}.title`)}
        </h1>
        <p className="mt-4 text-base md:text-lg text-text-muted leading-relaxed max-w-3xl">
          {t(`${kind}.description`)}
        </p>
        {kind === 'courses' && (
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            {getCourses(language).filter(({ id }) => [2, 3, 6].includes(id)).map((course) => (
              <Link
                key={course.id}
                href={coursePath(course.id, language)}
                className="text-primary hover:text-primary-dark"
              >
                {course.title}
              </Link>
            ))}
            <Link href="/tests" className="text-primary hover:text-primary-dark">
              {t('nav.quizzes')}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
