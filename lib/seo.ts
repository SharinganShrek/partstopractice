import type { Metadata } from 'next';
import { courseMetaDescription } from './course-copy';
import { getCourseById, type Course } from './courses';
import { DEFAULT_LANGUAGE, LANGUAGES, type SupportedLanguage } from './i18n/config';
import translations from './i18n/translations';

export const SITE_URL = 'https://first.partstopractice.org';
export const SITE_NAME = 'FIRST Parts to Practice';

export const HOME_TITLE = 'FIRST Robotics Lessons for FLL, FTC and FRC | Khan Academy Türkçe';

export const HOME_DESCRIPTION = translations[DEFAULT_LANGUAGE]['hero.description'];

const indexSections = {
  '/': 'hero',
  '/courses': 'courses',
  '/tests': 'quizzes',
  '/submit': 'submit',
} as const;

export function indexPageCopy(path: keyof typeof indexSections, lang: SupportedLanguage) {
  const section = indexSections[path];
  const copy = translations[lang];
  const title = path === '/' ? HOME_TITLE : `${copy[`${section}.title`]} | ${SITE_NAME}`;
  return {
    title: path === '/' && lang !== 'en' ? `${copy['courses.title']} | ${SITE_NAME}` : title,
    description: copy[`${section}.description`],
  };
}

export function indexPageMetadata(path: keyof typeof indexSections): Metadata {
  const { title, description } = indexPageCopy(path, DEFAULT_LANGUAGE);
  return pageMetadata({ title, absoluteTitle: title, description, path, lang: DEFAULT_LANGUAGE });
}

export const DEFAULT_KEYWORDS = [
  'Khan Academy',
  'Khan Academy Türkçe',
  'FIRST',
  'FIRST Robotics',
  'FTC',
  'FIRST Tech Challenge',
  'FRC',
  'FIRST Robotics Competition',
  'FLL',
  'FIRST LEGO League',
  'robotik ders',
  'FTC ders',
  'FRC ders',
  'FLL ders',
  'FIRST dersleri',
  'IMC 4191',
  'Parts to Practice',
];

const LANG_SET = new Set<string>(LANGUAGES.map((language) => language.code));

export function parseContentLang(value: string | string[] | undefined): SupportedLanguage {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw && LANG_SET.has(raw)) return raw as SupportedLanguage;
  return DEFAULT_LANGUAGE;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function coursePath(id: number, lang: SupportedLanguage): string {
  return `/courses/${id}?contentLang=${lang}`;
}

export function quizPath(id: number, lang: SupportedLanguage): string {
  return `/tests/${id}?contentLang=${lang}`;
}

export const privateRobots: Metadata['robots'] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: { index: false, follow: false },
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: string;
  lang?: SupportedLanguage;
  keywords?: string[];
  languages?: Record<string, string>;
};

export function pageMetadata(options: PageMetadataOptions): Metadata {
  const url = absoluteUrl(options.path);
  const socialTitle = options.absoluteTitle ?? `${options.title} | ${SITE_NAME}`;
  const locale = options.lang === 'tr' ? 'tr_TR' : 'en_US';

  return {
    title: options.absoluteTitle ? { absolute: options.absoluteTitle } : options.title,
    description: options.description,
    keywords: options.keywords ?? DEFAULT_KEYWORDS,
    alternates: {
      canonical: url,
      languages: options.languages,
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description: options.description,
      locale,
    },
    twitter: {
      card: 'summary',
      title: socialTitle,
      description: options.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

function courseLanguages(id: number): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const language of LANGUAGES) {
    if (getCourseById(id, language.code)) {
      languages[language.code] = absoluteUrl(coursePath(id, language.code));
    }
  }
  languages['x-default'] = languages.en ?? languages.tr;
  return languages;
}

function quizLanguages(id: number): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const language of LANGUAGES) {
    if (getCourseById(id, language.code)) {
      languages[language.code] = absoluteUrl(quizPath(id, language.code));
    }
  }
  languages['x-default'] = languages.en ?? languages.tr;
  return languages;
}

export function coursePageMetadata(course: Course, lang: SupportedLanguage): Metadata {
  return pageMetadata({
    title: course.title,
    description: courseMetaDescription(course.id, lang),
    path: coursePath(course.id, lang),
    lang,
    languages: courseLanguages(course.id),
    keywords: [...DEFAULT_KEYWORDS, course.title],
  });
}

export function quizPageMetadata(course: Course, lang: SupportedLanguage): Metadata {
  const title = lang === 'tr' ? `${course.title} quizi` : `${course.title} quiz`;
  return pageMetadata({
    title,
    description: courseMetaDescription(course.id, lang),
    path: quizPath(course.id, lang),
    lang,
    languages: quizLanguages(course.id),
    keywords: [...DEFAULT_KEYWORDS, `${course.title} quiz`],
  });
}

export function siteJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': orgId,
        name: SITE_NAME,
        url: SITE_URL,
        email: 'team4191@gmail.com',
        description: HOME_DESCRIPTION,
        knowsAbout: [
          'FIRST',
          'FIRST Tech Challenge',
          'FTC',
          'FIRST Robotics Competition',
          'FRC',
          'FIRST LEGO League',
          'FLL',
          'Khan Academy Türkçe',
        ],
        sameAs: [
          'https://www.youtube.com/@FIRSTPartstoPractice',
          'https://www.chiefdelphi.com/t/first-parts-to-practice-a-global-collaboration-for-education-khan-academy-team-4191-13-languages/517747',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: HOME_DESCRIPTION,
        inLanguage: LANGUAGES.map((language) => language.code),
        publisher: { '@id': orgId },
      },
    ],
  };
}

export function courseJsonLd(course: Course, lang: SupportedLanguage) {
  const pageUrl = absoluteUrl(coursePath(course.id, lang));
  const description = courseMetaDescription(course.id, lang);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'FIRST Parts to Practice', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: translations[lang]['nav.courses'], item: `${SITE_URL}/courses` },
        { '@type': 'ListItem', position: 3, name: course.title, item: pageUrl },
      ],
    },
    {
      '@type': 'Course',
      name: course.title,
      description,
      url: pageUrl,
      inLanguage: lang,
      provider: { '@id': `${SITE_URL}/#organization` },
      isAccessibleForFree: true,
      educationalLevel: course.level,
      teaches: description,
    },
  ];

  if (course.youtubeId) {
    graph.push({
      '@type': 'VideoObject',
      name: course.title,
      description,
      thumbnailUrl: absoluteUrl(course.thumbnail),
      embedUrl: `https://www.youtube.com/embed/${course.youtubeId}`,
      contentUrl: `https://www.youtube.com/watch?v=${course.youtubeId}`,
      inLanguage: lang,
      url: pageUrl,
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function programListJsonLd() {
  const items = [1, 2, 3, 6].map((id) => ({
    name: getCourseById(id, DEFAULT_LANGUAGE)?.title,
    path: coursePath(id, DEFAULT_LANGUAGE),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: translations[DEFAULT_LANGUAGE]['guide.title'],
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
