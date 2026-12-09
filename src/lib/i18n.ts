import { existsSync } from 'node:fs';
import { join } from 'node:path';
import en from '../i18n/en.json';
import ptBr from '../i18n/pt-br.json';

export const locales = ['en', 'pt-br'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const htmlLang: Record<Locale, string> = { en: 'en', 'pt-br': 'pt-BR' };
export const langLabel: Record<Locale, string> = { en: 'English', 'pt-br': 'Português' };
export const shortLabel: Record<Locale, string> = { en: 'EN', 'pt-br': 'PT' };

const dict = { en, 'pt-br': ptBr };
export type Dict = typeof en;
export const t = (l: Locale): Dict => dict[l] as Dict;

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const other = (l: Locale): Locale => (l === 'en' ? 'pt-br' : 'en');

/** Build a localized URL: href('pt-br', 'work/gorila') -> /pt-br/work/gorila/ */
export function href(l: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${l}/${clean}/` : `/${l}/`;
}

/** Pick the value for a locale from { en, 'pt-br' }. */
export const pick = <T,>(o: Record<Locale, T>, l: Locale): T => o[l];

export const fmtDate = (d: Date, l: Locale) =>
  new Intl.DateTimeFormat(htmlLang[l], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);

/** True when a file exists in /public (used to show CV links only when the PDF is there). */
export const publicFileExists = (p: string) => existsSync(join(process.cwd(), 'public', p));
