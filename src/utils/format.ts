import type { Lang } from '../i18n/ui';

const locales = { de: 'de-DE', tr: 'tr-TR', en: 'en-GB' } as const;

export const todayIso = () => new Date().toISOString().slice(0, 10);

export function dateParts(iso: string, lang: Lang) {
  const loc = locales[lang];
  const d = new Date(`${iso}T12:00:00Z`);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(loc, { timeZone: 'UTC', ...o }).format(d);
  return {
    weekday: f({ weekday: 'short' }).replace('.', '').toLocaleUpperCase(loc),
    day: f({ day: 'numeric' }),
    month: f({ month: 'short' }).replace('.', ''),
    long: f({ day: 'numeric', month: 'long', year: 'numeric' }),
  };
}