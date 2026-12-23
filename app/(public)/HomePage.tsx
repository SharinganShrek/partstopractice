import HomeHero from '../components/HomeHero';
import StatsStrip from '../components/StatsStrip';
import ProgramGuide from '../components/ProgramGuide';
import CoursesBrowser from './courses/CoursesBrowser';
import { getQuizIds } from '@/lib/tests';

export default function Home() {
  return (
    <div className="bg-white min-h-screen -mt-[var(--nav-height)]">
      <HomeHero />
      <StatsStrip />
      <ProgramGuide />
      <CoursesBrowser onHomePage quizIds={getQuizIds()} />
    </div>
  );
}
