import type { Metadata } from 'next';
import CatalogIntro from '../../components/CatalogIntro';
import SubmitView from './SubmitView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'FIRST ders videosu gönder',
  description:
    'FTC, FRC veya FLL eğitim videonuzu FIRST Parts to Practice’e gönderin. Khan Academy Türkiye ve IMC#4191 derslerine eklenmeden önce incelenir.',
  path: '/submit',
  lang: 'tr',
});

export default function Page() {
  return (
    <>
      <CatalogIntro kind="submit" />
      <SubmitView />
    </>
  );
}
