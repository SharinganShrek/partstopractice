import type { Metadata } from 'next';
import CatalogIntro from '../../components/CatalogIntro';
import QuizIndex from './QuizIndex';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'FIRST, FTC ve FRC ders quizleri',
  description:
    'FIRST, FTC, FRC ve FLL ders quizleri. Khan Academy Türkiye ve IMC#4191 video derslerinden sonra kısa alıştırmalar.',
  path: '/tests',
  lang: 'tr',
});

export default function Page() {
  return (
    <>
      <CatalogIntro kind="quizzes" />
      <QuizIndex />
    </>
  );
}
