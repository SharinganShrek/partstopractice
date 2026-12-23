'use client';

import Link from 'next/link';
import type { Course } from '@/lib/courses';
import type { Question } from '@/lib/tests';
import TestQuestionCard from '../../../components/TestQuestionCard';
import PageSection from '../../../components/PageSection';
import { useLanguage } from '../../../components/LanguageContext';
import type { SupportedLanguage } from '@/lib/i18n/config';

interface QuizRunnerProps {
  contentLang: SupportedLanguage;
  course: Course;
  questions: Question[];
}

export default function QuizRunner({ contentLang, course, questions }: QuizRunnerProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen">
      <PageSection variant="cream" animate={false}>
        <Link
          href="/tests"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold mb-6 text-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('quizzes.backToQuizzes')}
        </Link>
        <h1 lang={contentLang} className="font-display text-2xl md:text-3xl font-bold text-text-body">{course.title}</h1>
        <p className="text-sm text-text-muted mt-1">{t('quizzes.practiceQuiz')}</p>
        {course.description && (
          <p lang={contentLang} className="text-text-muted text-base leading-relaxed max-w-3xl mt-4">{course.description}</p>
        )}
        <p className="text-text-muted mb-8 mt-4">{t('quizzes.instruction')}</p>
        <div className="space-y-4">
          {questions.map((q, index) => (
            <TestQuestionCard key={index} question={q} index={index} contentLang={contentLang} />
          ))}
        </div>
      </PageSection>
    </div>
  );
}
