import type { L } from './common';

export const contactPage = {
  copy: {
    de: {
      title: 'Kontakt', intro: 'Wir freuen uns auf Ihre Nachricht. Schreiben Sie uns oder besuchen Sie uns in Darmstadt.',
      formTitle: 'Schreiben Sie uns', infoTitle: 'So erreichen Sie uns', address: 'Adresse', email: 'E-Mail', phone: 'Telefon',
      hours: 'Erreichbarkeit', hoursText: 'Telefonisch erreichbar: [Zeiten ergänzen]',
      mapTitle: 'Anfahrt', mapText: 'Aus Datenschutzgründen laden wir keine externe Karte automatisch. Mit einem Klick öffnen Sie unseren Standort in OpenStreetMap.',
      route: 'Route planen', transit: 'Mit Bus & Bahn: [Haltestelle und Linien ergänzen]',
    },
    tr: {
      title: 'İletişim', intro: 'Mesajınızı bekliyoruz. Bize yazın ya da Darmstadt’ta ziyaret edin.',
      formTitle: 'Bize yazın', infoTitle: 'Bize ulaşın', address: 'Adres', email: 'E-posta', phone: 'Telefon',
      hours: 'Ulaşılabilirlik', hoursText: 'Telefonla ulaşılabilir: [saatleri ekleyin]',
      mapTitle: 'Ulaşım', mapText: 'Gizlilik nedeniyle harici bir harita otomatik yüklenmez. Tek tıkla konumumuzu OpenStreetMap’te açabilirsiniz.',
      route: 'Rota oluştur', transit: 'Otobüs & tramvay ile: [durak ve hatları ekleyin]',
    },
    en: {
      title: 'Contact', intro: 'We look forward to your message. Write to us or visit us in Darmstadt.',
      formTitle: 'Write to us', infoTitle: 'How to reach us', address: 'Address', email: 'Email', phone: 'Phone',
      hours: 'Availability', hoursText: 'Reachable by phone: [add hours]',
      mapTitle: 'Getting here', mapText: 'For privacy reasons we do not load an external map automatically. One click opens our location in OpenStreetMap.',
      route: 'Plan route', transit: 'By bus & tram: [add stop and lines]',
    },
  } as L<Record<string, string>>,

  topics: {
    de: [{ value: 'general', label: 'Allgemeine Anfrage' }, { value: 'event', label: 'Veranstaltung / Anmeldung' }, { value: 'platforms', label: 'Plattformen & Angebote' }, { value: 'tutoring', label: 'Nachhilfe / Lernzentrum' }],
    tr: [{ value: 'general', label: 'Genel soru' }, { value: 'event', label: 'Etkinlik / kayıt' }, { value: 'platforms', label: 'Platformlar & faaliyetler' }, { value: 'tutoring', label: 'Ders desteği / öğrenme merkezi' }],
    en: [{ value: 'general', label: 'General inquiry' }, { value: 'event', label: 'Event / registration' }, { value: 'platforms', label: 'Platforms & programs' }, { value: 'tutoring', label: 'Tutoring / learning center' }],
  } as L<{ value: string; label: string }[]>,
};