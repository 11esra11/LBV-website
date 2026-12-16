import type { L } from './common';
import type { IconName, Tone } from '../components/ui/theme';

export const platformsPage = {
  copy: {
    de: { title: 'Plattformen', intro: 'Für jede Altersgruppe und jedes Anliegen gibt es bei uns das passende Angebot.', cardsTitle: 'Unsere Plattformen', areasTitle: 'Unsere Themenbereiche' },
    tr: { title: 'Platformlar', intro: 'Her yaş grubu ve her ihtiyaç için bizde uygun bir faaliyet var.', cardsTitle: 'Platformlarımız', areasTitle: 'Çalışma alanlarımız' },
    en: { title: 'Platforms', intro: 'For every age group and every need, we have the right program.', cardsTitle: 'Our platforms', areasTitle: 'Our areas of work' },
  } as L<{ title: string; intro: string; cardsTitle: string; areasTitle: string }>,

  cards: [
    { key: 'kids', slug: 'kinderplattform', icon: 'palette', tone: 'accent' },
    { key: 'youth', slug: 'jugendplattform', icon: 'users', tone: 'leaf' },
    { key: 'women', slug: 'frauenplattform', icon: 'women', tone: 'primary' },
  ] as { key: 'kids' | 'youth' | 'women'; slug: string; icon: IconName; tone: Tone }[],

  // ids match the CategoryStrip anchors on the home page
  areas: [
    { id: 'bildung-lernen', icon: 'book', tone: 'primary', text: {
      de: { title: 'Bildung & Lernen', text: 'Nachhilfe, Lernbegleitung und Bildungsangebote für alle Altersgruppen.' },
      tr: { title: 'Eğitim & Öğrenme', text: 'Her yaş grubu için ders desteği, öğrenme eşliği ve eğitim faaliyetleri.' },
      en: { title: 'Education & Learning', text: 'Tutoring, learning support and educational programs for all ages.' } } },
    { id: 'kultur-musik', icon: 'music', tone: 'accent', text: {
      de: { title: 'Kultur & Musik', text: 'Instrumentalkurse für Geige, Gitarre und Ney, Konzerte und kulturelle Abende.' },
      tr: { title: 'Kültür & Müzik', text: 'Keman, gitar ve ney enstrüman kursları, konserler ve kültür geceleri.' },
      en: { title: 'Culture & Music', text: 'Instrument courses for violin, guitar and ney, concerts and cultural evenings.' } } },
    { id: 'jugend-engagement', icon: 'users', tone: 'leaf', text: {
      de: { title: 'Jugend & Engagement', text: 'Kreative Workshops, gemeinsame Ausflüge, Spiel- und Kulturabende für Jugendliche und junge Erwachsene.' },
      tr: { title: 'Gençlik & Gönüllülük', text: 'Gençler için yaratıcı atölyeler, doğa gezileri, oyun ve kültür akşamları.' },
      en: { title: 'Youth & Engagement', text: 'Creative workshops, outdoor trips, game and cultural evenings for young people.' } } },
    { id: 'integration-teilhabe', icon: 'handshake', tone: 'primary', text: {
      de: { title: 'Integration & Teilhabe', text: 'Orientierung, Austausch und Teilhabe für Neuankömmlinge und Alteingesessene.' },
      tr: { title: 'Entegrasyon & Katılım', text: 'Yeni gelenler ve eskiler için yönlendirme, paylaşım ve katılım.' },
      en: { title: 'Integration & Participation', text: 'Orientation, exchange and participation for newcomers and long-time residents.' } } },
    { id: 'lesecafe', icon: 'coffee', tone: 'accent', text: {
      de: { title: 'Lesecafé', text: 'Gemütlicher Treffpunkt zum Lesen, Reden und Ankommen.' },
      tr: { title: 'Okuma Kafe', text: 'Okumak, sohbet etmek ve alışmak için sıcak bir buluşma noktası.' },
      en: { title: 'Reading Café', text: 'A cosy meeting place to read, talk and settle in.' } } },
    { id: 'frauenplattform', icon: 'women', tone: 'leaf', text: {
      de: { title: 'Frauenplattform', text: 'Soziale, kulturelle und persönlichkeitsbildende Treffen für Frauen.' },
      tr: { title: 'Kadın Platformu', text: 'Kadınlar için sosyal, kültürel ve kişisel gelişim buluşmaları.' },
      en: { title: 'Women’s Platform', text: 'Social, cultural and personal-development meet-ups for women.' } } },
  ] as { id: string; icon: IconName; tone: Tone; text: L<{ title: string; text: string }> }[],

  fokus: {
    de: { title: 'Nachhilfe im Fokus Lernzentrum', text: 'Unser Lernzentrum bietet Nachhilfe und Lernbegleitung in angenehmer Atmosphäre.', cta: 'Zur FOKUS-Website' },
    tr: { title: 'Fokus Öğrenme Merkezi’nde ders desteği', text: 'Öğrenme merkezimiz keyifli bir ortamda ders desteği ve öğrenme eşliği sunar.', cta: 'FOKUS web sitesine git' },
    en: { title: 'Tutoring at the Fokus Learning Center', text: 'Our learning center offers tutoring and learning support in a pleasant atmosphere.', cta: 'Visit the FOKUS website' },
  } as L<{ title: string; text: string; cta: string }>,
};