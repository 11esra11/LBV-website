import type { Lang } from '../i18n/ui';

export type L<T> = Record<Lang, T>;

export const common: L<{
  register: string;
  noEvents: string;
  clock: string;
  allEvents: string;
  ask: string;
  contactUs: string;
  crumbs: string;
}> = {
  de: {
    register: 'Anmelden',
    noEvents: 'Aktuell sind keine Termine geplant.',
    clock: 'Uhr',
    allEvents: 'Alle Veranstaltungen',
    ask: 'Nachfragen',
    contactUs: 'Kontakt aufnehmen',
    crumbs: 'Seitenpfad',
  },
  tr: {
    register: 'Kayıt ol',
    noEvents: 'Şu anda planlanmış etkinlik yok.',
    clock: '',
    allEvents: 'Tüm etkinlikler',
    ask: 'Bilgi al',
    contactUs: 'İletişime geç',
    crumbs: 'Sayfa yolu',
  },
  en: {
    register: 'Register',
    noEvents: 'No events are planned at the moment.',
    clock: '',
    allEvents: 'All events',
    ask: 'Ask us',
    contactUs: 'Get in touch',
    crumbs: 'Breadcrumb',
  },
};