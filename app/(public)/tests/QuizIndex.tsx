'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { getCourses } from '@/lib/courses';
import type { QuizIds } from '@/lib/tests';
import PageSection from '../../components/PageSection';
import { quizPath } from '@/lib/seo';
import { useLanguage } from '../../components/LanguageContext';

export default function TestsPage({ quizIds }: { quizIds: QuizIds }) {
  const { language, t } = useLanguage();
  const courses = getCourses(language);
  const reduceMotion = useReducedMotion();

  const coursesWithTests = courses.filter((course) => quizIds[language].includes(course.id));

  return (
    <div className="bg-white min-h-screen">
      <PageSection variant="white" animate={false}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coursesWithTests.map((course) => {
            const CardWrapper = reduceMotion ? 'div' : motion.div;
            const motionProps = reduceMotion
              ? {}
              : { whileHover: { y: -4 }, transition: { duration: 0.25 } };

            return (
              <CardWrapper key={course.id} {...motionProps}>
                <Link
                  href={quizPath(course.id, language)}
                  className="card card-hover overflow-hidden group block h-full"
                >
                  <div className="relative aspect-[4/3] bg-surface-cream overflow-hidden">
                    <Image
                      fill
                      sizes="(min-width: 1280px) 395px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      src={course.thumbnail}
                      alt=""
                      className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 md:p-5">
                    <h3 className="font-bold text-base md:text-lg mb-2 text-text-body group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    {course.description && (
                      <p className="text-text-muted text-sm line-clamp-2 mb-4">{course.description}</p>
                    )}
                    <div className="flex justify-between items-center text-sm">
                      <span className="rounded-full bg-surface-cream text-primary px-3 py-1 text-xs font-semibold">
                        {course.level}
                      </span>
                      <span className="text-text-muted text-xs">{t('quizzes.questions')}</span>
                    </div>
                  </div>
                </Link>
              </CardWrapper>
            );
          })}
        </div>
      </PageSection>
    </div>
  );
}
