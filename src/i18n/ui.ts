export const languages = {
  de: 'Deutsch',
  tr: 'Türkçe',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'de';

/* ------------------------------------------------------------------ */
/* DE (ana kaynak: yeni anahtarlar önce buraya eklenir)                */
/* ------------------------------------------------------------------ */
const de = {
  /* Site / SEO */
  'site.name': 'Luisen Bildungsverein e.V.',
  'site.description':
    'Luisen Bildungsverein e.V. in Darmstadt – Verein für Bildung, Kultur und Dialog.',
  'home.title': 'Startseite',
  'home.description':
    'Luisen Bildungsverein e.V. in Darmstadt: Bildung, Kultur und Dialog für Kinder, Jugendliche und Erwachsene.',

  /* Navigation & CTA */
  'nav.home': 'Startseite',
  'nav.about': 'Über uns',
  'nav.platforms': 'Plattformen',
  'nav.news': 'Aktuelles',
  'nav.contact': 'Kontakt',
  'cta.donate': 'Spenden',
  'cta.join': 'Mitglied werden',
  'nav.tutoring': 'Nachhilfe',
  'nav.dialog': 'Dialog & Integration',
  'nav.projects': 'Projekte',
  'a11y.submenu': 'Untermenü öffnen',

  /* Allgemein */
  'common.more': 'Mehr erfahren',
  'common.contact': 'Kontakt aufnehmen',

  /* A11y */
  'a11y.skip': 'Zum Inhalt springen',
  'a11y.menu': 'Menü öffnen',
  'a11y.mainNav': 'Hauptnavigation',
  'a11y.langSwitch': 'Sprache wählen',
  'a11y.logo': 'Zur Startseite',
  'a11y.legalNav': 'Rechtliche Hinweise',
  'a11y.newTab': 'öffnet in neuem Tab',

  /* Hero */
  'hero.badge': 'Willkommen beim Luisen Bildungsverein e.V. in Darmstadt',
  'hero.title.before': 'Bildung, Kultur und ',
  'hero.title.highlight': 'Dialog',
  'hero.title.after': ' für unsere Gemeinschaft',
  'hero.text':
    'Von Kindern über Jugendliche bis zu Erwachsenen: Wir bieten Bildungsförderung, kulturelle Veranstaltungen und einen Raum für Dialog für unsere Gemeinschaft.',
  'hero.cta.offers': 'Unsere Angebote',
  'hero.imageAlt': 'Veranstaltung des Luisen Bildungsvereins',
  'hero.illustrationAlt': 'Illustration: Bildung, Kultur und Dialog',
  'hero.card.line1': 'Für Kinder, Jugendliche',
  'hero.card.line2': 'und Erwachsene',

    /* Hero (kompakt) */
  'hero.slogan.before': 'Gemeinsam ',
  'hero.slogan.highlight': 'bilden, begegnen',
  'hero.slogan.after': ' und gestalten.',
  'hero.lead':
    'Der Luisen Bildungsverein e.V. in Darmstadt verbindet Bildung, Kultur und Dialog für Kinder, Jugendliche und Erwachsene.',
  'hero.cta.discover': 'Unsere Angebote entdecken',
  'hero.cta.participate': 'Mitmachen',

  /* Kategorien */
  'cat.label': 'Unsere Themenbereiche',
  'cat.education': 'Bildung & Lernen',
  'cat.culture': 'Kultur & Musik',
  'cat.youth': 'Jugend & Engagement',
  'cat.integration': 'Integration & Teilhabe',
  'cat.cafe': 'Lesecafé',
  'cat.women': 'Frauenplattform',

  /* News + Spotlight */
  'news.title': 'Aktuelles aus unserem Verein',
  'news.readMore': 'Weiterlesen',
  'news.all': 'Alle Meldungen ansehen',
  'news.1.category': 'Lernzentrum',
  'news.1.title': 'Eröffnung des Fokus Lernzentrums',
  'news.1.desc':
    'Unser neues Lernzentrum öffnet seine Türen: Nachhilfe und Lernbegleitung für Schülerinnen und Schüler in angenehmer Lernatmosphäre. Informationen zu Angeboten und Anmeldung erhalten Sie direkt bei uns.',
  'news.2.category': 'Musik & Kultur',
  'news.2.title': 'Neue Kurse: Ney & Saz Unterricht',
  'news.2.desc':
    'Wir starten neue Instrumentalkurse für Ney und Saz. Für Anmeldung, Termine und Fragen sprechen Sie uns gerne an.',
  'news.3.category': 'Jugendplattform',
  'news.3.title': 'Philosophy Chillout: DIY-Lesezeichen & Büchertausch',
  'news.3.desc':
    'Ein entspannter Abend für Studentinnen & Mädels mit Kurzfilm, Kreativität, Büchern, Kaffee und guten Gesprächen.',
  'spotlight.label': 'Unser Spotlight',
  'spotlight.title': 'Fokus Lernzentrum',
  'spotlight.text':
    'Nachhilfe und Lernbegleitung in angenehmer Lernatmosphäre: Unser Lernzentrum unterstützt Schülerinnen und Schüler auf ihrem Weg.',
  'spotlight.cta': 'Zur FOKUS-Website',
  'spotlight.imageAlt': 'Fokus Lernzentrum',

  /* Veranstaltungen */
  'events.title': 'Nächste Veranstaltungen',
  'events.all': 'Alle Veranstaltungen',
  'events.4.title': 'Lesecafé: Offener Treff',

  /* Statistik & Spendenband */
  'impact.participants': 'Teilnehmende',
  'impact.offers': 'Angebote',
  'impact.volunteers': 'Ehrenamtliche',
  'band.title': 'Unsere Arbeit braucht Ihre Unterstützung!',
  'band.donate': 'Jetzt spenden',
  
  /* Impact */
  'impact.eyebrow': 'Unsere Wirkung',
  'impact.heading': 'Gemeinsam bewegen wir etwas',
  'impact.years': 'Jahre Erfahrung',
  'impact.students': 'Schülerinnen & Schüler',
  'impact.platforms': 'Plattformen',
  'impact.events': 'Veranstaltungen',

  /* Upcoming events */
  'events.eyebrow': 'Termine',
  'events.heading': 'Kommende Veranstaltungen',
  'events.intro': 'Seien Sie dabei: Hier finden Sie unsere nächsten Termine.',
  'events.empty': 'Aktuell sind keine Termine geplant. Schauen Sie bald wieder vorbei!',
  'events.register': 'Anmeldung erwünscht',
  'events.cta': 'Anmelden',
  'events.1.title': 'Iftar & Begegnung',
  'events.1.audience': 'Offen für alle',
  'events.2.title': 'Kinder-Kreativ-Workshop',
  'events.2.audience': 'Für Kinder',
  'events.3.title': 'Bewerbungstraining für Jugendliche',
  'events.3.audience': 'Für Jugendliche',

  /* Platforms */
  'platforms.eyebrow': 'Plattformen',
  'platforms.heading': 'Vier Säulen unserer Vereinsarbeit',
  'platforms.intro':
    'Für jede Altersgruppe und jedes Anliegen gibt es bei uns das passende Angebot.',
  'platforms.kids.title': 'Kinderplattform',
  'platforms.kids.text':
    'Kreative Workshops, Bastelaktionen und spielerische Bildungsangebote, die Kindern Freude am Lernen vermitteln.',
  'platforms.youth.title': 'Jugendplattform',
  'platforms.youth.text':
    'Workshops, Picknicks, Filmabende und Buchclubs: Raum für Gemeinschaft, Austausch und eigene Ideen.',
  'platforms.dialog.title': 'Dialogplattform',
  'platforms.dialog.text':
    'Interkulturelle Begegnungen, Gespräche und Projekte für ein starkes gesellschaftliches Miteinander.',
  'platforms.career.badge': 'Lernzentrum',
  'platforms.career.title': 'Nachhilfe & Karriere',
  'platforms.career.text':
    'Nachhilfe und Karriereseminare in unserem Lernzentrum: Wir begleiten Schülerinnen, Schüler und Berufseinsteiger auf ihrem Weg.',
  'platforms.career.cta': 'Zu Fokus Nachhilfe',

  /* Partners */
  'partners.banner': 'Kooperation',
  'partners.subtitle': 'Miteinander füreinander',
  'partners.text':
    'Es ist eine Ehre für uns, folgende Einrichtungen als unsere Kooperationspartner vorstellen zu dürfen:',
  'partners.sponsors': 'Unsere Sponsoren',
  'partners.logoAlt': 'Logo {name}',

  /* Instagram */
  'instagram.eyebrow': 'Social Media',
  'instagram.heading': 'Folgen Sie uns auf Instagram',
  'instagram.text':
    'Einblicke in unsere Workshops, Veranstaltungen und das Vereinsleben, direkt aus unserer Community.',
  'instagram.cta': 'Auf Instagram folgen',
  'instagram.postAlt': 'Instagram-Beitrag von {handle}',

  /* Footer */
  'footer.about':
    'Wir sind ein gemeinnütziger Verein in Darmstadt für Bildung, Kultur und Dialog.',
  'footer.donateTitle': 'Spenden & Unterstützung',
  'footer.bankTitle': 'Bankverbindung',
  'footer.accountHolder': 'Kontoinhaber',
  'footer.bankName': 'Bank',
  'footer.paypal': 'Direkt per PayPal spenden',
  'footer.transfer': 'Banküberweisung',
  'footer.contactTitle': 'Kontakt',
  'footer.address': 'Adresse',
  'footer.email': 'E-Mail',
  'footer.phone': 'Telefon',
  'footer.imprint': 'Impressum',
  'footer.privacy': 'Datenschutz',
  'footer.rights': 'Alle Rechte vorbehalten.',
} as const;

export type UIKey = keyof typeof de;
type Dict = Record<UIKey, string>;

/* ------------------------------------------------------------------ */
/* TR                                                                  */
/* ------------------------------------------------------------------ */
const tr: Dict = {
  /* Site / SEO */
  'site.name': 'Luisen Bildungsverein e.V.',
  'site.description':
    "Darmstadt'taki Luisen Bildungsverein e.V. – eğitim, kültür ve diyalog derneği.",
  'home.title': 'Ana Sayfa',
  'home.description':
    "Darmstadt'taki Luisen Bildungsverein e.V.: Çocuklar, gençler ve yetişkinler için eğitim, kültür ve diyalog.",

  /* Navigation & CTA */
  'nav.home': 'Ana Sayfa',
  'nav.about': 'Hakkımızda',
  'nav.platforms': 'Platformlar',
  'nav.news': 'Haberler',
  'nav.contact': 'İletişim',
  'cta.donate': 'Bağış Yap',
  'cta.join': 'Üye Ol',
  'nav.tutoring': 'Ders Desteği',
  'nav.dialog': 'Diyalog & Entegrasyon',
  'nav.projects': 'Projeler',
  'a11y.submenu': 'Alt menüyü aç',

  /* Allgemein */
  'common.more': 'Daha fazla bilgi',
  'common.contact': 'İletişime geç',

  /* A11y */
  'a11y.skip': 'İçeriğe geç',
  'a11y.menu': 'Menüyü aç',
  'a11y.mainNav': 'Ana gezinme',
  'a11y.langSwitch': 'Dil seç',
  'a11y.logo': 'Ana sayfaya git',
  'a11y.legalNav': 'Yasal bilgiler',
  'a11y.newTab': 'yeni sekmede açılır',

  /* Hero */
  'hero.badge': "Darmstadt'taki Luisen Bildungsverein e.V.'ye hoş geldiniz",
  'hero.title.before': 'Topluluğumuz için eğitim, kültür ve ',
  'hero.title.highlight': 'diyalog',
  'hero.title.after': '',
  'hero.text':
    'Çocuklardan gençlere ve yetişkinlere kadar topluluğumuz için eğitim desteği, kültürel etkinlikler ve diyalog ortamı sunuyoruz.',
  'hero.cta.offers': 'Faaliyetlerimiz',
  'hero.imageAlt': 'Luisen Bildungsverein etkinliği',
  'hero.illustrationAlt': 'İllüstrasyon: eğitim, kültür ve diyalog',
  'hero.card.line1': 'Çocuklar, gençler',
  'hero.card.line2': 've yetişkinler için',

    /* Hero (kompakt) */
  'hero.slogan.before': 'Birlikte ',
  'hero.slogan.highlight': 'öğrenelim, buluşalım',
  'hero.slogan.after': ' ve üretelim.',
  'hero.lead':
    "Darmstadt'taki Luisen Bildungsverein e.V., çocuklar, gençler ve yetişkinler için eğitim, kültür ve diyaloğu bir araya getirir.",
  'hero.cta.discover': 'Faaliyetlerimizi keşfedin',
  'hero.cta.participate': 'Katıl',

  /* Kategorien */
  'cat.label': 'Çalışma alanlarımız',
  'cat.education': 'Eğitim & Öğrenme',
  'cat.culture': 'Kültür & Müzik',
  'cat.youth': 'Gençlik & Gönüllülük',
  'cat.integration': 'Entegrasyon & Katılım',
  'cat.cafe': 'Okuma Kafe',
  'cat.women': 'Kadın Platformu',

  /* News + Spotlight */
  'news.title': 'Derneğimizden Güncel Haberler',
  'news.readMore': 'Devamını oku',
  'news.all': 'Tüm duyuruları gör',
  'news.1.category': 'Eğitim Merkezi',
  'news.1.title': 'Fokus Eğitim Merkezi Açılıyor',
  'news.1.desc':
    'Yeni eğitim merkezimiz kapılarını açıyor: Öğrencilere keyifli bir öğrenme ortamında ders desteği ve rehberlik sunuyoruz. Faaliyetler ve başvuru hakkında bilgiyi doğrudan bizden alabilirsiniz.',
  'news.2.category': 'Müzik & Kültür',
  'news.2.title': 'Yeni Kurslar: Ney & Saz Dersleri',
  'news.2.desc':
    'Ney ve saz için yeni enstrüman kurslarımız başlıyor. Başvuru, tarihler ve sorularınız için bizimle iletişime geçebilirsiniz.',
  'news.3.category': 'Gençlik Platformu',
  'news.3.title': 'Philosophy Chillout: DIY Kitap Ayracı & Kitap Takası',
  'news.3.desc':
    'Kız öğrencilerine özel samimi bir akşam: Kısa film gösterimi, el yapımı kitap ayracı atölyesi, çay/kahve eşliğinde kitap takası ve sohbet.',
  'spotlight.label': 'Öne Çıkan',
  'spotlight.title': 'Fokus Eğitim Merkezi',
  'spotlight.text':
    'Keyifli bir ortamda ders desteği ve öğrenme rehberliği: Eğitim merkezimiz öğrencilere yolculuklarında destek oluyor.',
  'spotlight.cta': 'FOKUS Web Sitesine Git',
  'spotlight.imageAlt': 'Fokus Eğitim Merkezi',

  /* Veranstaltungen */
  'events.title': 'Sıradaki etkinlikler',
  'events.all': 'Tüm etkinlikler',
  'events.4.title': 'Okuma Kafe: Açık buluşma',

  /* Statistik & Spendenband */
  'impact.participants': 'Katılımcı',
  'impact.offers': 'Faaliyet',
  'impact.volunteers': 'Gönüllü',
  'band.title': 'Çalışmalarımız desteğinize ihtiyaç duyuyor!',
  'band.donate': 'Hemen bağış yap',

  /* Impact */
  'impact.eyebrow': 'Etkimiz',
  'impact.heading': 'Birlikte fark yaratıyoruz',
  'impact.years': 'Yıllık deneyim',
  'impact.students': 'Öğrenci',
  'impact.platforms': 'Platform',
  'impact.events': 'Etkinlik',

  /* Upcoming events */
  'events.eyebrow': 'Takvim',
  'events.heading': 'Yaklaşan Etkinlikler',
  'events.intro': 'Aramızda olun: Sıradaki etkinliklerimizi burada bulabilirsiniz.',
  'events.empty': 'Şu anda planlanmış bir etkinlik yok. Yakında tekrar uğrayın!',
  'events.register': 'Kayıt önerilir',
  'events.cta': 'Kayıt ol',
  'events.1.title': 'İftar & Buluşma',
  'events.1.audience': 'Herkese açık',
  'events.2.title': 'Çocuklar için Yaratıcı Atölye',
  'events.2.audience': 'Çocuklar için',
  'events.3.title': 'Gençler için Başvuru Eğitimi',
  'events.3.audience': 'Gençler için',

  /* Platforms */
  'platforms.eyebrow': 'Platformlar',
  'platforms.heading': 'Dernek çalışmamızın dört sütunu',
  'platforms.intro': 'Her yaş grubu ve her ihtiyaç için bizde uygun bir faaliyet var.',
  'platforms.kids.title': 'Çocuk Platformu',
  'platforms.kids.text':
    'Çocuklara öğrenme sevgisi aşılayan yaratıcı atölyeler, el işi etkinlikleri ve eğlenceli eğitimler.',
  'platforms.youth.title': 'Gençlik Platformu',
  'platforms.youth.text':
    'Atölyeler, piknikler, film geceleri ve kitap kulüpleri: Topluluk, paylaşım ve kendi fikirleriniz için bir alan.',
  'platforms.dialog.title': 'Diyalog Platformu',
  'platforms.dialog.text':
    'Güçlü bir toplumsal birliktelik için kültürlerarası buluşmalar, sohbetler ve uyum projeleri.',
  'platforms.career.badge': 'Öğrenme Merkezi',
  'platforms.career.title': 'Ders Desteği & Kariyer',
  'platforms.career.text':
    'Öğrenme merkezimizde sunduğumuz ders desteği ve kariyer seminerleri: Öğrencilere ve meslek hayatına yeni başlayanlara yolculuklarında eşlik ediyoruz.',
  'platforms.career.cta': "Fokus Nachhilfe'ye git",

  /* Partners */
  'partners.banner': 'İş Birliği',
  'partners.subtitle': 'Birlikte, birbirimiz için',
  'partners.text':
    'Aşağıdaki kurumları iş birliği ortaklarımız olarak sunmaktan onur duyuyoruz:',
  'partners.sponsors': 'Sponsorlarımız',
  'partners.logoAlt': '{name} logosu',

  /* Instagram */
  'instagram.eyebrow': 'Sosyal Medya',
  'instagram.heading': 'Bizi Instagram’da takip edin',
  'instagram.text':
    'Atölyelerimizden, etkinliklerimizden ve dernek hayatından kareler, doğrudan topluluğumuzdan.',
  'instagram.cta': "Instagram'da takip et",
  'instagram.postAlt': '{handle} Instagram paylaşımı',

  /* Footer */
  'footer.about':
    "Darmstadt'ta eğitim, kültür ve diyalog alanında faaliyet gösteren kar amacı gütmeyen bir derneğiz.",
  'footer.donateTitle': 'Bağış & Destek',
  'footer.bankTitle': 'Banka Bilgileri',
  'footer.accountHolder': 'Hesap Sahibi',
  'footer.bankName': 'Banka',
  'footer.paypal': 'PayPal ile doğrudan bağış yap',
  'footer.transfer': 'Banka Havalesi',
  'footer.contactTitle': 'İletişim',
  'footer.address': 'Adres',
  'footer.email': 'E-posta',
  'footer.phone': 'Telefon',
  'footer.imprint': 'Impressum (Künye)',
  'footer.privacy': 'Gizlilik Politikası',
  'footer.rights': 'Tüm hakları saklıdır.',
};

/* ------------------------------------------------------------------ */
/* EN                                                                  */
/* ------------------------------------------------------------------ */
const en: Dict = {
  /* Site / SEO */
  'site.name': 'Luisen Bildungsverein e.V.',
  'site.description':
    'Luisen Bildungsverein e.V. in Darmstadt – an association for education, culture and dialogue.',
  'home.title': 'Home',
  'home.description':
    'Luisen Bildungsverein e.V. in Darmstadt: education, culture and dialogue for children, young people and adults.',

  /* Navigation & CTA */
  'nav.home': 'Home',
  'nav.about': 'About Us',
  'nav.platforms': 'Platforms',
  'nav.news': 'News',
  'nav.contact': 'Contact',
  'cta.donate': 'Donate',
  'cta.join': 'Become a Member',
  'nav.tutoring': 'Tutoring',
  'nav.dialog': 'Dialogue & Integration',
  'nav.projects': 'Projects',
  'a11y.submenu': 'Open submenu',

  /* Allgemein */
  'common.more': 'Learn more',
  'common.contact': 'Get in touch',

  /* A11y */
  'a11y.skip': 'Skip to content',
  'a11y.menu': 'Open menu',
  'a11y.mainNav': 'Main navigation',
  'a11y.langSwitch': 'Choose language',
  'a11y.logo': 'Go to homepage',
  'a11y.legalNav': 'Legal information',
  'a11y.newTab': 'opens in a new tab',

  /* Hero */
  'hero.badge': 'Welcome to Luisen Bildungsverein e.V. in Darmstadt',
  'hero.title.before': 'Education, culture and ',
  'hero.title.highlight': 'dialogue',
  'hero.title.after': ' for our community',
  'hero.text':
    'From children to young people and adults: we offer educational support, cultural events and a space for dialogue for our community.',
  'hero.cta.offers': 'Our Programs',
  'hero.imageAlt': 'Event of Luisen Bildungsverein',
  'hero.illustrationAlt': 'Illustration: education, culture and dialogue',
  'hero.card.line1': 'For children, young people',
  'hero.card.line2': 'and adults',

    /* Hero (kompakt) */
  'hero.slogan.before': 'Learn, meet and ',
  'hero.slogan.highlight': 'create',
  'hero.slogan.after': ' together.',
  'hero.lead':
    'Luisen Bildungsverein e.V. in Darmstadt brings together education, culture and dialogue for children, young people and adults.',
  'hero.cta.discover': 'Discover our programs',
  'hero.cta.participate': 'Get involved',

  /* Kategorien */
  'cat.label': 'Our areas of work',
  'cat.education': 'Education & Learning',
  'cat.culture': 'Culture & Music',
  'cat.youth': 'Youth & Engagement',
  'cat.integration': 'Integration & Participation',
  'cat.cafe': 'Reading Café',
  'cat.women': 'Women’s Platform',

  /* News + Spotlight */
  'news.title': 'Latest News from Our Association',
  'news.readMore': 'Read More',
  'news.all': 'View All News',
  'news.1.category': 'Learning Center',
  'news.1.title': 'Opening of the Fokus Learning Center',
  'news.1.desc':
    'Our new learning center opens its doors: Offering tutoring and academic support for students in a pleasant learning environment. Contact us for course details and registration.',
  'news.2.category': 'Music & Culture',
  'news.2.title': 'New Courses: Ney & Saz Lessons',
  'news.2.desc':
    'We are starting new instrumental courses for Ney and Saz. Feel free to contact us for registration, schedules, and questions.',
  'news.3.category': 'Youth Platform',
  'news.3.title': 'Philosophy Chillout: DIY Bookmarks & Book Swap',
  'news.3.desc':
    'A cozy evening for female students & girls: Short film screening, DIY bookmark crafting, book swap, tea/coffee, and warm conversations.',
  'spotlight.label': 'Spotlight',
  'spotlight.title': 'Fokus Learning Center',
  'spotlight.text':
    'Tutoring and learning support in a inspiring environment: Our learning center guides students on their path to success.',
  'spotlight.cta': 'Visit FOKUS Website',
  'spotlight.imageAlt': 'Fokus Learning Center',

  /* Veranstaltungen */
  'events.title': 'Next events',
  'events.all': 'All events',
  'events.4.title': 'Reading Café: open meet-up',

  /* Statistik & Spendenband */
  'impact.participants': 'Participants',
  'impact.offers': 'Programs',
  'impact.volunteers': 'Volunteers',
  'band.title': 'Our work needs your support!',
  'band.donate': 'Donate now',

  /* Impact */
  'impact.eyebrow': 'Our Impact',
  'impact.heading': 'Together we make a difference',
  'impact.years': 'Years of experience',
  'impact.students': 'Students',
  'impact.platforms': 'Platforms',
  'impact.events': 'Events',

  /* Upcoming events */
  'events.eyebrow': 'Calendar',
  'events.heading': 'Upcoming Events',
  'events.intro': 'Join us: here you can find our next dates.',
  'events.empty': 'No events are planned at the moment. Please check back soon!',
  'events.register': 'Registration welcome',
  'events.cta': 'Register',
  'events.1.title': 'Iftar & Encounter',
  'events.1.audience': 'Open to everyone',
  'events.2.title': "Kids' Creative Workshop",
  'events.2.audience': 'For children',
  'events.3.title': 'Job Application Training for Young People',
  'events.3.audience': 'For young people',

  /* Platforms */
  'platforms.eyebrow': 'Platforms',
  'platforms.heading': 'Four pillars of our association’s work',
  'platforms.intro': 'For every age group and every need, we have the right program.',
  'platforms.kids.title': 'Kids Platform',
  'platforms.kids.text':
    'Creative workshops, crafting activities and playful educational programs that bring children the joy of learning.',
  'platforms.youth.title': 'Youth Platform',
  'platforms.youth.text':
    'Workshops, picnics, movie nights and book clubs: a space for community, exchange and your own ideas.',
  'platforms.dialog.title': 'Dialogue Platform',
  'platforms.dialog.text':
    'Intercultural encounters, conversations and projects for a strong sense of togetherness in society.',
  'platforms.career.badge': 'Learning Center',
  'platforms.career.title': 'Tutoring & Career',
  'platforms.career.text':
    'Tutoring and career seminars at our learning center: we support students and young professionals on their journey.',
  'platforms.career.cta': 'Go to Fokus Nachhilfe',

  /* Partners */
  'partners.banner': 'Cooperation',
  'partners.subtitle': 'Together for one another',
  'partners.text':
    'It is an honour for us to introduce the following institutions as our cooperation partners:',
  'partners.sponsors': 'Our Sponsors',
  'partners.logoAlt': '{name} logo',

  /* Instagram */
  'instagram.eyebrow': 'Social Media',
  'instagram.heading': 'Follow us on Instagram',
  'instagram.text':
    'Glimpses of our workshops, events and club life, straight from our community.',
  'instagram.cta': 'Follow on Instagram',
  'instagram.postAlt': 'Instagram post by {handle}',

  /* Footer */
  'footer.about':
    'We are a non-profit association in Darmstadt dedicated to education, culture and dialogue.',
  'footer.donateTitle': 'Donate & Support',
  'footer.bankTitle': 'Bank Details',
  'footer.accountHolder': 'Account holder',
  'footer.bankName': 'Bank',
  'footer.paypal': 'Donate directly via PayPal',
  'footer.transfer': 'Bank transfer',
  'footer.contactTitle': 'Contact',
  'footer.address': 'Address',
  'footer.email': 'Email',
  'footer.phone': 'Phone',
  'footer.imprint': 'Legal Notice',
  'footer.privacy': 'Privacy Policy',
  'footer.rights': 'All rights reserved.',
};

export const ui = { de, tr, en } as const;