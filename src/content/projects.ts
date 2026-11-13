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
    { id: 'ney-saz', cat: 'culture', icon: 'music', image: '/projects/ney-saz.jpg', text: {
      de: { title: 'Ney & Saz Unterricht', text: 'Instrumentalkurse in traditioneller Musik für Kinder, Jugendliche und Erwachsene.' },
      tr: { title: 'Ney & Saz Dersleri', text: 'Çocuklar, gençler ve yetişkinler için geleneksel müzik enstrüman kursları.' },
      en: { title: 'Ney & Saz lessons', text: 'Instrument courses in traditional music for children, young people and adults.' } } },
    { id: 'lesecafe', cat: 'social', icon: 'coffee', image: '/projects/lesecafe.jpg', text: {
      de: { title: 'Lesecafé', text: 'Ein gemütlicher Treffpunkt zum Lesen, Reden und Ankommen.' },
      tr: { title: 'Okuma Kafe', text: 'Okumak, sohbet etmek ve alışmak için sıcak bir buluşma noktası.' },
      en: { title: 'Reading Café', text: 'A cosy meeting place to read, talk and settle in.' } } },
    { id: 'iftar', cat: 'social', icon: 'globe', image: '/projects/iftar.jpg', text: {
      de: { title: 'Iftar & Begegnung', text: 'Gemeinsames Fastenbrechen, offen für Menschen aller Hintergründe.' },
      tr: { title: 'İftar & Buluşma', text: 'Her kökenden insana açık ortak iftar.' },
      en: { title: 'Iftar & Encounter', text: 'Breaking the fast together, open to people of all backgrounds.' } } },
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