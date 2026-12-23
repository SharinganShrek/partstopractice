'use client';

import { useState } from 'react';
import { getCoursesForVideoFilter, type VideoContentFilter } from '@/lib/courses';
import type { QuizIds } from '@/lib/tests';
import { getLanguageInfo, type SupportedLanguage } from '@/lib/i18n/config';
import CourseCard from '../../components/CourseCard';
import PageSection from '../../components/PageSection';
import SectionHeading from '../../components/SectionHeading';
import VideoTagFilter, { type VideoTag } from '../../components/VideoTagFilter';
import VideoLanguageFilter from '../../components/VideoLanguageFilter';
import { useLanguage } from '../../components/LanguageContext';

export default function CoursesBrowser({ onHomePage = false, quizIds }: { onHomePage?: boolean; quizIds: QuizIds }) {
  const { language, selectionId, t } = useLanguage();

  return (
    <PageSection variant={onHomePage ? 'white' : 'cream'} animate={false}>
      {onHomePage && <SectionHeading title={t('courses.title')} subtitle={t('courses.description')} />}
      {/* A header choice, including reselecting the current language, clears both local filters. */}
      <VideoCatalog key={`${language}-${selectionId}`} initialLanguage={language} quizIds={quizIds} />
    </PageSection>
  );
}

function VideoCatalog({ initialLanguage, quizIds }: { initialLanguage: SupportedLanguage; quizIds: QuizIds }) {
  const { t } = useLanguage();
  const [langFilter, setLangFilter] = useState<VideoContentFilter>(initialLanguage);
  const [tagFilter, setTagFilter] = useState<VideoTag>('all');

  const courses = getCoursesForVideoFilter(langFilter).filter(
    (course) => tagFilter === 'all' || course.tags?.includes(tagFilter)
  );

  function changeVideoLanguage(value: VideoContentFilter) {
    setLangFilter(value);
    setTagFilter('all');
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-8">
        <VideoLanguageFilter value={langFilter} onChange={changeVideoLanguage} />
        <VideoTagFilter value={tagFilter} onChange={setTagFilter} />
      </div>
      <h3 className="font-display text-2xl font-bold text-text-body mb-6" aria-live="polite" aria-atomic="true">
        {langFilter === 'all' ? t('videos.listHeadingAll') : (
          <><bdi lang={langFilter}>{getLanguageInfo(langFilter).name}</bdi> {t('videos.videosLabel')}</>
        )}
        {tagFilter !== 'all' && ` · ${tagFilter.toUpperCase()}`} ({courses.length})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={`${course.contentLang}-${course.id}`}
            course={course}
            hasQuiz={quizIds[course.contentLang].includes(course.id)}
            showLangFlag={langFilter === 'all'}
          />
        ))}
      </div>
    </>
  );
}
