import type { Metadata } from 'next';
import HomePage from './HomePage';
import ProgramGuide from '../components/ProgramGuide';
import JsonLd from '../components/JsonLd';
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata, programListJsonLd } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  absoluteTitle: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
  lang: 'tr',
});

export default function Page() {
  return (
    <>
      <JsonLd data={programListJsonLd()} />
      <HomePage guide={<ProgramGuide />} />
    </>
  );
}
