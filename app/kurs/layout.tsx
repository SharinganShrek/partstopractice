import type { Metadata } from 'next';
import KursShell from './KursShell';
import { privateRobots } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Yaz Kursu',
  robots: privateRobots,
};

export default function KursLayout({ children }: { children: React.ReactNode }) {
  return <KursShell>{children}</KursShell>;
}
