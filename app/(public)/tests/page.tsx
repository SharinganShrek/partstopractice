import type { Metadata } from 'next';
import CatalogIntro from '../../components/CatalogIntro';
import QuizIndex from './QuizIndex';
import { getQuizIds } from '@/lib/tests';
import { indexPageMetadata } from '@/lib/seo';

export const metadata: Metadata = indexPageMetadata('/tests');

export default function Page() {
  return (
    <>
      <CatalogIntro kind="quizzes" />
      <QuizIndex quizIds={getQuizIds()} />
    </>
  );
}
