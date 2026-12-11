import type { L } from './common';
import type { IconName, Tone } from '../components/ui/theme';

export const newsPage = {
  copy: {
    de: { title: 'Aktuelles', intro: 'Neuigkeiten, Ankündigungen und Termine aus unserem Verein.', newsTitle: 'Meldungen', calendarTitle: 'Veranstaltungskalender', archiveTitle: 'Archiv vergangener Veranstaltungen' },
    tr: { title: 'Güncel', intro: 'Derneğimizden haberler, duyurular ve etkinlik takvimi.', newsTitle: 'Duyurular', calendarTitle: 'Etkinlik takvimi', archiveTitle: 'Geçmiş etkinlik arşivi' },
    en: { title: 'News', intro: 'News, announcements and dates from our association.', newsTitle: 'Announcements', calendarTitle: 'Event calendar', archiveTitle: 'Archive of past events' },
  } as L<{ title: string; intro: string; newsTitle: string; calendarTitle: string; archiveTitle: string }>,

  // ids match the news anchors on the home page
  items: [
    { id: 'fokus-lernzentrum', iso: '2026-11-06', tone: 'primary', icon: 'cap', image: '/news/lernzentrum.jpg', text: {
      de: { cat: 'Lernzentrum', title: 'Eröffnung des Fokus Lernzentrums', text: 'Unser neues Lernzentrum öffnet seine Türen: Nachhilfe und Lernbegleitung für Schülerinnen und Schüler. Informationen zu Angeboten und Anmeldung erhalten Sie direkt bei uns.' },
      tr: { cat: 'Öğrenme Merkezi', title: 'Fokus Öğrenme Merkezi açılıyor', text: 'Yeni öğrenme merkezimiz kapılarını açıyor: öğrencilere ders desteği ve öğrenme eşliği. Faaliyetler ve başvuru hakkında bilgiyi doğrudan bizden alabilirsiniz.' },
      en: { title: 'Opening of the Fokus Learning Center', cat: 'Learning Center', text: 'Our new learning center is opening its doors: tutoring and learning support for students. Get information about programs and registration directly from us.' } } },
    { id: 'musik-kurse', iso: '2026-11-03', tone: 'accent', icon: 'music', image: '/news/musik-kurse.jpg', text: {
      de: { cat: 'Musik & Kultur', title: 'Neue Musik-Kurse: Geige, Gitarre & Ney', text: 'Unsere neuen Musik-Kurse in Darmstadt (Schleiermacherstr. 20a) starten: Geige für Kinder (7–10 Jahre) sowie Gitarre und Ney für Anfänger jeden Alters (80 € pro Kurs). Info & Anmeldung via WhatsApp: +49 152 13019632.' },
      tr: { cat: 'Müzik & Kültür', title: 'Yeni Müzik Kursları: Keman, Gitar & Ney', text: 'Darmstadt’ta (Schleiermacherstr. 20a) yeni müzik kurslarımız başlıyor: 7–10 yaş çocuklar için Keman ile her yaştan yeni başlayanlar için Gitar ve Ney (kurs başına 80 €). Bilgi ve kayıt (WhatsApp): +49 152 13019632.' },
      en: { cat: 'Music & Culture', title: 'New Music Courses: Violin, Guitar & Ney', text: 'Our new music courses in Darmstadt (Schleiermacherstr. 20a) are starting: Violin for children (ages 7–10), plus Guitar and Ney for beginners of all ages (€80 per course). Info & registration via WhatsApp: +49 152 13019632.' } } },
    { id: 'frauenplattform', iso: '2026-10-28', tone: 'leaf', icon: 'women', image: '/news/frauenplattform.jpg', text: {
      de: { cat: 'Frauenplattform', title: 'Frauenplattform: Offener Treff im Lesecafé', text: 'Austausch, Gespräche und gemeinsame Aktivitäten in entspannter Atmosphäre. Alle interessierten Frauen sind herzlich willkommen.' },
      tr: { cat: 'Kadın Platformu', title: 'Kadın Platformu: Okuma Kafe’de açık buluşma', text: 'Rahat bir ortamda sohbet, paylaşım ve ortak etkinlikler. İlgilenen tüm kadınlar davetlidir.' },
      en: { cat: 'Women’s Platform', title: 'Women’s Platform: open meet-up at the Reading Café', text: 'Exchange, conversation and shared activities in a relaxed atmosphere. All interested women are warmly welcome.' } } },
  ] as { id: string; iso: string; tone: Tone; icon: IconName; image: string; text: L<{ cat: string; title: string; text: string }> }[],
};