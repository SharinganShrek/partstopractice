import type { Metadata } from 'next';
import CatalogIntro from '../../components/CatalogIntro';
import SubmitView from './SubmitView';
import { indexPageMetadata } from '@/lib/seo';

export const metadata: Metadata = indexPageMetadata('/submit');

export default function Page() {
  return (
    <>
      <CatalogIntro kind="submit" />
      <SubmitView />
    </>
  );
}
