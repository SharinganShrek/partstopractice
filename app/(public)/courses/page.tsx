import type { Metadata } from 'next';
import CatalogIntro from '../../components/CatalogIntro';
import CoursesBrowser from './CoursesBrowser';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'FIRST, FTC, FRC ve FLL dersleri',
  description:
    'Khan Academy Türkiye ve IMC#4191 ile ücretsiz FIRST dersleri. FTC, FRC ve FLL video anlatımları 13 dilde; her dersten quiz’e geçilir.',
  path: '/courses',
  lang: 'tr',
});

export default function Page() {
  return (
    <>
      <CatalogIntro kind="courses" />
      <CoursesBrowser />
    </>
  );
}
