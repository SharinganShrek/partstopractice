import Link from 'next/link';

const copy = {
  courses: {
    title: 'FIRST, FTC, FRC ve FLL dersleri',
    body: 'Khan Academy Türkiye ve IMC#4191 iş birliğiyle ücretsiz video dersler. FIRST Tech Challenge (FTC), FIRST Robotics Competition (FRC) ve FIRST LEGO League (FLL) ayrı derslerdir. Dil filtresi 13 dili açar.',
  },
  quizzes: {
    title: 'FIRST, FTC ve FRC ders quizleri',
    body: 'Her video dersin ardından kısa bir quiz var. FTC, FRC ve FLL konularını izledikten sonra aynı sayfadan pekiştirin.',
  },
  submit: {
    title: 'FIRST ders videosu gönderin',
    body: 'FTC, FRC veya FLL eğitimi kaydınızı paylaşın. Moderatörler, ders olarak yayınlamadan önce içeriği inceler.',
  },
} as const;

export default function CatalogIntro({ kind }: { kind: keyof typeof copy }) {
  const section = copy[kind];

  return (
    <section className="bg-white" lang="tr">
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-14">
        <p className="text-sm font-semibold text-primary mb-3">Khan Academy Türkiye × IMC#4191</p>
        <div className="section-heading-bar mb-4" />
        <h1 className="font-display text-3xl md:text-4xl font-bold text-text-body leading-tight max-w-3xl">
          {section.title}
        </h1>
        <p className="mt-4 text-base md:text-lg text-text-muted leading-relaxed max-w-3xl">{section.body}</p>
        {kind === 'courses' && (
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <Link href="/courses/3?contentLang=tr" className="text-primary hover:text-primary-dark">
              FTC dersi
            </Link>
            <Link href="/courses/6?contentLang=tr" className="text-primary hover:text-primary-dark">
              FRC dersi
            </Link>
            <Link href="/courses/2?contentLang=tr" className="text-primary hover:text-primary-dark">
              FLL dersi
            </Link>
            <Link href="/tests" className="text-primary hover:text-primary-dark">
              Quizler
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
