# FIRST Parts to Practice — SEO stratejisi

Ekim 2026. Site: https://first.partstopractice.org/

Eğitim sitesi için ayrı bir sektör şablonu yok. Bu plan, genel işletme şablonunun çok dilli ders sitesine uyarlanmış halidir. DataForSEO bağlı değil; arama hacimleri ölçülmedi. Öncelikler rakip sayfa boşluğuna ve sitedeki gerçek envantere dayanır.

## Amaç

Google ve yapay zeka yanıtlarında, FIRST’e yeni başlayan öğrencinin kendi dilinde bulduğu ücretsiz ve quiz’li ilk ders olmak.

Resmi program, kayıt, oyun kılavuzu ve WPILib dokümantasyonu rakiplere bırakılır. Sahip olunacak katman: program farkı, takım rolleri, gönüllülük, değerler ve atölye temelleri.

## Kim için

- Rookie öğrenci ve yeni mentor
- Okul kulübü ve FIRST’i ilk kez anlatan öğretmen
- Ana pazar Türkiye; ikinci dalga İspanyolca, Arapça, Fransızca
- İngilizce’de ilk yıl learnfrc.com ve firstinspires.org ile kafa kafaya yarışılmaz

## Neden bu konum

Canlı sitede bugün:

- `robots.txt` ve `sitemap.xml` 404
- Kök layout’ta tek title: “FIRST Parts to Practice”
- `generateMetadata` yok; `html lang` sabit `en`
- 13 dil aynı URL’de; ders dili `?contentLang=` ile seçiliyor
- Ders `description` alanları boş
- Ana sayfa 82 videoyu tek listede basıyor (6 çekirdek ders × 13 dil + 4 Türkçe atölye videosu)
- Sayfa şeması yok
- Hakkında, iletişim ve yazar sayfası yok
- `/kurs` öğrenci paneli public ağacın içinde; noindex yok

Güç: IMC#4191 × Khan Academy Türkiye, 13 dilde video, interaktif quiz, Chief Delphi duyurusu (Nisan 2026), YouTube @FIRSTPartstoPractice.

## Rakipler

| Site | Sahip olduğu niyet | Açık |
| --- | --- | --- |
| firstinspires.org | Resmi program, kayıt, 12 modüllük İngilizce FRC Guided Experience | Kısa çok dilli giriş ve her derste quiz |
| learnfrc.com | İngilizce rookie rehber kümesi ve mini quiz | Türkçe ve diğer 12 dil |
| frcturkiye.org | Türkiye’de FRC’ye ilk adım, ücret, takvim | Ders, quiz, FLL/FTC köprüsü |
| ftcturkiye.org | FTC Türkiye program sitesi | Üç programı tek müfredatta bağlamak |
| bilimkahramanlari.org | FLL / Bilim Kahramanları Buluşuyor | FLL’den FTC ve FRC’ye geçen öğrenci |

Ayrıntı: `COMPETITOR-ANALYSIS.md`.

## İçerik sütunları

1. Program merdiveni — FIRST, FLL, FTC, FRC ve üçlü karşılaştırma
2. Takım hayatı — roller, gönüllülük, ödüller, değerler
3. Atölye temeli — şase, tekerlek, dişli, Inventor (bugünkü 4 Türkçe video)
4. Sözlük — FRC terimleri, kısa tanım, ilgili derse link

Her ders sayfası: tek H1, 400+ kelime (hedef 800), video, 5 kazanım, transkript özeti, quiz linki, resmi kaynağa atıf, komşu ders linki.

## Dil dalgaları

Bir dil sürümü, o dilde benzersiz title ve en az 400 kelimelik gövde olmadan site haritasına girmez.

1. Türkçe + İngilizce
2. İspanyolca, Arapça, Fransızca
3. Almanca, Çince, Hintçe, Rusça, Lehçe, İtalyanca, İbranice, Svahili

## Ölçüm

Search Console bağlanmadan trafik iddiası yok. Aşağıdaki sayılar planlama hedefidir.

| Metrik | Şimdi | 3. ay | 6. ay | 12. ay |
| --- | --- | --- | --- | --- |
| Marka dışı organik oturum / ay | ~0 | 400 | 2.000 | 8.000 |
| İlk 10 marka dışı sorgu | Ölçülmedi | 8 | 25 | 60 |
| Dizine giren kaliteli URL | Birkaç | 30 | 70 | 120 |
| Core Web Vitals | Ölçülmedi | Geçer | Geçer | Geçer |
| Referans veren alan adı | Chief Delphi | 8 | 20 | 40 |

Dönüşüm: ders sayfasından quiz başlatma ve video gönderim formu. `/kurs` dizine girmez.

12. ay dil karması hedefi: Türkçe %40, İngilizce %22, İspanyolca %15, Arapça %13, diğer dokuz dil %10.

## E-E-A-T

- Hakkında sayfası: Takım 4191, Khan Academy Türkiye’nin gerçek rolü, iletişim
- Mentor biyografileri (faz 4)
- Her teknik cümle firstinspires.org veya sezon kılavuzuna dayanır
- Düzeltme notu: yanlış yaş aralığı veya kural bulunursa sayfada tarih düşülür
- “52.000 kişiye ulaşıldı” iddiası, sayım yöntemi yazılmadan title veya şemada kullanılmaz
- Title’da “resmi FIRST sitesi” ima edilmez

## GEO

Her program sayfasının ilk paragrafı tek cümlelik tanımdır ve karşılaştırma tablosu HTML tablodur. `llms.txt` yalnızca kaliteli kanonik ders URL’lerini listeler. Yapay zeka alıntısı, Search Console’dan ayrı, çeyrekte bir manuel kontrol edilir (Google AI Overviews, ChatGPT, Perplexity, Bing Copilot).

## Kaynak

Bir geliştirici (URL, metadata, şema, yönlendirme), iki içerik editörü (TR kaynak, EN uyarlama), dalga başına anadili o dil olan bir hakem. Hukuki gözden geçirme: FIRST ve LEGO ticari marka notu.

Bağımlılık: URL yapısı oturmadan çeviri dalgası başlamaz. Search Console, faz 2 hedeflerinden önce bağlanır.

## Risk

| Risk | Önlem |
| --- | --- |
| 13 boş çeviriyi dizine sokmak | Kalite kapısı; dalga sırası |
| Marka çakışması (partsworkpractice.com, partsofpractice.com) | Organization + sameAs + açıklayıcı title |
| Öğrenci paneli veya sertifika kodunun dizine girmesi | robots + noindex |
| Resmi site sanılması | İş birliği ifadesi, marka notu |
| Sezon kuralının eskimesi | Tarihli “son kontrol” satırı; oyun skoru yazılmaz, resmi kılavuza link verilir |
