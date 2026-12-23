import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/lib/courses';
import { getTestByCourseId } from '@/lib/tests';
import { parseContentLang, quizPageMetadata } from '@/lib/seo';
import QuizRunner from './QuizRunner';

type QuizProps = {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ contentLang?: string | string[] }>;
};

export async function generateMetadata({ params, searchParams }: QuizProps): Promise<Metadata> {
  const { courseId } = await params;
  const query = await searchParams;
  const contentLang = parseContentLang(query.contentLang);
  const course = getCourseById(courseId, contentLang);
  const questions = course ? getTestByCourseId(course.id, contentLang) : undefined;
  if (!course || !questions?.length) {
    return { title: contentLang === 'tr' ? 'Quiz bulunamadı' : 'Quiz not found', robots: { index: false, follow: false } };
  }
  return quizPageMetadata(course, contentLang);
}

export default async function Page({ params, searchParams }: QuizProps) {
  const { courseId } = await params;
  const query = await searchParams;
  const contentLang = parseContentLang(query.contentLang);
  const course = getCourseById(courseId, contentLang);
  const questions = course ? getTestByCourseId(course.id, contentLang) : undefined;
  if (!course || !questions?.length) notFound();

  return (
    <QuizRunner
      key={`${contentLang}-${course.id}`}
      contentLang={contentLang}
      course={course}
      questions={questions}
    />
  );
}
