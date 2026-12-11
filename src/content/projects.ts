import type { L } from './common';
import type { IconName } from '../components/ui/theme';

export type ProjectCat = 'education' | 'culture' | 'social';

export const projectsPage = {
  copy: {
    de: { title: 'Projekte', intro: 'Kultur, Bildung und soziale Verantwortung: Hier zeigen wir, woran wir arbeiten.' },
    tr: { title: 'Projeler', intro: 'Kültür, eğitim ve toplumsal sorumluluk: Neler üzerinde çalıştığımızı burada görebilirsiniz.' },
    en: { title: 'Projects', intro: 'Culture, education and social responsibility: this is what we are working on.' },
  } as L<{ title: string; intro: string }>,

  cats: {
    de: { education: 'Bildung', culture: 'Kultur', social: 'Soziales' },
    tr: { education: 'Eğitim', culture: 'Kültür', social: 'Sosyal' },
    en: { education: 'Education', culture: 'Culture', social: 'Social' },
  } as L<Record<ProjectCat, string>>,

  items: [
    { id: 'fokus', cat: 'education', icon: 'cap', image: '/projects/fokus.jpg', text: {
      de: { title: 'Fokus Lernzentrum', text: 'Nachhilfe und Lernbegleitung für Schülerinnen und Schüler in angenehmer Lernatmosphäre.' },
      tr: { title: 'Fokus Öğrenme Merkezi', text: 'Öğrencilere keyifli bir öğrenme ortamında ders desteği ve öğrenme eşliği.' },
      en: { title: 'Fokus Learning Center', text: 'Tutoring and learning support for students in a pleasant study atmosphere.' } } },
    { id: 'musik-kurs', cat: 'culture', icon: 'music', image: '/projects/musik-kurs.jpg', text: {
      de: { title: 'Musik-Kurse: Geige, Gitarre & Ney', text: 'Geigen-Kurs für Kinder (7–10 Jahre) sowie Gitarren- und Ney-Kurse für Anfänger jeden Alters (80 € pro Kurs). Info & Anmeldung via WhatsApp: +49 152 13019632.' },
      tr: { title: 'Müzik Kursları: Keman, Gitar & Ney', text: '7–10 yaş çocuklar için Keman ile her yaştan yeni başlayanlar için Gitar ve Ney kursları (kurs başına 80 €). Bilgi ve kayıt (WhatsApp): +49 152 13019632.' },
      en: { title: 'Music Courses: Violin, Guitar & Ney', text: 'Violin course for children (ages 7–10), plus Guitar and Ney courses for beginners of all ages (€80 per course). Info & registration via WhatsApp: +49 152 13019632.' } } },
    { id: 'lesecafe', cat: 'social', icon: 'coffee', image: '/projects/lesecafe.jpg', text: {
      de: { title: 'Lesecafé', text: 'Ein gemütlicher Treffpunkt bei Tee und Gebäck zum Lesen, Reden und Ankommen.' },
      tr: { title: 'Okuma Kafe', text: 'Çay ve ikramlar eşliğinde okumak, sohbet etmek ve alışmak için sıcak bir buluşma noktası.' },
      en: { title: 'Reading Café', text: 'A cosy meeting place over tea and pastries to read, talk and settle in.' } } },
    { id: 'iftar', cat: 'social', icon: 'globe', image: '/projects/iftar.jpg', text: {
      de: { title: 'Iftar & Begegnung', text: 'Gemeinsames Fastenbrechen in Darmstadt mit über 110 Gästen aller Kulturen, Musik und Quiz.' },
      tr: { title: 'İftar & Buluşma', text: 'Darmstadt’ta farklı kültürlerden 110’u aşkın davetli, müzik ve bilgi yarışması eşliğinde ortak iftar sofrası.' },
      en: { title: 'Iftar & Encounter', text: 'Breaking the fast together in Darmstadt with over 110 guests of all cultures, music, and a quiz.' } } },
    { id: 'bewerbung', cat: 'education', icon: 'briefcase', image: '/projects/bewerbung.jpg', text: {
      de: { title: 'Bewerbungstraining', text: 'Lebenslauf, Anschreiben und Vorstellungsgespräch: praxisnah für den Berufseinstieg.' },
      tr: { title: 'Başvuru Eğitimi', text: 'Özgeçmiş, ön yazı ve iş görüşmesi: meslek hayatına girişte uygulamalı destek.' },
      en: { title: 'Application training', text: 'CV, cover letter and job interview: practical help for starting a career.' } } },
    { id: 'kreativ', cat: 'education', icon: 'palette', image: '/projects/kreativ.jpg', text: {
      de: { title: 'Kreativ-Workshops für Kinder', text: 'Basteln, Malen und Gestalten für Kinder in kleinen Gruppen.' },
      tr: { title: 'Çocuklar için yaratıcı atölyeler', text: 'Küçük gruplarda çocuklar için el işi, resim ve tasarım.' },
      en: { title: 'Creative workshops for children', text: 'Crafting, painting and making for children in small groups.' } } },
  ] as { id: string; cat: ProjectCat; icon: IconName; image: string; text: L<{ title: string; text: string }> }[],
};