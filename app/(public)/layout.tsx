import Header from '../components/Header';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { siteJsonLd } from '@/lib/seo';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={siteJsonLd()} />
      <Header />
      <main className="flex-1 pt-[var(--nav-height)]">{children}</main>
      <Footer />
    </>
  );
}
