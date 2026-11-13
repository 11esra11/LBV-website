import type { L } from './common';

export const membershipPage = {
  copy: {
    de: {
      title: 'Mitglied werden & Mitmachen', intro: 'Gestalten Sie den Verein mit: als Mitglied oder mit Ihrer Zeit und Ihren Fähigkeiten als Ehrenamtliche/r.',
      memberTitle: 'Mitglied werden', memberText: 'Mit Ihrer Mitgliedschaft tragen Sie den Verein und seine Angebote.',
      memberPoints: ['Den Verein aktiv mitgestalten', 'Teil einer lebendigen Gemeinschaft sein', 'Einladungen zu Veranstaltungen und Mitgliederversammlungen'],
      memberCta: 'Mitgliedschaft anfragen',
      volunteerTitle: 'Ehrenamtlich mitmachen', volunteerText: 'Ob Nachhilfe, Handwerk, Kunst, Technik oder Gesundheit: Ihre Fähigkeiten sind willkommen.',
      volunteerPoints: ['Flexibel, nach Ihren Möglichkeiten', 'Wissen weitergeben und Neues lernen', 'Gemeinsam etwas bewegen'],
      volunteerCta: 'Mitmachen anfragen',
      stepsTitle: 'So geht es weiter',
      formTitle: 'Jetzt anfragen',
    },
    tr: {
      title: 'Üye ol & Katıl', intro: 'Derneği birlikte şekillendirin: üye olarak ya da zamanınız ve becerinizle gönüllü olarak.',
      memberTitle: 'Üye ol', memberText: 'Üyeliğinizle derneği ve faaliyetlerini taşırsınız.',
      memberPoints: ['Derneği aktif olarak şekillendirmek', 'Canlı bir topluluğun parçası olmak', 'Etkinliklere ve üye toplantılarına davet'],
      memberCta: 'Üyelik talebi',
      volunteerTitle: 'Gönüllü katıl', volunteerText: 'Ders desteği, zanaat, sanat, teknik ya da sağlık: becerileriniz bizim için değerli.',
      volunteerPoints: ['Esnek, imkânlarınıza göre', 'Bilgiyi paylaşmak ve yeni şeyler öğrenmek', 'Birlikte fark yaratmak'],
      volunteerCta: 'Katılım talebi',
      stepsTitle: 'Süreç nasıl işliyor',
      formTitle: 'Hemen talep edin',
    },
    en: {
      title: 'Become a member & get involved', intro: 'Help shape the association: as a member or by giving your time and skills as a volunteer.',
      memberTitle: 'Become a member', memberText: 'With your membership you support the association and its programs.',
      memberPoints: ['Actively shape the association', 'Be part of a lively community', 'Invitations to events and members’ meetings'],
      memberCta: 'Request membership',
      volunteerTitle: 'Volunteer', volunteerText: 'Tutoring, crafts, art, technology or health: your skills are welcome.',
      volunteerPoints: ['Flexible, to suit your availability', 'Share knowledge and learn something new', 'Make a difference together'],
      volunteerCta: 'Request to get involved',
      stepsTitle: 'What happens next',
      formTitle: 'Get in touch now',
    },
  } as L<{
    title: string; intro: string; memberTitle: string; memberText: string; memberPoints: string[]; memberCta: string;
    volunteerTitle: string; volunteerText: string; volunteerPoints: string[]; volunteerCta: string; stepsTitle: string; formTitle: string;
  }>,

  steps: {
    de: [
      { title: 'Anfrage senden', text: 'Füllen Sie das Formular aus, es dauert nur eine Minute.' },
      { title: 'Kennenlernen', text: 'Wir melden uns bei Ihnen und beantworten alle Fragen. Bei Interesse an einer Mitgliedschaft senden wir Ihnen den Aufnahmeantrag.' },
      { title: 'Willkommen!', text: 'Sie sind dabei und gestalten den Verein mit.' },
    ],
    tr: [
      { title: 'Talebi gönderin', text: 'Formu doldurun, sadece bir dakika sürer.' },
      { title: 'Tanışma', text: 'Size dönüş yapar ve tüm sorularınızı yanıtlarız. Üyelikle ilgilenirseniz üyelik başvuru formunu göndeririz.' },
      { title: 'Hoş geldiniz!', text: 'Artık aramızdasınız ve derneği birlikte şekillendiriyorsunuz.' },
    ],
    en: [
      { title: 'Send your request', text: 'Fill in the form, it only takes a minute.' },
      { title: 'Getting to know each other', text: 'We get back to you and answer all questions. If you are interested in membership, we send you the application form.' },
      { title: 'Welcome!', text: 'You are part of it and help shape the association.' },
    ],
  } as L<{ title: string; text: string }[]>,

  topics: {
    de: [{ value: 'membership', label: 'Mitgliedschaft' }, { value: 'volunteer', label: 'Ehrenamt / Mitmachen' }],
    tr: [{ value: 'membership', label: 'Üyelik' }, { value: 'volunteer', label: 'Gönüllülük / Katılım' }],
    en: [{ value: 'membership', label: 'Membership' }, { value: 'volunteer', label: 'Volunteering' }],
  } as L<{ value: string; label: string }[]>,
};