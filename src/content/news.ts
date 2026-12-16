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
    { id: 'fokus-lernzentrum', iso: '2026-11-28', tone: 'primary', icon: 'cap', image: '/news/fokus.jpg', text: {
      de: { cat: 'Lernzentrum', title: 'Eröffnung des Fokus Lernzentrums', text: 'Unser neues Lernzentrum öffnet seine Türen: Nachhilfe und Lernbegleitung für Schülerinnen und Schüler. Informationen zu Angeboten und Anmeldung erhalten Sie direkt bei uns.' },
      tr: { cat: 'Öğrenme Merkezi', title: 'Fokus Öğrenme Merkezi açılıyor', text: 'Yeni öğrenme merkezimiz kapılarını açıyor: öğrencilere ders desteği ve öğrenme eşliği. Faaliyetler ve başvuru hakkında bilgiyi doğrudan bizden alabilirsiniz.' },
      en: { title: 'Opening of the Fokus Learning Center', cat: 'Learning Center', text: 'Our new learning center is opening its doors: tutoring and learning support for students. Get information about programs and registration directly from us.' } } },
    { id: 'musik-kurse', iso: '2026-12-17', tone: 'accent', icon: 'music', image: '/news/musik-kurse.jpg', text: {
      de: { cat: 'Musik & Kultur', title: 'Neue Musik-Kurse: Geige, Gitarre & Ney', text: 'Unsere neuen Musik-Kurse in Darmstadt (Schleiermacherstr. 20a) starten: Geige für Kinder (7–10 Jahre) sowie Gitarre und Ney für Anfänger jeden Alters (80 € pro Kurs). Info & Anmeldung via WhatsApp: +49 152 13019632.' },
      tr: { cat: 'Müzik & Kültür', title: 'Yeni Müzik Kursları: Keman, Gitar & Ney', text: 'Darmstadt’ta (Schleiermacherstr. 20a) yeni müzik kurslarımız başlıyor: 7–10 yaş çocuklar için Keman ile her yaştan yeni başlayanlar için Gitar ve Ney (kurs başına 80 €). Bilgi ve kayıt (WhatsApp): +49 152 13019632.' },
      en: { cat: 'Music & Culture', title: 'New Music Courses: Violin, Guitar & Ney', text: 'Our new music courses in Darmstadt (Schleiermacherstr. 20a) are starting: Violin for children (ages 7–10), plus Guitar and Ney for beginners of all ages (€80 per course). Info & registration via WhatsApp: +49 152 13019632.' } } },
    { id: 'lego-robotik', iso: '2026-12-13', tone: 'leaf', icon: 'sparkles', image: '/news/lego-robotik.jpg', text: {
      de: { cat: 'Bildung & Lernen', title: 'LEGO-Robotik-Workshop für Lehrkräfte & Kinder', text: 'In Zusammenarbeit mit FOKUS fand unser praxisnaher LEGO-Robotik-Workshop für Lehrkräfte statt. Mit LEGO® Spike Prime entstanden lebendige Robotik-Projekte – demnächst starten auch unsere Robotik-Workshops für Kinder und Jugendliche.' },
      tr: { cat: 'Eğitim & Öğrenme', title: 'LEGO-Robotik Atölyesi: Öğretmenler ve Çocuklar İçin', text: 'FOKUS iş birliğiyle öğretmenlere yönelik uygulamalı LEGO-Robotik atölyemizi gerçekleştirdik. LEGO® Spike Prime setleriyle yaratıcı projeler üretildi; çok yakında çocuklar ve gençler için de robotik atölyelerimiz başlıyor.' },
      en: { cat: 'Education & Learning', title: 'LEGO Robotics Workshop for Teachers & Kids', text: 'In cooperation with FOKUS, we hosted a hands-on LEGO Robotics workshop for educators using LEGO® Spike Prime. Building on this energy, new robotics workshops for children and youth will launch soon.' } } },
  ] as { id: string; iso: string; tone: Tone; icon: IconName; image: string; text: L<{ cat: string; title: string; text: string }> }[],
};