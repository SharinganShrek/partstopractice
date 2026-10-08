import type { SupportedLanguage } from './i18n/config';

const copy: Record<number, Partial<Record<SupportedLanguage, string>>> = {
  1: {
    tr: 'FIRST yarışmalarına giriş dersi: FLL, FTC ve FRC programlarının farkı, yaş grupları ve rookie takımın ilk adımı.',
    en: 'Introduction to FIRST competitions: how FLL, FTC, and FRC differ, who they are for, and how a rookie team starts.',
    zh: 'FIRST 比赛入门课：FLL、FTC 与 FRC 的区别、年龄段，以及新队伍如何起步。',
    he: 'שיעור מבוא לתחרויות FIRST: ההבדל בין FLL, FTC ו-FRC, קבוצות הגיל והצעד הראשון של קבוצה חדשה.',
    de: 'Einführung in FIRST-Wettbewerbe: Unterschied zwischen FLL, FTC und FRC, Altersgruppen und der erste Schritt eines Rookie-Teams.',
    pl: 'Wprowadzenie do zawodów FIRST: różnica między FLL, FTC i FRC, grupy wiekowe i pierwszy krok nowej drużyny.',
    ar: 'درس تمهيدي في مسابقات FIRST: الفرق بين FLL وFTC وFRC، والفئات العمرية، وأول خطوة لفريق مبتدئ.',
    hi: 'FIRST प्रतियोगिताओं का परिचय: FLL, FTC और FRC का अंतर, आयु वर्ग और नई टीम की पहली कदम।',
    es: 'Introducción a las competencias FIRST: diferencia entre FLL, FTC y FRC, edades y el primer paso de un equipo nuevo.',
    it: 'Introduzione alle gare FIRST: differenza tra FLL, FTC e FRC, fasce d’età e il primo passo di un team esordiente.',
    sw: 'Utangulizi wa mashindano ya FIRST: tofauti kati ya FLL, FTC na FRC, umri, na hatua ya kwanza ya timu mpya.',
    ru: 'Введение в соревнования FIRST: чем отличаются FLL, FTC и FRC, возрастные группы и первый шаг новой команды.',
    fr: 'Introduction aux compétitions FIRST : différence entre FLL, FTC et FRC, âges et premier pas d’une équipe débutante.',
  },
  2: {
    tr: 'FIRST LEGO League (FLL) dersi: LEGO robot, takım çalışması, proje ve turnuva düzeni.',
    en: 'FIRST LEGO League (FLL) lesson: the LEGO robot, teamwork, the project, and how a tournament runs.',
    zh: 'FIRST LEGO League（FLL）课：乐高机器人、团队合作、项目与比赛流程。',
    he: 'שיעור FIRST LEGO League (FLL): רובוט לגו, עבודת צוות, פרויקט ומהלך התחרות.',
    de: 'FIRST LEGO League (FLL): LEGO-Roboter, Teamarbeit, Projekt und Turnierablauf.',
    pl: 'Lekcja FIRST LEGO League (FLL): robot LEGO, praca zespołowa, projekt i przebieg turnieju.',
    ar: 'درس FIRST LEGO League (FLL): روبوت ليغو، العمل الجماعي، المشروع ومجرى البطولة.',
    hi: 'FIRST LEGO League (FLL) पाठ: LEGO रोबोट, टीमवर्क, प्रोजेक्ट और टूर्नामेंट।',
    es: 'Lección de FIRST LEGO League (FLL): robot LEGO, trabajo en equipo, proyecto y el torneo.',
    it: 'Lezione FIRST LEGO League (FLL): robot LEGO, lavoro di squadra, progetto e torneo.',
    sw: 'Somo la FIRST LEGO League (FLL): roboti ya LEGO, ushirikiano, mradi na mashindano.',
    ru: 'Урок FIRST LEGO League (FLL): робот LEGO, командная работа, проект и ход турнира.',
    fr: 'Leçon FIRST LEGO League (FLL) : robot LEGO, travail d’équipe, projet et déroulement du tournoi.',
  },
  3: {
    tr: 'FIRST Tech Challenge (FTC) dersi: FTC robotu, otonom dönem, sürücü kontrolü ve takım rolleri.',
    en: 'FIRST Tech Challenge (FTC) lesson: the FTC robot, autonomous play, driver control, and team roles.',
    zh: 'FIRST Tech Challenge（FTC）课：FTC 机器人、自动阶段、手动驾驶与队伍角色。',
    he: 'שיעור FIRST Tech Challenge (FTC): רובוט FTC, שלב אוטונומי, נהיגה ותפקידים בקבוצה.',
    de: 'FIRST Tech Challenge (FTC): der FTC-Roboter, Autonomie, Fahrersteuerung und Teamrollen.',
    pl: 'Lekcja FIRST Tech Challenge (FTC): robot FTC, autonomia, jazda i role w drużynie.',
    ar: 'درس FIRST Tech Challenge (FTC): روبوت FTC، المرحلة الذاتية، القيادة وأدوار الفريق.',
    hi: 'FIRST Tech Challenge (FTC) पाठ: FTC रोबोट, ऑटोनॉमस खेल, ड्राइवर कंट्रोल और टीम भूमिकाएँ।',
    es: 'Lección de FIRST Tech Challenge (FTC): el robot FTC, la fase autónoma, el piloto y los roles.',
    it: 'Lezione FIRST Tech Challenge (FTC): robot FTC, fase autonoma, guida e ruoli in squadra.',
    sw: 'Somo la FIRST Tech Challenge (FTC): roboti ya FTC, kipindi cha kujitegemea, udereva na majukumu.',
    ru: 'Урок FIRST Tech Challenge (FTC): робот FTC, автономный период, управление и роли в команде.',
    fr: 'Leçon FIRST Tech Challenge (FTC) : robot FTC, période autonome, pilotage et rôles dans l’équipe.',
  },
  4: {
    tr: 'FIRST vakfı ve değerleri dersi: Gracious Professionalism, Coopertition ve takım kültürü.',
    en: 'FIRST foundation and values: Gracious Professionalism, Coopertition, and how a team treats others.',
    zh: 'FIRST 基金会与价值观：Gracious Professionalism、Coopertition 与队伍文化。',
    he: 'שיעור על קרן FIRST וערכיה: Gracious Professionalism, Coopertition ותרבות הקבוצה.',
    de: 'FIRST-Stiftung und Werte: Gracious Professionalism, Coopertition und Teamkultur.',
    pl: 'Fundacja FIRST i jej wartości: Gracious Professionalism, Coopertition i kultura drużyny.',
    ar: 'درس مؤسسة FIRST وقيمها: Gracious Professionalism وCoopertition وثقافة الفريق.',
    hi: 'FIRST फाउंडेशन और मूल्य: Gracious Professionalism, Coopertition और टीम संस्कृति।',
    es: 'Fundación FIRST y sus valores: Gracious Professionalism, Coopertition y la cultura del equipo.',
    it: 'Fondazione FIRST e i suoi valori: Gracious Professionalism, Coopertition e cultura del team.',
    sw: 'Wakfu wa FIRST na thamani zake: Gracious Professionalism, Coopertition na utamaduni wa timu.',
    ru: 'Фонд FIRST и его ценности: Gracious Professionalism, Coopertition и культура команды.',
    fr: 'La fondation FIRST et ses valeurs : Gracious Professionalism, Coopertition et culture d’équipe.',
  },
  5: {
    tr: 'FRC gönüllülüğü ve ödüller dersi: hakem, koç, jüri ve öğrencilerin yarışma günündeki işi.',
    en: 'FRC volunteering and awards: what referees, judges, coaches, and students do on event day.',
    zh: 'FRC 志愿者与奖项：裁判、评委、教练和学生在比赛日各自做什么。',
    he: 'שיעור התנדבות ופרסים ב-FRC: שופטים, מאמנים ותלמידים ביום התחרות.',
    de: 'FRC-Ehrenamt und Auszeichnungen: Schiedsrichter, Judges, Coaches und Schüler am Wettkampftag.',
    pl: 'Wolontariat i nagrody FRC: sędziowie, jurorzy, trenerzy i uczniowie w dniu zawodów.',
    ar: 'درس التطوع والجوائز في FRC: الحكام والمدربون والطلاب يوم المسابقة.',
    hi: 'FRC स्वयंसेवा और पुरस्कार: रेफरी, जज, कोच और छात्र प्रतियोगिता के दिन क्या करते हैं।',
    es: 'Voluntariado y premios FRC: árbitros, jueces, coaches y estudiantes el día del evento.',
    it: 'Volontariato e premi FRC: arbitri, giudici, coach e studenti il giorno della gara.',
    sw: 'Kujitolea na tuzo za FRC: waamuzi, makocha na wanafunzi siku ya mashindano.',
    ru: 'Волонтёрство и награды FRC: судьи, жюри, наставники и ученики в день соревнования.',
    fr: 'Bénévolat et prix FRC : arbitres, juges, coaches et élèves le jour de l’événement.',
  },
  6: {
    tr: 'FRC takım içi görev dağılımı: mekanik, elektronik, yazılım, işletme ve iletişim rolleri.',
    en: 'FRC team roles: mechanical, electrical, programming, business, and outreach on one team.',
    zh: 'FRC 团队角色：机械、电气、编程、运营和外联如何分工。',
    he: 'חלוקת תפקידים בקבוצת FRC: מכניקה, חשמל, תכנות, ניהול והסברה.',
    de: 'FRC-Teamrollen: Mechanik, Elektronik, Programmierung, Business und Öffentlichkeitsarbeit.',
    pl: 'Podział ról w zespole FRC: mechanika, elektronika, programowanie, biznes i komunikacja.',
    ar: 'توزيع الأدوار في فريق FRC: الميكانيكا والإلكترونيات والبرمجة والأعمال والتواصل.',
    hi: 'FRC टीम भूमिकाएँ: मैकेनिकल, इलेक्ट्रिकल, प्रोग्रामिंग, बिज़नेस और आउटरीच।',
    es: 'Roles en un equipo FRC: mecánica, electrónica, programación, negocio y comunicación.',
    it: 'Ruoli in un team FRC: meccanica, elettronica, programmazione, business e comunicazione.',
    sw: 'Mgawanyo wa majukumu katika timu ya FRC: mekanika, umeme, programu, biashara na mawasiliano.',
    ru: 'Роли в команде FRC: механика, электрика, программирование, бизнес и коммуникации.',
    fr: 'Rôles dans une équipe FRC : mécanique, électrique, programmation, gestion et communication.',
  },
  7: {
    tr: 'Autodesk Inventor’da FRC parçası çizerken sık kullanılan araçların atölye dersi.',
    en: 'Workshop lesson on the Inventor tools used most often when drawing an FRC part.',
  },
  8: {
    tr: 'Autodesk Inventor ile basit anahtarlık modelleme. CAD’e ilk adım niteliğinde atölye dersi.',
    en: 'A first CAD workshop: model a simple keychain in Autodesk Inventor.',
  },
  9: {
    tr: 'Dişliler ve dişli kutuları dersi. FRC aktarma organında oran, tork ve dişli seçimi.',
    en: 'Gears and gearboxes for an FRC drivetrain: ratio, torque, and how to choose a gear.',
  },
  10: {
    tr: 'FRC şase ve tekerlek dersi. Sürüş sistemi, tekerlek tipi ve şase seçiminin temelleri.',
    en: 'FRC chassis and wheels: drivetrain basics and how frame and wheel choice fit together.',
  },
};

export function courseSummary(id: number, lang: SupportedLanguage): string {
  const row = copy[id];
  if (!row) return '';
  return row[lang] ?? row.en ?? row.tr ?? '';
}

export function courseMetaDescription(id: number, lang: SupportedLanguage): string {
  const summary = courseSummary(id, lang);
  const credit = ' Khan Academy Türkiye × IMC#4191.';
  if (!summary) {
    return lang === 'tr'
      ? 'Ücretsiz FIRST, FTC, FRC ve FLL dersi. Khan Academy Türkiye × IMC#4191.'
      : 'Free FIRST, FTC, FRC, and FLL lesson. Khan Academy Türkiye × IMC#4191.';
  }
  if (/khan academy/i.test(summary)) return summary;
  const combined = `${summary}${credit}`;
  return combined.length <= 170 ? combined : summary;
}
