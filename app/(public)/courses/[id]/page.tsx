import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '../../../components/JsonLd';
import { getCourseById } from '@/lib/courses';
import { getTestByCourseId } from '@/lib/tests';
import { courseJsonLd, coursePageMetadata, parseContentLang } from '@/lib/seo';
import CourseLesson from './CourseLesson';

type LessonProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ contentLang?: string | string[] }>;
};

export async function generateMetadata({ params, searchParams }: LessonProps): Promise<Metadata> {
  const { id } = await params;
  const query = await searchParams;
  const contentLang = parseContentLang(query.contentLang);
  const course = getCourseById(id, contentLang);
  if (!course) {
    return { title: contentLang === 'tr' ? 'Ders bulunamadı' : 'Lesson not found', robots: { index: false, follow: false } };
  }
  return coursePageMetadata(course, contentLang);
}

export default async function Page({ params, searchParams }: LessonProps) {
  const { id } = await params;
  const query = await searchParams;
  const contentLang = parseContentLang(query.contentLang);
  const course = getCourseById(id, contentLang);
  if (!course) notFound();

  return (
    <>
      <JsonLd data={courseJsonLd(course, contentLang)} />
      <CourseLesson
        key={`${contentLang}-${course.id}`}
        course={course}
        contentLang={contentLang}
        questions={getTestByCourseId(course.id, contentLang)}
      />
    </>
  );
}
