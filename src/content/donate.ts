import type { L } from './common';
import type { IconName } from '../components/ui/theme';

export const donatePage = {
  copy: {
    de: {
      title: 'Spenden', intro: 'Mit Ihrer Spende ermöglichen Sie Bildung, Begegnung und Kultur in Darmstadt. Jeder Beitrag zählt.',
      badge: 'Gemeinnütziger Verein',
      badgeText: 'Der Luisen Bildungsverein e.V. ist als gemeinnützig anerkannt. Auf Wunsch stellen wir Ihnen eine Zuwendungsbestätigung (Spendenquittung) aus.',
      optionsTitle: 'So können Sie helfen',
      paypalTitle: 'Online spenden', paypalText: 'Schnell und sicher per PayPal.', paypalCta: 'Direkt per PayPal spenden',
      transferTitle: 'Überweisung', transferText: 'Per Banküberweisung auf unser Vereinskonto.', transferCta: 'Zur Bankverbindung',
      memberTitle: 'Regelmäßig unterstützen', memberText: 'Mit einer Mitgliedschaft oder einem Dauerauftrag helfen Sie uns verlässlich.', memberCta: 'Mitglied werden',
      bankTitle: 'Bankverbindung', holder: 'Kontoinhaber', bank: 'Bank', iban: 'IBAN', bic: 'BIC',
      copy: 'Kopieren', copied: 'Kopiert!',
      purposeTitle: 'Verwendungszweck', purposeText: 'Bitte geben Sie „Spende“ an. Für die Zuwendungsbestätigung nennen Sie uns zusätzlich Ihren vollständigen Namen und Ihre Anschrift.',
      taxTitle: 'Steuerliche Angaben',
      impactTitle: 'Wofür wir Spenden einsetzen',
      ctaTitle: 'Mehr als eine Spende', ctaText: 'Werden Sie Mitglied oder Ehrenamtliche/r und gestalten Sie mit.',
    },
    tr: {
      title: 'Bağış', intro: 'Bağışınızla Darmstadt’ta eğitimi, buluşmayı ve kültürü mümkün kılıyorsunuz. Her katkı değerlidir.',
      badge: 'Kamu yararına dernek',
      badgeText: 'Luisen Bildungsverein e.V., gemeinnützig (kamu yararına) olarak tanınmaktadır. İsteğinizde bağış makbuzu (Zuwendungsbestätigung) düzenleriz.',
      optionsTitle: 'Nasıl destek olabilirsiniz',
      paypalTitle: 'Online bağış', paypalText: 'PayPal ile hızlı ve güvenli.', paypalCta: 'PayPal ile doğrudan bağış yap',
      transferTitle: 'Havale', transferText: 'Dernek hesabımıza banka havalesi ile.', transferCta: 'Banka bilgilerine git',
      memberTitle: 'Düzenli destek', memberText: 'Üyelik ya da düzenli ödeme talimatıyla bize güvenilir destek olursunuz.', memberCta: 'Üye ol',
      bankTitle: 'Banka bilgileri', holder: 'Hesap sahibi', bank: 'Banka', iban: 'IBAN', bic: 'BIC',
      copy: 'Kopyala', copied: 'Kopyalandı!',
      purposeTitle: 'Açıklama', purposeText: 'Lütfen “Spende” (bağış) yazın. Bağış makbuzu için ayrıca tam adınızı ve adresinizi belirtin.',
      taxTitle: 'Vergi bilgileri',
      impactTitle: 'Bağışları nerede kullanıyoruz',
      ctaTitle: 'Bağıştan fazlası', ctaText: 'Üye ya da gönüllü olun, birlikte şekillendirelim.',
    },
    en: {
      title: 'Donate', intro: 'Your donation makes education, encounter and culture possible in Darmstadt. Every contribution counts.',
      badge: 'Non-profit association',
      badgeText: 'Luisen Bildungsverein e.V. is recognised as a non-profit (gemeinnützig) organisation. On request we issue a donation receipt (Zuwendungsbestätigung).',
      optionsTitle: 'How you can help',
      paypalTitle: 'Donate online', paypalText: 'Fast and secure via PayPal.', paypalCta: 'Donate directly via PayPal',
      transferTitle: 'Bank transfer', transferText: 'By bank transfer to our association account.', transferCta: 'Go to bank details',
      memberTitle: 'Support regularly', memberText: 'With a membership or standing order you support us reliably.', memberCta: 'Become a member',
      bankTitle: 'Bank details', holder: 'Account holder', bank: 'Bank', iban: 'IBAN', bic: 'BIC',
      copy: 'Copy', copied: 'Copied!',
      purposeTitle: 'Reference', purposeText: 'Please enter “Spende” (donation). For the donation receipt, also give your full name and address.',
      taxTitle: 'Tax information',
      impactTitle: 'What we use donations for',
      ctaTitle: 'More than a donation', ctaText: 'Become a member or volunteer and help shape our work.',
    },
  } as L<Record<string, string>>,

  // ➜ ÖRNEK kullanım alanları, derneğin gerçek önceliklerine göre düzenle
  impact: [
    { icon: 'book', tone: 'primary', text: {
      de: { title: 'Lernmaterial & Räume', text: 'Ausstattung für Nachhilfe, Kurse und Workshops.' },
      tr: { title: 'Ders materyali & mekân', text: 'Ders desteği, kurs ve atölyeler için donanım.' },
      en: { title: 'Learning materials & rooms', text: 'Equipment for tutoring, courses and workshops.' } } },
    { icon: 'music', tone: 'accent', text: {
      de: { title: 'Kurse & Workshops', text: 'Zugang zu Musik, Kunst und Kreativangeboten für alle.' },
      tr: { title: 'Kurslar & atölyeler', text: 'Herkes için müzik, sanat ve yaratıcı faaliyetlere erişim.' },
      en: { title: 'Courses & workshops', text: 'Access to music, art and creative programs for everyone.' } } },
    { icon: 'globe', tone: 'leaf', text: {
      de: { title: 'Begegnung & Dialog', text: 'Veranstaltungen, die Menschen zusammenbringen.' },
      tr: { title: 'Buluşma & diyalog', text: 'İnsanları bir araya getiren etkinlikler.' },
      en: { title: 'Encounter & dialogue', text: 'Events that bring people together.' } } },
  ] as { icon: IconName; tone: 'primary' | 'accent' | 'leaf'; text: L<{ title: string; text: string }> }[],
};