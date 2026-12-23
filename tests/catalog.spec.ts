import { expect, test, type Page } from '@playwright/test';
import { LANGUAGES, type SupportedLanguage } from '../lib/i18n/config';
import { getCourses, getCoursesForVideoFilter } from '../lib/courses';

const cards = 'main .grid .card a[href^="/courses/"]';
const quizLinks = 'main .grid a[href^="/tests/"]';

test.beforeEach(async ({ page }) => {
  // Keep analytics and embedded players offline during tests.
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.hostname !== '127.0.0.1' || url.pathname.startsWith('/_vercel/')) return route.abort();
    return route.continue();
  });
});

async function selectLanguage(page: Page, language: SupportedLanguage) {
  await expect(page.locator('html')).toHaveAttribute('dir', /ltr|rtl/);
  await page.locator('#language-selector-btn').click();
  await page.locator(`button[role="option"][lang="${language}"]`).click();
  await expect(page.locator('html')).toHaveAttribute('lang', language);
}

async function expectEnglish(page: Page) {
  await expect(page.locator('#video-lang-filter')).toHaveValue('en');
  await expect(page.getByRole('button', { name: 'All programs' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator(cards)).toHaveCount(6);
  await expect(page.locator(quizLinks)).toHaveCount(6);
  await expect(page.locator('a[href*="contentLang="]:not([href$="contentLang=en"])')).toHaveCount(0);
  await expect(page.locator('[aria-live="polite"]')).toContainText('6');
  await expect(page.locator('body')).not.toContainText(/Yaz Kursu|dersi|dersleri|Gönüllülük|Quizler|Başlangıç|Menü/i);
}

for (const path of ['/', '/courses']) {
  test(`${path} defaults to English and clears stale filters on either language change`, async ({ page }) => {
    await page.goto(path);
    await expectEnglish(page);
    const videos = page.locator('#video-lang-filter');
    const frc = page.locator('#video-tag-filter').getByText('FRC', { exact: true });
    await selectLanguage(page, 'tr');
    await expect(videos).toHaveValue('tr');
    await expect(page.locator(cards)).toHaveCount(10);
    await expect(page.locator(quizLinks)).toHaveCount(6);
    await page.reload();
    await expect(videos).toHaveValue('tr');
    await frc.click();
    await videos.selectOption('en');
    await expect(page.locator(cards)).toHaveCount(6);
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await frc.click();
    await selectLanguage(page, 'en');
    await expectEnglish(page);
    await frc.click();
    await expect(page.locator(cards)).toHaveCount(2);
    await videos.selectOption('all');
    await expect(page.locator(cards)).toHaveCount(getCoursesForVideoFilter('all').length);
    await frc.click();
    await videos.selectOption('en');
    await expectEnglish(page);
    await videos.selectOption('tr');
    await expect(page.locator(cards)).toHaveCount(10);
    await selectLanguage(page, 'en');
    await expectEnglish(page);
    await page.reload();
    await expectEnglish(page);
  });
}

test('the homepage puts the catalog directly below the hero only on mobile', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#video-lang-filter')).toHaveCount(1);
  for (const width of [375, 767, 768, 1366]) {
    await page.setViewportSize({ width, height: 812 });
    const order = await page.locator('main section').evaluateAll(sections =>
      sections.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
        .map(section => {
          if (section.querySelector('h1')) return 'hero';
          if (section.querySelector('#video-lang-filter')) return 'catalog';
          if (section.querySelector('#stats-heading')) return 'stats';
          return section.id;
        })
    );
    expect(order).toEqual(width < 768
      ? ['hero', 'catalog', 'stats', 'programlar']
      : ['hero', 'stats', 'programlar', 'catalog']);
  }
});

test('guide, lesson, quiz and quiz index retain the correct language', async ({ page }) => {
  await page.goto('/');
  await selectLanguage(page, 'tr');
  await page.locator('#programlar a[href="/courses/1?contentLang=tr"]').click();
  await expect(page.locator('h1')).toHaveText(getCourses('tr')[0].title);
  await expect(page.locator('iframe')).toHaveAttribute('src', /hl=tr/);
  await selectLanguage(page, 'en');
  await expect(page).toHaveURL('/courses/1?contentLang=en');
  await expect(page.locator('h1')).toHaveText(getCourses('en')[0].title);
  await expect(page.locator('iframe')).toHaveAttribute('src', /TXdsr0oxWe8/);
  await expect(page.locator('main nav')).not.toContainText('dersi');
  await page.locator('main nav a[href^="/tests/"]').click();
  await expect(page).toHaveURL('/tests/1?contentLang=en');
  const answers = page.locator('main button');
  await expect(answers).toHaveCount(40);
  await answers.first().click();
  await expect(answers.first()).toBeDisabled();
  await selectLanguage(page, 'tr');
  await expect(page).toHaveURL('/tests/1?contentLang=tr');
  await expect(answers.first()).toBeEnabled();
  await page.locator('main a[href="/tests"]').click();
  await expect(page.locator(quizLinks)).toHaveCount(6);
  await expect(page.locator(quizLinks).first()).toHaveAttribute('href', '/tests/1?contentLang=tr');
  await selectLanguage(page, 'en');
  await expect(page.locator(quizLinks).first()).toHaveAttribute('href', '/tests/1?contentLang=en');
});

test('each English card opens its own video and ten questions', async ({ page }) => {
  await page.goto('/courses');
  const courses = getCourses('en');
  expect(new Set(courses.map(course => course.youtubeId)).size).toBe(6);
  for (const course of courses) {
    const lesson = page.locator(`${cards}[href="/courses/${course.id}?contentLang=en"]`);
    await expect(lesson).toContainText(course.title);
    await lesson.click();
    await expect(page.locator('h1')).toHaveText(course.title);
    await expect(page.locator('iframe')).toHaveAttribute('src', `https://www.youtube.com/embed/${course.youtubeId}?rel=0&hl=en`);
    await expect(page.locator('main button')).toHaveCount(40);
    await page.locator('main a[href="/courses"]').click();
    await expectEnglish(page);
  }
});

test('the mobile selector fits and updates the catalog in every language', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/courses');
  for (const { code, dir } of LANGUAGES) {
    await selectLanguage(page, code);
    await expect(page.locator('html')).toHaveAttribute('dir', dir);
    await expect(page.locator('#video-lang-filter')).toHaveValue(code);
    await expect(page.locator(cards)).toHaveCount(getCourses(code).length);
    await expect(page.locator(`${cards}:not([href$="contentLang=${code}"])`)).toHaveCount(0);
    await page.locator('#language-selector-btn').click();
    await expect(page.getByRole('listbox')).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Escape');
  }
  await selectLanguage(page, 'en');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Summer course (TR)' })).toBeVisible();
});

test('a Turkish-only workshop has no broken quiz or translation link', async ({ page }) => {
  await page.goto('/courses/9?contentLang=tr');
  await expect(page.locator('main a[href^="/tests/"]')).toHaveCount(0);
  await selectLanguage(page, 'en');
  await expect(page).toHaveURL('/courses');
  await expectEnglish(page);
});

test('an explicit video choice keeps the site language and opens the requested quiz', async ({ page }) => {
  await page.goto('/courses');
  await selectLanguage(page, 'en');
  await page.locator('#video-lang-filter').selectOption('tr');
  await page.locator(quizLinks).first().click();
  await expect(page).toHaveURL('/tests/1?contentLang=tr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText(getCourses('tr')[0].title);
  await expect(page.locator('main a[href="/tests"]')).toHaveText('Back to quizzes');
  await selectLanguage(page, 'en');
  await expect(page.locator('h1')).toHaveText(getCourses('en')[0].title);
});

test('public summer course sign-in uses localized messages without sending an email', async ({ page }) => {
  await page.route('**/api/kurs/auth/login', route => route.fulfill({ status: 403, json: {} }));
  await page.goto('/');
  await selectLanguage(page, 'en');
  await page.locator('header a[href="/kurs/giris"]').click();
  await expect(page.locator('h1')).toHaveText('Summer course sign-in');
  await page.getByLabel('Email address').fill('student@example.org');
  await page.locator('button[type="submit"]').click();
  const alert = page.locator('form').getByRole('alert');
  await expect(alert).toContainText('Please contact your instructor.');
  await page.getByRole('button', { name: 'Türkçe' }).click();
  await expect(alert).toContainText('kurs kaydında');
  await page.route('**/api/kurs/auth/login', route => route.fulfill({ json: { success: true } }));
  await page.getByRole('button', { name: 'English' }).click();
  await page.locator('button[type="submit"]').click();
  await expect(page.getByRole('status')).toContainText('Check your inbox');
});

test('language selection works when the browser blocks storage', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage disabled', 'SecurityError'); },
    });
  });
  await page.goto('/');
  await selectLanguage(page, 'tr');
  await expect(page.locator('#video-lang-filter')).toHaveValue('tr');
  await selectLanguage(page, 'en');
  await expectEnglish(page);
});

test('English headings and browser titles on public pages', async ({ page }) => {
  for (const [path, title] of [
    ['/', 'FIRST Parts to Practice'], ['/courses', 'FIRST video lessons'],
    ['/tests', 'FIRST practice quizzes'], ['/submit', 'Submit a Video'],
  ]) {
    await page.goto(path);
    await selectLanguage(page, 'tr');
    await selectLanguage(page, 'en');
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page).not.toHaveTitle(/ders|gönder/i);
    await expect(page.locator('main')).not.toContainText(/dersi|dersleri|Gönder|E-posta|Quizler/i);
  }
});
