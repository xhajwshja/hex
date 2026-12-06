export type Lang = 'en';
export type Params = Record<string, string | number>;
export type Dictionary = Record<string, string>;

export const DEFAULT_LANG: Lang = 'en';

/** Languages available in the game. */
export const LANGS: readonly { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
];

export const isLang = (v: unknown): v is Lang => v === 'en';

/** Always default to English, regardless of browser or saved locale. */
export const guessLang = (_browserLang: string | undefined): Lang => 'en';

/** Replace template parameters such as `{name}`. */
export function format(text: string, params?: Params): string {
  return params ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m)) : text;
}

/** Translate `key` to `lang` using the provided dictionaries. */
export function translate(lang: Lang, dicts: Partial<Record<Lang, Dictionary>>, key: string, params?: Params): string {
  return format(dicts[lang]?.[key] ?? key, params);
}
