import type { Metadata } from 'next';
import HomePage from './HomePage';
import JsonLd from '../components/JsonLd';
import { indexPageMetadata, programListJsonLd } from '@/lib/seo';

export const metadata: Metadata = indexPageMetadata('/');

export default function Page() {
  return (
    <>
      <JsonLd data={programListJsonLd()} />
      <HomePage />
    </>
  );
}
