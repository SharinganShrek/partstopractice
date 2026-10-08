import type { MetadataRoute } from 'next';
import { getCourses } from '@/lib/courses';
import { LANGUAGES } from '@/lib/i18n/config';
import { getTestByCourseId } from '@/lib/tests';
import { absoluteUrl, coursePath, quizPath } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/courses'), lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/tests'), lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: absoluteUrl('/submit'), lastModified, changeFrequency: 'monthly', priority: 0.4 },
  ];

  const lessons: MetadataRoute.Sitemap = [];

  for (const language of LANGUAGES) {
    for (const course of getCourses(language.code)) {
      if (!course.youtubeId) continue;
      lessons.push({
        url: absoluteUrl(coursePath(course.id, language.code)),
        lastModified,
        changeFrequency: 'monthly',
        priority: language.code === 'tr' ? 0.8 : 0.6,
      });

      const questions = getTestByCourseId(course.id, language.code);
      if (questions && questions.length > 0) {
        lessons.push({
          url: absoluteUrl(quizPath(course.id, language.code)),
          lastModified,
          changeFrequency: 'monthly',
          priority: 0.5,
        });
      }
    }
  }

  return [...staticPages, ...lessons];
}
