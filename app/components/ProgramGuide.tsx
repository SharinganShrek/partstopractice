import Link from 'next/link';

const programs = [
  {
    href: '/courses/2?contentLang=tr',
    kicker: 'FLL dersi',
    title: 'FIRST LEGO League',
    body: 'FLL Challenge genellikle 9–16 yaş içindir. LEGO robot, inovasyon projesi ve takım değerleri bu derste anlatılır.',
  },
  {
    href: '/courses/3?contentLang=tr',
    kicker: 'FTC dersi',
    title: 'FIRST Tech Challenge',
    body: 'FTC genellikle 12–18 yaş içindir. Sınıf ölçeğinde robot, otonom dönem ve sürücü kontrolü bu derstedir.',
  },
  {
    href: '/courses/6?contentLang=tr',
    kicker: 'FRC dersi',
    title: 'FIRST Robotics Competition',
    body: 'FRC genellikle 14–18 yaş içindir. Takım rolleri, gönüllülük ve endüstriyel robotun ölçeği burada başlar.',
  },
  {
    href: '/courses/1?contentLang=tr',
    kicker: 'FIRST dersi',
    title: 'Üç programın farkı',
    body: 'FLL, FTC ve FRC aynı merdivenin basamaklarıdır. Giriş dersi hangisinin kime uygun olduğunu yan yana koyar.',
  },
];

export default function ProgramGuide() {
  return (
    <section id="programlar" className="bg-surface-cream py-16 md:py-24" lang="tr">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <p className="text-sm font-semibold text-primary mb-3">Khan Academy Türkiye × IMC#4191</p>
        <div className="section-heading-bar mb-4" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-text-body leading-tight max-w-3xl">
          FIRST, FTC, FRC ve FLL dersleri
        </h2>
        <p className="mt-4 text-base md:text-lg text-text-muted leading-relaxed max-w-3xl">
          Ücretsiz video ders ve quiz. Her programın kendi dersi var; kayıt, oyun kılavuzu ve resmi
          duyurular FIRST sitelerinde kalır. Bu sayfa ilk akşam izlenecek anlatım içindir.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {programs.map((program) => (
            <Link key={program.href} href={program.href} className="card card-hover p-6 block">
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{program.kicker}</p>
              <h3 className="font-display text-2xl font-bold text-text-body mb-3">{program.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{program.body}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          <Link href="/courses/4?contentLang=tr" className="text-primary hover:text-primary-dark">
            FIRST değerleri dersi
          </Link>
          <Link href="/courses/5?contentLang=tr" className="text-primary hover:text-primary-dark">
            FRC gönüllülük ve ödüller
          </Link>
          <Link href="/courses/10?contentLang=tr" className="text-primary hover:text-primary-dark">
            FRC şase ve tekerlek
          </Link>
          <Link href="/courses/9?contentLang=tr" className="text-primary hover:text-primary-dark">
            Dişliler ve dişli kutuları
          </Link>
          <Link href="/courses" className="text-primary hover:text-primary-dark">
            Tüm dersler
          </Link>
          <Link href="/tests" className="text-primary hover:text-primary-dark">
            Ders quizleri
          </Link>
        </div>

        <p className="mt-8 text-sm text-text-muted leading-relaxed max-w-3xl" lang="en">
          The same FIRST curriculum is in 13 languages. English FTC, FRC, and FLL lessons:{' '}
          <Link href="/courses/3?contentLang=en" className="text-primary font-semibold">
            FIRST Tech Challenge
          </Link>
          ,{' '}
          <Link href="/courses/6?contentLang=en" className="text-primary font-semibold">
            FRC team roles
          </Link>
          ,{' '}
          <Link href="/courses/2?contentLang=en" className="text-primary font-semibold">
            FIRST LEGO League
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
