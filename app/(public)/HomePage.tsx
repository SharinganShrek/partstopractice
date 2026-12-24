import HomeHero from '../components/HomeHero';
import StatsStrip from '../components/StatsStrip';
import ProgramGuide from '../components/ProgramGuide';
import CoursesBrowser from './courses/CoursesBrowser';
import { getQuizIds } from '@/lib/tests';

export default function Home() {
  return (
    <div className="bg-white min-h-screen -mt-[var(--nav-height)]">
      <HomeHero />
      <div className="max-md:flex max-md:flex-col-reverse max-md:[reading-flow:flex-visual]">
        <div>
          <StatsStrip />
          <ProgramGuide />
        </div>
        <CoursesBrowser onHomePage quizIds={getQuizIds()} />
      </div>
    </div>
  );
}
