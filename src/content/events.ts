import type { L } from './common';

export type EventCategory = 'dialog' | 'kids' | 'youth' | 'women' | 'culture' | 'tutoring';

export interface AppEvent {
  id: string;
  iso: string;
  time: string;
  location: string;
  category: EventCategory;
  text: L<{ title: string; desc: string }>;
}

export const events: AppEvent[] = [
  {
    id: 'lesecafe-frauentreff',
    iso: '2026-11-21',
    time: '14:00',
    location: 'Lesecafé Darmstadt',
    category: 'women',
    text: {
      de: { title: 'Frauentreff im Lesecafé', desc: 'Offener Austausch bei Tee und Gebäck.' },
      tr: { title: 'Okuma Kafe’de kadınlar buluşması', desc: 'Çay eşliğinde açık sohbet.' },
      en: { title: 'Women’s meet-up at the Reading Café', desc: 'Open exchange over tea and pastries.' },
    },
  },
  {
    id: 'kinder-kreativ-workshop',
    iso: '2026-11-28',
    time: '10:00',
    location: 'Vereinsräume Darmstadt',
    category: 'kids',
    text: {
      de: { title: 'Kinder-Kreativ-Workshop', desc: 'Basteln, malen und gestalten für Kinder.' },
      tr: { title: 'Çocuklar için Yaratıcı Atölye', desc: 'Çocuklar için el işi, resim ve tasarım.' },
      en: { title: 'Kids’ Creative Workshop', desc: 'Crafting, painting and creating for children.' },
    },
  },

    {
    id: 'henna-abend-2',
    iso: '2026-10-23',
    time: '17:00',
    location: 'Schleiermacherstraße 20a, 64283 Darmstadt',
    category: 'dialog',
    text: {
      de: {
        title: '2. Traditioneller Henna-Abend',
        desc: 'Ein festlicher Kulturabend mit Musik, Henna-Malerei, traditionellen Köstlichkeiten und herzlicher Begegnung.',
      },
      tr: {
        title: '2. Geleneksel Kına Gecesi (Henna-Abend)',
        desc: 'Müzik, kına sanatı, geleneksel ikramlar ve samimi sohbetlerle dolu renkli bir kültür akşamı.',
      },
      en: {
        title: '2nd Traditional Henna Evening',
        desc: 'A festive cultural evening featuring music, henna art, traditional treats and warm intercultural exchange.',
      },
    },
  },
  {
    id: 'dialog-plaetzchen-workshop',
    iso: '2026-12-18',
    time: '17:00',
    location: 'Fokus Lernzentrum',
    category: 'dialog',
    text: {
      de: {
        title: 'Plätzchen-Workshop & Wintertreff',
        desc: 'Gemeinsames Backen und Verzieren von Plätzchen in gemütlicher vorweihnachtlicher Atmosphäre.',
      },
      tr: {
        title: 'Kurabiye Atölyesi (Plätzchen-Workshop)',
        desc: 'Sıcak kış atmosferinde birlikte kurabiye pişirdiğimiz ve süslediğimiz keyifli buluşma.',
      },
      en: {
        title: 'Cookie Baking Workshop & Winter Get-Together',
        desc: 'Baking and decorating seasonal cookies together in a cosy pre-Christmas atmosphere.',
      },
    },
  },

  {
    id: 'iftar-begegnung',
    iso: '2027-02-13',
    time: '17:45',
    location: 'Arheilgen, Darmstadt',
    category: 'dialog',
    text: {
      de: {
        title: 'Iftar & Begegnung',
        desc: 'Gemeinsames Fastenbrechen und herzlicher Austausch – offen für Nachbarinnen, Nachbarn und Freunde.',
      },
      tr: {
        title: 'İftar & Buluşma',
        desc: 'Komşularımız ve dostlarımızla bir araya geldiğimiz, herkese açık ortak iftar sofrası.',
      },
      en: {
        title: 'Iftar & Encounter',
        desc: 'Breaking the fast together with warm conversation—open to neighbours, friends and all guests.',
      },
    },
  },

  {
    id: 'jugend-weihnachtsevent',
    iso: '2026-12-12',
    time: '16:00',
    location: 'Fokus Lernzentrum',
    category: 'youth',
    text: {
      de: {
        title: 'Weihnachts-Event: Punsch, Plätzchen & Karten',
        desc: 'Gemütlicher Winterabend mit warmem Punsch, gemeinsamem Plätzchenverzieren und dem Basteln von Weihnachtskarten.',
      },
      tr: {
        title: 'Kış & Noel Buluşması: Punsch, Kurabiye & Kart Atölyesi',
        desc: 'Sıcak punsch eşliğinde kurabiye süslediğimiz ve tebrik kartları hazırladığımız keyifli kış akşamı.',
      },
      en: {
        title: 'Winter & Christmas Event: Punch, Cookies & Cards',
        desc: 'Cosy winter evening with warm punch, cookie decorating and crafting seasonal greeting cards together.',
      },
    },
  },

  {
    id: 'musik-kurse',
    iso: '2026-12-19',
    time: '17:00',
    location: 'LBV Darmstadt',
    category: 'culture',
    text: {
      de: { title: 'Musik-Kurse: Geige, Gitarre & Ney', desc: 'Geige (7–10 J.), Gitarre & Ney für Anfänger (80 € pro Kurs). Info & Anmeldung (WhatsApp): +49 152 13019632.' },
      tr: { title: 'Müzik Kursları: Keman, Gitar & Ney', desc: 'Çocuklar için Keman (7–10 yaş), yeni başlayanlar için Gitar & Ney (kurs başına 80 €). Kayıt (WhatsApp): +49 152 13019632.' },
      en: { title: 'Music Courses: Violin, Guitar & Ney', desc: 'Violin (ages 7–10), Guitar & Ney for beginners (€80 per course). Info & registration (WhatsApp): +49 152 13019632.' },
    },
  },

  {
    id: 'weltreise-kulturabend',
    iso: '2027-01-24',
    time: '17:00',
    location: 'Vereinsräume Darmstadt',
    category: 'youth',
    text: {
      de: {
        title: 'Weltreise-Abend: Kulturen entdecken & genießen',
        desc: 'Verschiedene Länderstationen mit Essen, Musik und Traditionen – inklusive eigenem Kultur-Reisepass zum Abstempeln und frisch gebackenen Waffeln!',
      },
      tr: {
        title: 'Kültürler Yolculuğu: Ülke İstasyonları & Waffle Akşamı',
        desc: 'Farklı ülkelerin yemekleri, müzikleri ve kültürleriyle tanışacağınız istasyonlar, damgalı özel kültür pasaportu ve taze waffle ikramı!',
      },
      en: {
        title: 'World Tour Night: Discover & Taste Cultures',
        desc: 'Country stations showcasing food, music and traditions—complete with your own stampable culture passport and freshly baked waffles!',
      },
    },
  },

  {
    id: 'jugend-iftar',
    iso: '2027-02-27',
    time: '18:00',
    location: 'Vereinsräume Darmstadt',
    category: 'youth',
    text: {
      de: {
        title: 'Gemeinsamer Jugend-Iftar',
        desc: 'Herzliches Fastenbrechen in geselliger Runde mit gutem Essen, Gesprächen und Gemeinschaft für Jugendliche und Studierende.',
      },
      tr: {
        title: 'Gençlik İftar Buluşması',
        desc: 'Gençler ve üniversite öğrencileri için samimi sohbetler ve ortak sofra eşliğinde sıcak bir iftar akşamı.',
      },
      en: {
        title: 'Youth Community Iftar',
        desc: 'Warm breaking of the fast together with good food, lively conversation and community for youth and students.',
      },
    },
  },
];