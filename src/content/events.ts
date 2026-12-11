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
    id: 'bewerbungstraining',
    iso: '2026-12-05',
    time: '16:00',
    location: 'Lernzentrum Darmstadt',
    category: 'youth',
    text: {
      de: { title: 'Bewerbungstraining für Jugendliche', desc: 'Lebenslauf, Anschreiben, Vorstellungsgespräch.' },
      tr: { title: 'Gençler için Başvuru Eğitimi', desc: 'Özgeçmiş, ön yazı ve iş görüşmesi.' },
      en: { title: 'Job Application Training for Young People', desc: 'CV, cover letter and job interview.' },
    },
  },
  {
    id: 'dialogabend',
    iso: '2026-12-12',
    time: '18:30',
    location: 'Vereinsräume Darmstadt',
    category: 'dialog',
    text: {
      de: { title: 'Dialogabend: Zusammenleben in Darmstadt', desc: 'Gesprächsrunde mit Gästen aus der Stadtgesellschaft.' },
      tr: { title: 'Diyalog Akşamı: Darmstadt’ta birlikte yaşam', desc: 'Şehirden konuklarla sohbet toplantısı.' },
      en: { title: 'Dialogue evening: living together in Darmstadt', desc: 'Discussion round with guests from the city.' },
    },
  },
  {
    id: 'musik-kurse',
    iso: '2026-12-19',
    time: '17:00',
    location: 'Schleiermacherstraße 20a, 64283 Darmstadt',
    category: 'culture',
    text: {
      de: { title: 'Musik-Kurse: Geige, Gitarre & Ney', desc: 'Geige (7–10 J.), Gitarre & Ney für Anfänger (80 € pro Kurs). Info & Anmeldung (WhatsApp): +49 152 13019632.' },
      tr: { title: 'Müzik Kursları: Keman, Gitar & Ney', desc: 'Çocuklar için Keman (7–10 yaş), yeni başlayanlar için Gitar & Ney (kurs başına 80 €). Kayıt (WhatsApp): +49 152 13019632.' },
      en: { title: 'Music Courses: Violin, Guitar & Ney', desc: 'Violin (ages 7–10), Guitar & Ney for beginners (€80 per course). Info & registration (WhatsApp): +49 152 13019632.' },
    },
  },
  {
    id: 'iftar-begegnung',
    iso: '2027-02-20',
    time: '18:00',
    location: 'Vereinsräume Darmstadt',
    category: 'dialog',
    text: {
      de: { title: 'Iftar & Begegnung', desc: 'Gemeinsames Fastenbrechen, offen für alle.' },
      tr: { title: 'İftar & Buluşma', desc: 'Herkese açık ortak iftar.' },
      en: { title: 'Iftar & Encounter', desc: 'Breaking the fast together, open to everyone.' },
    },
  },
  {
    id: 'herbstpicknick',
    iso: '2026-10-11',
    time: '13:00',
    location: 'Darmstadt',
    category: 'youth',
    text: {
      de: { title: 'Herbstpicknick', desc: 'Gemeinsamer Nachmittag im Freien.' },
      tr: { title: 'Sonbahar pikniği', desc: 'Açık havada ortak bir öğleden sonra.' },
      en: { title: 'Autumn picnic', desc: 'A shared afternoon outdoors.' },
    },
  },
  {
    id: 'gespraechsabend',
    iso: '2026-09-26',
    time: '18:00',
    location: 'Vereinsräume Darmstadt',
    category: 'dialog',
    text: {
      de: { title: 'Interkultureller Gesprächsabend', desc: 'Austausch über Erfahrungen und Perspektiven.' },
      tr: { title: 'Kültürlerarası sohbet akşamı', desc: 'Deneyim ve bakış açıları üzerine paylaşım.' },
      en: { title: 'Intercultural conversation evening', desc: 'Exchange of experiences and perspectives.' },
    },
  },
];