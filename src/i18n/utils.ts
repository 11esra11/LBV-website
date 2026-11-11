import { ui, languages, defaultLang, type Lang, type UIKey } from './ui';

/** URL'den dili çıkarır: /tr/kontakt -> 'tr', /kontakt -> 'de' */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first && first in languages ? (first as Lang) : defaultLang;
}

/** Çeviri fonksiyonu; eksik anahtarda DE'ye düşer. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Yoldan dil önekini kaldırır: /tr/kontakt -> /kontakt */
export function stripLang(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] && parts[0] in languages) parts.shift();
  return '/' + parts.join('/');
}

/** Verilen (dilsiz) yolu hedef dile göre üretir: ('/kontakt','tr') -> '/tr/kontakt' */
export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  return lang === defaultLang ? clean || '/' : `/${lang}${clean}`;
}