# Uygulama yol haritası — FIRST Parts to Practice

Ekim 2026. Dört faz. Bir fazın başarı ölçütü tutmadan sonraki fazın çeviri dalgası başlamaz. Teknik temel, içerikten önce gelir.

## Faz 1 — Temel (hafta 1–4)

İş:

- `app/robots.ts` ve `app/sitemap.ts`
- `/kurs`, `/admin`, `/auth`, `/api`, sertifika doğrulama: noindex
- Dil path’i: en az `/tr` ve `/en`
- Kök layout’taki tek title kalkar; her public route `generateMetadata` alır
- `html lang` URL’deki dile bağlanır
- Organization ve WebSite şeması
- Hakkında ve iletişim
- Search Console özelliği doğrulanır, sitemap gönderilir
- Vercel Analytics durur; organik sorgu için Search Console esas alınır

Başarı: Google tek bir dil sürümünü görür. `/kurs` dizine girmez. Title’lar sayfa bazında benzersizdir.

Bağımlılık: yok.

## Faz 2 — Genişleme (hafta 5–12)

İş:

- 4 program sayfası ve FLL/FTC/FRC karşılaştırması, TR+EN
- 6 çekirdek ders, transkript özeti ve quiz bağlantısı, TR+EN
- 25 sözlük terimi, TR+EN
- Course, VideoObject, BreadcrumbList
- Eski `/courses/[id]?contentLang=` için 301
- İç link: program → ders → sözlük → sıradaki ders

Başarı: Search Console’da TR sorgularından “FRC nedir” ve “FLL FTC FRC farkı” için gösterim başlar; 3. ay hedefi ilk 20.

Bağımlılık: Faz 1 URL şeması.

## Faz 3 — Ölçek (hafta 13–24)

İş:

- ES, AR, FR dalgaları, aynı kalite kapısı
- 4 Türkçe atölye rehberi
- Performans: LCP 2,5 sn altı, INP 200 ms altı, CLS 0,1 altı
- `llms.txt` yalnızca kapıdan geçen URL’ler
- İçerik oturduktan sonra kaynak listesi talebi: FRC Türkiye, FTC Türkiye, mentorluk yapılan takımlar, Khan Academy Türkiye sayfası

Başarı: yaklaşık 70 kaliteli URL, aylık 2.000 organik oturum hedefi, 20 referans alan adı.

Bağımlılık: TR+EN sayfaları dizinde ve title’ları sorgu raporuna göre elden geçmiş.

## Faz 4 — Otorite (ay 7–12)

İş:

- Sezon takvimi yazısı (kural kopyası değil)
- İki mentor biyografisi
- 52.000 iddiasının yöntem notu
- Kalan diller, önce karşılaştırma sayfası
- Çeyrekte bir yapay zeka alıntı kontrolü
- Sezon başında yaş aralığı ve program adı kontrolü

Başarı: 60 marka dışı sorgu ilk 10’da; TR, EN, ES ve AR program farkı sayfalarından en az birinde yapay zeka alıntısı.

## Kim ne yapar

| Rol | Faz 1 | Faz 2–4 |
| --- | --- | --- |
| Geliştirme | URL, metadata, robots, sitemap, şema, 301 | Şema genişletme, CWV, llms.txt |
| İçerik TR | Hakkında taslağı | Program, ders, sözlük, atölye |
| İçerik EN | Hakkında uyarlama | Birebir çeviri değil, aynı iddiaların İngilizcesi |
| Dil hakemi | — | Dalga yayınından önce anadil okuması |
| SEO | Search Console | Haftalık gösterim, aylık title düzeltmesi |

## Risk ve kapı

| Risk | Kapı |
| --- | --- |
| İnce çeviri | 400 kelime ve benzersiz title yoksa sitemap’e girmez |
| Marka çakışması | Title’da “FIRST dersleri”, Organization sameAs |
| Resmi site izlenimi | “IMC#4191 × Khan Academy Türkiye”; FIRST ticari marka notu |
| Kapalı alanın dizine girmesi | robots + noindex, sitemap’te sıfır `/kurs` URL’si |
| Eskiyen kural | Sayfada son kontrol tarihi; yıllık skor yazılmaz |

## İlk sprint (bu hafta)

1. `robots.txt` ve sitemap 404’ünü kapat
2. `/kurs` ve `/admin` noindex
3. Search Console doğrulama
4. `/tr` ve `/en` iskeleti, mevcut client-side dil seçiciden bağımsız
