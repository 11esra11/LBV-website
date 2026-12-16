import type { L } from './common';
import type { IconName, Tone } from '../components/ui/theme';
import type { EventCategory } from './events';

export interface ThemeContent {
  tone: Tone;
  eventCategory: EventCategory;
  platformSub: boolean; // true → Breadcrumb über "Plattformen"
  hero: string;
  gallery: string[];
  offers: { icon: IconName; tone: Tone; image?: string; text: L<{ title: string; text: string }> }[];
  copy: L<{
    eyebrow: string; title: string; intro: string; body: string[];
    offersTitle: string; galleryTitle: string; eventsTitle: string; ctaTitle: string; ctaText: string;
  }>;
}
export type ThemeKey = 'dialog' | 'kids' | 'youth' | 'women';

const shared = {
  offersTitle: { de: 'Was wir anbieten', tr: 'Neler sunuyoruz', en: 'What we offer' },
  galleryTitle: { de: 'Eindrücke', tr: 'Kareler', en: 'Impressions' },
  eventsTitle: { de: 'Kommende Veranstaltungen', tr: 'Yaklaşan etkinlikler', en: 'Upcoming events' },
};

export const themes: Record<ThemeKey, ThemeContent> = {
  /* ------------------------------ Dialog ------------------------------ */
  dialog: {
    tone: 'primary',
    eventCategory: 'dialog',
    platformSub: false,
    hero: '/pages/dialog-hero.jpg',
    // if you don't want a placeholder remove images from here (holds up to 6 images)
    gallery: [
      '/pages/dialog-1.jpg',
      '/pages/dialog-2.jpg',
      '/pages/dialog-3.jpg',
      '/pages/dialog-4.jpg',
      '/pages/dialog-5.jpg',
      '/pages/dialog-6.jpg',
    ],
    offers: [
      {
        icon: 'globe',
        tone: 'primary',
        image: '/pages/dialog-offer-1.jpg',
        text: {
          de: { title: 'Interkulturelle Begegnungen', text: 'Offene Treffen, Gesprächsabende und gemeinsames Essen, etwa beim Iftar, laden zum Kennenlernen ein.' },
          tr: { title: 'Kültürlerarası buluşmalar', text: 'Açık buluşmalar, sohbet akşamları ve iftar gibi ortak yemekler tanışmaya davet eder.' },
          en: { title: 'Intercultural encounters', text: 'Open meet-ups, conversation evenings and shared meals such as iftar invite people to get to know each other.' },
        },
      },
      {
        icon: 'bulb',
        tone: 'accent',
        image: '/pages/dialog-offer-2.jpg',
        text: {
          de: { title: 'Seminare & Vorträge', text: 'Vorträge und Seminare zu Gesellschaft, Bildung und Zusammenleben, mit Raum für Fragen und Austausch.' },
          tr: { title: 'Seminer & konferanslar', text: 'Toplum, eğitim ve birlikte yaşam üzerine sunumlar ve seminerler; soru ve paylaşım için alan bırakır.' },
          en: { title: 'Seminars & talks', text: 'Talks and seminars on society, education and living together, with room for questions and exchange.' },
        },
      },
      {
        icon: 'handshake',
        tone: 'leaf',
        image: '/pages/dialog-offer-3.jpg',
        text: {
          de: { title: 'Projekte für das Miteinander', text: 'Gemeinsame Aktionen mit Nachbarschaft, Schulen und Partnern stärken den Zusammenhalt vor Ort.' },
          tr: { title: 'Birlikteliği güçlendiren projeler', text: 'Mahalle, okullar ve ortaklarla yapılan ortak etkinlikler yerel dayanışmayı güçlendirir.' },
          en: { title: 'Projects for togetherness', text: 'Joint activities with neighbours, schools and partners strengthen cohesion locally.' },
        },
      },
    ],
    copy: {
      de: {
        eyebrow: 'Dialog & Integration', title: 'Begegnung schafft Verständnis',
        intro: 'Wir bringen Menschen unterschiedlicher Kulturen und Lebenswelten ins Gespräch: offen, respektvoll und auf Augenhöhe.',
        body: [
          'Interkultureller Dialog ist für uns gelebter Alltag. In Gesprächsrunden, bei gemeinsamen Essen und in Projekten lernen Menschen einander kennen, teilen Erfahrungen und entdecken Gemeinsamkeiten.',
          'Unsere Veranstaltungen stehen allen offen, unabhängig von Herkunft, Religion oder Alter. Wer neu in Darmstadt ist, findet bei uns schnell Anschluss.',
        ],
        ...{ offersTitle: shared.offersTitle.de, galleryTitle: shared.galleryTitle.de, eventsTitle: shared.eventsTitle.de },
        ctaTitle: 'Machen Sie mit!', ctaText: 'Ob als Gast, Mitgestalter oder Kooperationspartner: Wir freuen uns auf Sie.',
      },
      tr: {
        eyebrow: 'Diyalog & Entegrasyon', title: 'Buluşmak, anlayış doğurur',
        intro: 'Farklı kültürlerden ve yaşam dünyalarından insanları açık, saygılı ve eşit düzeyde sohbete davet ediyoruz.',
        body: [
          'Kültürlerarası diyalog bizim için gündelik hayatın parçası. Sohbet toplantılarında, ortak yemeklerde ve projelerde insanlar birbirini tanır, deneyimlerini paylaşır ve ortak noktalarını keşfeder.',
          'Etkinliklerimiz köken, inanç ve yaş fark etmeksizin herkese açıktır. Darmstadt’a yeni gelenler bizde kolayca çevre edinir.',
        ],
        ...{ offersTitle: shared.offersTitle.tr, galleryTitle: shared.galleryTitle.tr, eventsTitle: shared.eventsTitle.tr },
        ctaTitle: 'Siz de katılın!', ctaText: 'Misafir, birlikte üreten ya da iş birliği ortağı olarak: sizi aramızda görmekten mutluluk duyarız.',
      },
      en: {
        eyebrow: 'Dialogue & Integration', title: 'Encounters create understanding',
        intro: 'We bring people from different cultures and walks of life into conversation: openly, respectfully and as equals.',
        body: [
          'Intercultural dialogue is part of our everyday life. In discussion rounds, shared meals and joint projects, people get to know each other, share experiences and discover what they have in common.',
          'Our events are open to everyone, regardless of background, faith or age. Anyone new to Darmstadt quickly finds connection with us.',
        ],
        ...{ offersTitle: shared.offersTitle.en, galleryTitle: shared.galleryTitle.en, eventsTitle: shared.eventsTitle.en },
        ctaTitle: 'Join in!', ctaText: 'As a guest, co-creator or cooperation partner: we look forward to meeting you.',
      },
    },
  },

  /* ------------------------------ Kinder ------------------------------ */
  kids: {
    tone: 'accent',
    eventCategory: 'kids',
    platformSub: true,
    hero: '/pages/kids-hero.jpg',
    // holds up to 6 images
    gallery: [
      '/pages/kids-1.jpg', 
      '/pages/kids-2.jpg', 
      '/pages/kids-3.jpg'
    ],
    offers: [
      { icon: 'palette', 
        tone: 'accent', 
        image: '/pages/kids-offer-1.jpg',
        text: {
        de: { title: 'Kreativ-Workshops', text: 'Basteln, Malen und Gestalten fördern Fantasie und Feinmotorik.' },
        tr: { title: 'Yaratıcı atölyeler', text: 'El işi, resim ve tasarım hayal gücünü ve ince motor becerilerini geliştirir.' },
        en: { title: 'Creative workshops', text: 'Crafting, painting and making encourage imagination and fine motor skills.' } } },
      { icon: 'puzzle', 
        tone: 'primary', 
        image: '/pages/kids-offer-2.jpg',
        text: {
        de: { title: 'Spielen & Lernen', text: 'Spiele rund um Sprache, Zahlen und Natur machen Lernen zum Erlebnis.' },
        tr: { title: 'Oyun & öğrenme', text: 'Dil, sayılar ve doğa etrafındaki oyunlar öğrenmeyi bir deneyime dönüştürür.' },
        en: { title: 'Play & learn', text: 'Games around language, numbers and nature turn learning into an experience.' } } },
      { icon: 'book', 
        tone: 'leaf', 
        image: '/pages/kids-offer-3.jpg',
        text: {
        de: { title: 'Vorlesen & Entdecken', text: 'Geschichten, Lieder und kleine Entdeckungsreisen wecken Neugier.' },
        tr: { title: 'Masal & keşif', text: 'Hikâyeler, şarkılar ve küçük keşif gezileri merakı uyandırır.' },
        en: { title: 'Stories & discovery', text: 'Stories, songs and small discovery trips spark curiosity.' } } },
    ],
    copy: {
      de: {
        eyebrow: 'Kinderplattform', title: 'Spielerisch lernen, kreativ entdecken',
        intro: 'Spielbasierte, kreative und fröhliche Bildungsworkshops für kleine Kinder.',
        body: [
          'In unseren Workshops basteln, malen, spielen und entdecken Kinder gemeinsam. Lernen geschieht dabei nebenbei und mit viel Freude, ganz nach unserem Grundsatz „Lernen und Leben mit Freude“.',
          'Kleine Gruppen und liebevolle Betreuung sorgen dafür, dass sich jedes Kind wohlfühlt und gesehen wird.',
        ],
        ...{ offersTitle: shared.offersTitle.de, galleryTitle: shared.galleryTitle.de, eventsTitle: shared.eventsTitle.de },
        ctaTitle: 'Ihr Kind ist willkommen!', ctaText: 'Fragen zu Terminen und Anmeldung beantworten wir gerne.',
      },
      tr: {
        eyebrow: 'Çocuk Platformu', title: 'Oynayarak öğren, yaratıcı keşfet',
        intro: 'Küçük çocuklar için oyun temelli, yaratıcı ve neşeli eğitim atölyeleri.',
        body: [
          'Atölyelerimizde çocuklar birlikte el işi yapar, resim çizer, oynar ve keşfeder. Öğrenme bu sırada kendiliğinden ve büyük bir keyifle gerçekleşir; tam da “Sevinçle öğrenmek ve yaşamak” ilkemiz gibi.',
          'Küçük gruplar ve özenli ilgi, her çocuğun kendini iyi hissetmesini ve görülmesini sağlar.',
        ],
        ...{ offersTitle: shared.offersTitle.tr, galleryTitle: shared.galleryTitle.tr, eventsTitle: shared.eventsTitle.tr },
        ctaTitle: 'Çocuğunuz aramıza hoş geldi!', ctaText: 'Tarihler ve kayıt hakkındaki sorularınızı memnuniyetle yanıtlarız.',
      },
      en: {
        eyebrow: 'Kids Platform', title: 'Learn through play, discover creatively',
        intro: 'Play-based, creative and cheerful educational workshops for young children.',
        body: [
          'In our workshops, children craft, paint, play and explore together. Learning happens along the way and with plenty of joy, true to our principle “learning and living with joy”.',
          'Small groups and caring supervision make sure every child feels comfortable and seen.',
        ],
        ...{ offersTitle: shared.offersTitle.en, galleryTitle: shared.galleryTitle.en, eventsTitle: shared.eventsTitle.en },
        ctaTitle: 'Your child is welcome!', ctaText: 'We are happy to answer questions about dates and registration.',
      },
    },
  },

    /* ------------------------------ Jugend ------------------------------ */
  youth: {
    tone: 'leaf',
    eventCategory: 'youth',
    platformSub: true,
    hero: '/pages/youth-hero.jpg',
    // holds up to 6 images
    gallery: [
      '/pages/youth-1.jpg', 
      '/pages/youth-2.jpg', 
      '/pages/youth-3.jpg',
      '/pages/youth-4.jpg',
      '/pages/youth-6.jpg',
      '/pages/youth-5.jpg',
      '/pages/youth-9.jpg',
      '/pages/youth-8.jpg',
      '/pages/youth-7.jpg',
    ],
    offers: [
      { icon: 'palette', 
        tone: 'leaf', 
        image: '/pages/youth-offer-1.jpg',
        text: {
        de: { title: 'Kreative Workshops', text: 'Gemeinsames Gestalten und Basteln: von Kerzen-Workshops und Lesezeichen über Plätzchenverzieren bis hin zu Grußkarten.' },
        tr: { title: 'Yaratıcı atölyeler', text: 'Mum yapımı ve kitap ayracı tasarımından kurabiye süslemeye ve özel gün kartlarına kadar birlikte üretmeye dayalı keyifli çalışmalar.' },
        en: { title: 'Creative workshops', text: 'Hands-on crafting sessions: from candle-making workshops and bookmarks to cookie decorating and greeting cards.' } } },
      { icon: 'sparkles', 
        tone: 'accent', 
        image: '/pages/youth-offer-2.jpg',
        text: {
        de: { title: 'Gemeinschaft & Kulturabende', text: 'Gemütliche Iftar-Abende und saisonale Treffen wie unser Weihnachts-Event mit Punsch – in herzlicher, lebendiger Atmosphäre.' },
        tr: { title: 'Kültür & dayanışma buluşmaları', text: 'Samimi iftar sofraları ve sıcak punsch eşliğinde kış/Noel buluşmaları gibi herkesin kaynaştığı canlı ve sıcak ortamlar.' },
        en: { title: 'Community & cultural evenings', text: 'Warm Iftar dinners and seasonal get-togethers like our winter event with punch—full of lively energy and easygoing conversation.' } } },
      { icon: 'music', 
        tone: 'primary', 
        image: '/pages/youth-offer-3.jpg',
        text: {
        de: { title: 'Freizeit, Musik & Girls’ Nights', text: 'Abwechslungsreiche Abende mit Gesellschaftsspielen, Musik, Gesang, Tanz und Henna-Malerei in entspannter Runde.' },
        tr: { title: 'Eğlence, müzik & Girls’ Night', text: 'Kutu oyunları, müzik, şarkı, dans ve kına (henna) etkinlikleriyle dolu neşeli gençlik akşamları.' },
        en: { title: 'Leisure, music & Girls’ Nights', text: 'Fun evenings featuring board games, music, singing, dancing and henna art in a relaxed setting.' } } },
    ],
    copy: {
      de: {
        eyebrow: 'Jugendplattform', title: 'Gemeinsam erleben, kreativ gestalten',
        intro: 'Kreative Workshops, gemeinsame Feste, Girls’ Nights und Picknicks für Jugendliche und junge Erwachsene.',
        body: [
          'Unsere Jugendplattform ist ein offener, lebendiger Treffpunkt, an dem junge Menschen zusammenkommen, lachen, kreativ werden und neue Freundschaften knüpfen.',
          'Ob Kerzen- und Bastel-Workshops, gemütliche Iftar- und Weihnachtsabende mit Punsch, spielerische Girls’ Nights mit Musik und Henna oder Picknicks im Freien: Bei uns steht das Miteinander im Mittelpunkt.',
        ],
        ...{ offersTitle: shared.offersTitle.de, galleryTitle: shared.galleryTitle.de, eventsTitle: shared.eventsTitle.de },
        ctaTitle: 'Sei dabei!', ctaText: 'Schreib uns, wir freuen uns auf dich.',
      },
      tr: {
        eyebrow: 'Gençlik Platformu', title: 'Birlikte paylaş, yaratıcı üret',
        intro: 'Gençler ve genç yetişkinler için yaratıcı atölyeler, kültür buluşmaları, Girls’ Night etkinlikleri ve piknikler.',
        body: [
          'Gençlik Platformumuz; gençlerin bir araya geldiği, birlikte ürettiği, eğlendiği ve yeni dostluklar kurduğu samimi ve canlı bir buluşma noktasıdır.',
          'Mum ve kitap ayracı atölyelerinden iftar sofralarına, punsch eşliğinde kış buluşmalarından müzikli ve hennalı Girls’ Night akşamlarına ve açık hava pikniklerine kadar her etkinlikte sıcak bir topluluk ruhu yaşatıyoruz.',
        ],
        ...{ offersTitle: shared.offersTitle.tr, galleryTitle: shared.galleryTitle.tr, eventsTitle: shared.eventsTitle.tr },
        ctaTitle: 'Sen de katıl!', ctaText: 'Bize yaz, seni de aramızda görelim.',
      },
      en: {
        eyebrow: 'Youth Platform', title: 'Experience together, create together',
        intro: 'Creative workshops, seasonal gatherings, Girls’ Nights and outdoor picnics for youth and young adults.',
        body: [
          'Our Youth Platform is a welcoming, lively space where young people come together, get creative, have fun and build lasting friendships.',
          'From candle and bookmark workshops to warm Iftar dinners, winter punch nights, Girls’ Nights with music and henna, and outdoor picnics—togetherness is at the heart of everything we do.',
        ],
        ...{ offersTitle: shared.offersTitle.en, galleryTitle: shared.galleryTitle.en, eventsTitle: shared.eventsTitle.en },
        ctaTitle: 'Join us!', ctaText: 'Write to us—we would love to welcome you.',
      },
    },
  },


  /* ------------------------------ Frauen ------------------------------ */
  women: {
    tone: 'leaf',
    eventCategory: 'women',
    platformSub: true,
    hero: '/pages/women-hero.jpg',
    // holds up to 6 images
    gallery: [
      '/pages/women-1.jpg', 
      '/pages/women-2.jpg', 
      '/pages/women-3.jpg'
    ],
    offers: [
      { icon: 'coffee', tone: 'accent', text: {
        de: { title: 'Soziale Treffen', text: 'Offene Treffen bei Tee und Gebäck, zum Kennenlernen, Reden und Ankommen.' },
        tr: { title: 'Sosyal buluşmalar', text: 'Çay ve ikram eşliğinde tanışma, sohbet ve alışma buluşmaları.' },
        en: { title: 'Social meet-ups', text: 'Open meet-ups over tea and pastries to get to know each other, talk and settle in.' } } },
      { icon: 'music', tone: 'primary', text: {
        de: { title: 'Kulturelle Angebote', text: 'Musik, Handarbeit, Lesungen und Ausflüge, gestaltet nach den Interessen der Teilnehmerinnen.' },
        tr: { title: 'Kültürel etkinlikler', text: 'Katılımcıların ilgisine göre müzik, el sanatları, okuma ve geziler.' },
        en: { title: 'Cultural activities', text: 'Music, crafts, readings and outings, shaped by the participants’ interests.' } } },
      { icon: 'sprout', tone: 'leaf', text: {
        de: { title: 'Persönliche Entwicklung', text: 'Impulse und Gesprächsrunden, die stärken, inspirieren und Mut machen.' },
        tr: { title: 'Kişisel gelişim', text: 'Güçlendiren, ilham veren ve cesaret katan sunumlar ve sohbet toplantıları.' },
        en: { title: 'Personal development', text: 'Inputs and discussion rounds that empower, inspire and encourage.' } } },
    ],
    copy: {
      de: {
        eyebrow: 'Frauenplattform', title: 'Begegnung, Austausch, Entfaltung',
        intro: 'Soziale, kulturelle und persönlichkeitsbildende Treffen für Frauen in vertrauter Atmosphäre.',
        body: [
          'Die Frauenplattform schafft Raum zum Ankommen, Kennenlernen und Wachsen. In entspannter Atmosphäre treffen sich Frauen verschiedener Generationen und Herkunft.',
          'Ob Gesprächsrunde, kulturelles Angebot oder Impuls zur persönlichen Entwicklung: Gestaltet wird gemeinsam und nach den Interessen der Teilnehmerinnen.',
        ],
        ...{ offersTitle: shared.offersTitle.de, galleryTitle: shared.galleryTitle.de, eventsTitle: shared.eventsTitle.de },
        ctaTitle: 'Herzlich willkommen!', ctaText: 'Wir freuen uns auf Ihren Besuch. Schreiben Sie uns, wenn Sie Fragen haben.',
      },
      tr: {
        eyebrow: 'Kadın Platformu', title: 'Buluşma, paylaşım, gelişim',
        intro: 'Kadınlar için tanıdık bir ortamda sosyal, kültürel ve kişisel gelişim buluşmaları.',
        body: [
          'Kadın Platformu; alışmak, tanışmak ve gelişmek için alan açar. Rahat bir ortamda farklı kuşaklardan ve kökenlerden kadınlar bir araya gelir.',
          'Sohbet toplantısı, kültürel etkinlik ya da kişisel gelişim için bir ilham: her şey birlikte ve katılımcıların ilgisine göre şekillenir.',
        ],
        ...{ offersTitle: shared.offersTitle.tr, galleryTitle: shared.galleryTitle.tr, eventsTitle: shared.eventsTitle.tr },
        ctaTitle: 'Hoş geldiniz!', ctaText: 'Sizi aramızda görmekten mutluluk duyarız. Sorularınız için bize yazın.',
      },
      en: {
        eyebrow: 'Women’s Platform', title: 'Encounter, exchange, growth',
        intro: 'Social, cultural and personal-development meet-ups for women in a familiar atmosphere.',
        body: [
          'The Women’s Platform creates space to arrive, meet and grow. In a relaxed atmosphere, women of different generations and backgrounds come together.',
          'Whether a discussion round, a cultural activity or an impulse for personal development: everything is shaped together and around the participants’ interests.',
        ],
        ...{ offersTitle: shared.offersTitle.en, galleryTitle: shared.galleryTitle.en, eventsTitle: shared.eventsTitle.en },
        ctaTitle: 'A warm welcome!', ctaText: 'We look forward to your visit. Write to us if you have any questions.',
      },
    },
  },
};