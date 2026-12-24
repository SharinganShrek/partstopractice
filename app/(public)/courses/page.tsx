import type { Metadata } from 'next';
import CatalogIntro from '../../components/CatalogIntro';
import CoursesBrowser from './CoursesBrowser';
import { getQuizIds } from '@/lib/tests';
import { indexPageMetadata } from '@/lib/seo';

export const metadata: Metadata = indexPageMetadata('/courses');

export default function Page() {
  return (
    <>
      <CatalogIntro kind="courses" />
      <CoursesBrowser quizIds={getQuizIds()} />
    </>
  );
}
