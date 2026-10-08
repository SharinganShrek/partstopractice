# Site yapısı — FIRST Parts to Practice

Ekim 2026. Genel işletme şablonu, ders sitesine uyarlandı. Ürün ve fiyat ağacı yok.

## İlke

Dil path’te. `?contentLang=` kalkar. Aynı dersin dilleri `hreflang` ile bağlıdır. `x-default` İngilizcedir.

Bir URL site haritasına girmek için:

- Benzersiz title (yaklaşık 50–60 karakter)
- Benzersiz meta description (120–160 karakter)
- Tek H1
- O dilde en az 400 kelime veya video + transkript özeti + görünür kazanımlar
- Kendi kendine canonical
- Kardeş dillerin hreflang seti eksiksiz
- Sorgu parametresi yok

## Ağaç

```
/
├── /tr  /en  /es  /ar  /fr  …          dil ana sayfası
│   ├── /programlar/first
│   ├── /programlar/fll
│   ├── /programlar/ftc
│   ├── /programlar/frc
│   ├── /programlar/fll-ftc-frc         karşılaştırma
│   ├── /dersler/{slug}
│   └── /sozluk/{terim}
├── /hakkinda
├── /iletisim
├── /video-gonder                       mevcut /submit
└── /llms.txt

noindex, sitemap dışı:
/kurs/**
/admin/**
/auth/**
/api/**
/kurs/sertifika/dogrula/**
```

İngilizce path adları aynı kalabilir (`/en/programs/frc`, `/en/lessons/{slug}`, `/en/glossary/{term}`). Önemli olan her dilin kendi slug’ı ve hreflang eşlemesidir. Çeviri bitmeden o dil klasörü yayınlanmaz.

## Çekirdek ders slug’ları

| id | TR slug | EN slug |
| --- | --- | --- |
| 1 | first-yarismalari-giris | introduction-to-first |
| 2 | first-lego-league | first-lego-league |
| 3 | first-tech-challenge | first-tech-challenge |
| 4 | first-vakfi-ve-degerleri | first-foundation-and-values |
| 5 | frc-gonulluluk-ve-oduller | frc-volunteering-and-awards |
| 6 | frc-takim-rollari | frc-team-roles |

Türkçe atölye (yalnızca TR, faz 3):

- inventor-araclari
- inventor-anahtarlik
- disliler-ve-disli-kutulari
- sase-ve-tekerlekler

## Yönlendirme

| Eski | Yeni |
| --- | --- |
| `/` | Dil seçici; varsayılan içerik `/en` ile hreflang |
| `/courses` | `/{dil}/dersler` |
| `/courses/1?contentLang=tr` | `/tr/dersler/first-yarismalari-giris` |
| `/tests`, `/tests/{id}` | İlgili ders sayfasındaki quiz bölümü |
| `/submit` | `/video-gonder` |

Tek atlamalı 301. Zincir yok.

## İç link

```
Dil ana sayfa
  → 4 program
    → o programın dersi
      → quiz bölümü
      → sözlük terimleri
      → sıradaki ders
Karşılaştırma sayfası
  → üç program
  → giriş dersi
```

Footer: hakkında, iletişim, video gönder, programlar. Öğrenci girişi `/kurs/giris` noindex hedefe gider. Footer’ın asıl gövdesi public derslere gider.

## Şema

| Sayfa | Tip |
| --- | --- |
| Dil ana sayfa | Organization, WebSite |
| Program ve ders | Course, VideoObject, BreadcrumbList |
| Karşılaştırma | Article |
| Sözlük terimi | DefinedTerm |
| Hakkında | AboutPage, Organization |
| İletişim | ContactPage |

Organization `sameAs`: Chief Delphi duyurusu, YouTube kanalı. `name`: FIRST Parts to Practice. `description`: IMC#4191 ve Khan Academy Türkiye iş birliği; resmi FIRST sitesi değildir.

FAQPage zengin sonuç için kullanılmaz (Mayıs 2026 itibarıyla emekli). Görünür soru-cevap ders gövdesinde durur.

## Sitemap kalite kapısı

`app/sitemap.ts` yalnızca kapıyı geçen URL’leri yazar. `robots.txt`:

```
User-agent: *
Allow: /
Disallow: /kurs
Disallow: /admin
Disallow: /auth
Disallow: /api
Sitemap: https://first.partstopractice.org/sitemap.xml
```

## Kelime alt sınırı

| Tür | Alt sınır |
| --- | --- |
| Dil ana sayfa | 500 |
| Program | 800 |
| Ders | 400 (hedef 800, transkript özeti dahil) |
| Sözlük | 120 |
| Hakkında | 400 |
