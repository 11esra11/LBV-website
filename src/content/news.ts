import type { L } from './common';
import type { IconName, Tone } from '../components/ui/theme';

export const newsPage = {
  copy: {
    de: { title: 'Aktuelles', intro: 'Neuigkeiten, Ankündigungen und Termine aus unserem Verein.', newsTitle: 'Meldungen', calendarTitle: 'Veranstaltungskalender', archiveTitle: 'Archiv vergangener Veranstaltungen' },
    tr: { title: 'Güncel', intro: 'Derneğimizden haberler, duyurular ve etkinlik takvimi.', newsTitle: 'Duyurular', calendarTitle: 'Etkinlik takvimi', archiveTitle: 'Geçmiş etkinlik arşivi' },
    en: { title: 'News', intro: 'News, announcements and dates from our association.', newsTitle: 'Announcements', calendarTitle: 'Event calendar', archiveTitle: 'Archive of past events' },
  } as L<{ title: string; intro: string; newsTitle: string; calendarTitle: string; archiveTitle: string }>,

  // id'ler ana sayfadaki haber anchor'larıyla aynı
  items: [
    { id: 'fokus-lernzentrum', iso: '2026-11-06', tone: 'primary', icon: 'cap', image: '/news/lernzentrum.jpg', text: {
      de: { cat: 'Lernzentrum', title: 'Eröffnung des Fokus Lernzentrums', text: 'Unser neues Lernzentrum öffnet seine Türen: Nachhilfe und Lernbegleitung für Schülerinnen und Schüler. Informationen zu Angeboten und Anmeldung erhalten Sie direkt bei uns.' },
      tr: { cat: 'Öğrenme Merkezi', title: 'Fokus Öğrenme Merkezi açılıyor', text: 'Yeni öğrenme merkezimiz kapılarını açıyor: öğrencilere ders desteği ve öğrenme eşliği. Faaliyetler ve başvuru hakkında bilgiyi doğrudan bizden alabilirsiniz.' },
      en: { cat: 'Learning Center', title: 'Opening of the Fokus Learning Center', text: 'Our new learning center is opening its doors: tutoring and learning support for students. Get information about programs and registration directly from us.' } } },
    { id: 'ney-saz-unterricht', iso: '2026-11-03', tone: 'accent', icon: 'music', image: '/news/ney-saz.jpg', text: {
      de: { cat: 'Musik & Kultur', title: 'Neue Kurse: Ney & Saz Unterricht', text: 'Wir starten neue Instrumentalkurse für Ney und Saz. Für Anmeldung, Termine und Fragen sprechen Sie uns gerne an.' },
      tr: { cat: 'Müzik & Kültür', title: 'Yeni Kurslar: Ney & Saz Dersleri', text: 'Ney ve saz için yeni enstrüman kurslarımız başlıyor. Başvuru, tarihler ve sorularınız için bizimle iletişime geçebilirsiniz.' },
      en: { cat: 'Music & Culture', title: 'New courses: Ney & Saz lessons', text: 'We are starting new instrument courses for the ney and the saz. Get in touch for registration, schedules and questions.' } } },
    { id: 'frauenplattform', iso: '2026-10-28', tone: 'leaf', icon: 'women', image: '/news/frauenplattform.jpg', text: {
      de: { cat: 'Frauenplattform', title: 'Frauenplattform: Offener Treff im Lesecafé', text: 'Austausch, Gespräche und gemeinsame Aktivitäten in entspannter Atmosphäre. Alle interessierten Frauen sind herzlich willkommen.' },
      tr: { cat: 'Kadın Platformu', title: 'Kadın Platformu: Okuma Kafe’de açık buluşma', text: 'Rahat bir ortamda sohbet, paylaşım ve ortak etkinlikler. İlgilenen tüm kadınlar davetlidir.' },
      en: { cat: 'Women’s Platform', title: 'Women’s Platform: open meet-up at the Reading Café', text: 'Exchange, conversation and shared activities in a relaxed atmosphere. All interested women are warmly welcome.' } } },
  ] as { id: string; iso: string; tone: Tone; icon: IconName; image: string; text: L<{ cat: string; title: string; text: string }> }[],
};