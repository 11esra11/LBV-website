import type { L } from './common';
import type { IconName } from '../components/ui/theme';

export const aboutPage = {
  copy: {
    de: {
      title: 'Über uns & Historie', intro: 'Seit 1998 lernen und leben wir in Darmstadt gemeinsam mit Freude.',
      storyTitle: 'Unsere Geschichte',
      story: [
        '1998 gründete eine Gruppe idealistischer Studierender in Darmstadt den Luisen Bildungsverein, getragen vom Grundsatz „Lernen und Leben mit Freude“.',
        'Aus dem Wunsch, Wissen zu teilen und Gemeinschaft zu schaffen, ist ein Verein gewachsen, der heute Menschen vom Kind bis zum Erwachsenen erreicht.',
      ],
      mottoLabel: 'Unser Leitgedanke', motto: '„Lernen und Leben mit Freude“', mottoNote: '',
      todayTitle: 'Wir heute',
      today: [
        'Unsere Plattformen sprechen jede Generation an: Kinder, Jugendliche, Studierende, Frauen und Erwachsene finden bei uns ihren Platz.',
        'Besonders stolz sind wir auf unsere Gemeinschaft: Viele Ehrenamtliche, auch Menschen, die neu nach Deutschland gekommen sind, bringen ihr Wissen aus Handwerk, Kunst, Bildung, Technik, Gesundheit und vielen weiteren Bereichen ein und lassen den Verein wachsen.',
      ],
      timelineTitle: 'Meilensteine', valuesTitle: 'Unsere Werte',
      communityTitle: 'Eine Gemeinschaft vieler Talente',
      communityText: 'Jede Fähigkeit zählt. Bei uns engagieren sich Menschen aus ganz unterschiedlichen Berufen und Lebenswegen.',
      fields: ['Handwerk', 'Kunst', 'Bildung', 'Technik', 'Gesundheit', 'und vieles mehr'],
      ctaTitle: 'Werden Sie Teil unserer Geschichte', ctaText: 'Als Mitglied oder Ehrenamtliche/r bringen Sie sich ein und gestalten mit.',
    },
    tr: {
      title: 'Hakkımızda & Tarihçe', intro: '1998’den beri Darmstadt’ta birlikte, sevinçle öğreniyor ve yaşıyoruz.',
      storyTitle: 'Hikâyemiz',
      story: [
        '1998’de Darmstadt’ta bir grup idealist üniversite öğrencisi, “Sevinçle öğrenmek ve yaşamak” ilkesiyle Luisen Bildungsverein’i kurdu.',
        'Bilgiyi paylaşma ve topluluk oluşturma isteğinden, bugün çocuktan yetişkine her kesime ulaşan bir dernek doğdu.',
      ],
      mottoLabel: 'Yol gösterici ilkemiz', motto: '„Lernen und Leben mit Freude“', mottoNote: 'Sevinçle öğrenmek ve yaşamak',
      todayTitle: 'Bugün',
      today: [
        'Platformlarımız her kuşağa hitap eder: çocuklar, gençler, üniversite öğrencileri, kadınlar ve yetişkinler bizde yerini bulur.',
        'En çok topluluk ruhumuzla gurur duyuyoruz: Almanya’ya yeni gelenler dahil birçok gönüllü; zanaat, sanat, eğitim, teknik, sağlık ve daha pek çok alandaki bilgisini katarak derneğin büyümesini sağlıyor.',
      ],
      timelineTitle: 'Dönüm noktaları', valuesTitle: 'Değerlerimiz',
      communityTitle: 'Birçok yeteneğin topluluğu',
      communityText: 'Her beceri değerlidir. Bizde çok farklı meslek ve yaşam yollarından insanlar gönüllü olarak çalışıyor.',
      fields: ['Zanaat', 'Sanat', 'Eğitim', 'Teknik', 'Sağlık', 've daha fazlası'],
      ctaTitle: 'Hikâyemizin bir parçası olun', ctaText: 'Üye ya da gönüllü olarak katkı sunun, birlikte şekillendirelim.',
    },
    en: {
      title: 'About us & History', intro: 'Since 1998 we have been learning and living together with joy in Darmstadt.',
      storyTitle: 'Our story',
      story: [
        'In 1998, a group of idealistic students in Darmstadt founded Luisen Bildungsverein, guided by the principle “Lernen und Leben mit Freude”: learning and living with joy.',
        'From the wish to share knowledge and build community, an association has grown that today reaches people from children to adults.',
      ],
      mottoLabel: 'Our guiding principle', motto: '„Lernen und Leben mit Freude“', mottoNote: 'Learning and living with joy',
      todayTitle: 'Today',
      today: [
        'Our platforms speak to every generation: children, young people, students, women and adults all find their place with us.',
        'We are especially proud of our community: many volunteers, including people who have newly arrived in Germany, contribute their knowledge from crafts, art, education, technology, health and many other fields, helping the association grow.',
      ],
      timelineTitle: 'Milestones', valuesTitle: 'Our values',
      communityTitle: 'A community of many talents',
      communityText: 'Every skill counts. People from very different professions and life paths volunteer with us.',
      fields: ['Crafts', 'Art', 'Education', 'Technology', 'Health', 'and much more'],
      ctaTitle: 'Become part of our story', ctaText: 'As a member or volunteer, get involved and help shape it.',
    },
  } as L<{
    title: string; intro: string; storyTitle: string; story: string[]; mottoLabel: string; motto: string; mottoNote: string;
    todayTitle: string; today: string[]; timelineTitle: string; valuesTitle: string; communityTitle: string;
    communityText: string; fields: string[]; ctaTitle: string; ctaText: string;
  }>,

  timeline: [
    { year: { de: '1998', tr: '1998', en: '1998' }, text: {
      de: { title: 'Gründung in Darmstadt', text: 'Studierende gründen den Verein mit dem Leitgedanken „Lernen und Leben mit Freude“.' },
      tr: { title: 'Darmstadt’ta kuruluş', text: 'Öğrenciler, “Sevinçle öğrenmek ve yaşamak” ilkesiyle dernek kurar.' },
      en: { title: 'Founded in Darmstadt', text: 'Students found the association with the guiding idea “learning and living with joy”.' } } },
    // ➜ ÖRNEK: gerçek yıl ve olayla değiştir
    { year: { de: '20XX', tr: '20XX', en: '20XX' }, text: {
      de: { title: 'Erste feste Angebote', text: 'Aus ersten Treffen entstehen regelmäßige Angebote für Kinder, Jugendliche und Frauen.' },
      tr: { title: 'İlk düzenli faaliyetler', text: 'İlk buluşmalardan çocuklar, gençler ve kadınlar için düzenli faaliyetler doğar.' },
      en: { title: 'First regular programs', text: 'Early meet-ups grow into regular programs for children, young people and women.' } } },
    // ➜ ÖRNEK: gerçek yıl ve olayla değiştir
    { year: { de: '20XX', tr: '20XX', en: '20XX' }, text: {
      de: { title: 'Wachsende Gemeinschaft', text: 'Ehrenamtliche aus vielen Berufen bereichern das Vereinsleben.' },
      tr: { title: 'Büyüyen topluluk', text: 'Birçok meslekten gönüllüler dernek hayatını zenginleştirir.' },
      en: { title: 'A growing community', text: 'Volunteers from many professions enrich club life.' } } },
    { year: { de: 'Heute', tr: 'Bugün', en: 'Today' }, text: {
      de: { title: 'Bildung, Kultur und Dialog', text: 'Wir erreichen jede Generation, mit Plattformen, Kursen und einem eigenen Lernzentrum.' },
      tr: { title: 'Eğitim, kültür ve diyalog', text: 'Platformlar, kurslar ve kendi öğrenme merkezimizle her kuşağa ulaşıyoruz.' },
      en: { title: 'Education, culture and dialogue', text: 'We reach every generation with platforms, courses and our own learning center.' } } },
  ] as { year: L<string>; text: L<{ title: string; text: string }> }[],

  values: [
    { icon: 'smile', tone: 'accent', text: {
      de: { title: 'Freude am Lernen', text: 'Wer mit Freude lernt, lernt nachhaltig.' },
      tr: { title: 'Öğrenme sevinci', text: 'Sevinçle öğrenen, kalıcı öğrenir.' },
      en: { title: 'Joy of learning', text: 'Those who learn with joy learn for good.' } } },
    { icon: 'handshake', tone: 'primary', text: {
      de: { title: 'Offenheit & Respekt', text: 'Alle sind willkommen, unabhängig von Herkunft und Überzeugung.' },
      tr: { title: 'Açıklık & saygı', text: 'Köken ve inanç fark etmeksizin herkes hoş geldi.' },
      en: { title: 'Openness & respect', text: 'Everyone is welcome, regardless of background and belief.' } } },
    { icon: 'users', tone: 'leaf', text: {
      de: { title: 'Gemeinschaft', text: 'Gemeinsam gestalten wir ein starkes Miteinander.' },
      tr: { title: 'Topluluk', text: 'Birlikte güçlü bir beraberlik kuruyoruz.' },
      en: { title: 'Community', text: 'Together we build a strong sense of togetherness.' } } },
    { icon: 'target', tone: 'primary', text: {
      de: { title: 'Teilhabe für alle', text: 'Bildung und Begegnung sollen für jede und jeden zugänglich sein.' },
      tr: { title: 'Herkes için katılım', text: 'Eğitim ve buluşma herkese açık olmalı.' },
      en: { title: 'Participation for all', text: 'Education and encounter should be open to everyone.' } } },
  ] as { icon: IconName; tone: 'primary' | 'accent' | 'leaf'; text: L<{ title: string; text: string }> }[],
};