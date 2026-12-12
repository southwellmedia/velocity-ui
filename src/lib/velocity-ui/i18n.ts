/**
 * Translations for Velocity UI components outside a Velocity project.
 * Built-in strings live in ./strings (en, es, fr). Override any of them with
 * setStrings('en', { form: { noResults: 'Nothing found' } }) before rendering.
 */
import { ui } from './strings';

type Dict = Record<string, unknown>;
export type TranslationParams = Record<string, string | number>;

const overrides: Record<string, Dict> = {};
export const defaultLocale = 'en';

/** Adds or replaces strings for a locale, merged over the built-in ones. */
export function setStrings(locale: string, strings: Dict): void {
  overrides[locale] = strings;
}

function lookup(dict: unknown, key: string): string | undefined {
  let node: unknown = dict;
  for (const part of key.split('.')) {
    if (!node || typeof node !== 'object') return undefined;
    node = (node as Dict)[part];
  }
  return typeof node === 'string' ? node : undefined;
}

export function translate(locale: string, key: string, params?: TranslationParams): string {
  const text =
    lookup(overrides[locale], key) ??
    lookup(ui[locale], key) ??
    lookup(overrides[defaultLocale], key) ??
    lookup(ui[defaultLocale], key) ??
    key;
  return params ? text.replace(/\{(\w+)\}/g, (m, name: string) => (name in params ? String(params[name]) : m)) : text;
}

/** The page's locale: Astro's i18n routing when it is on, otherwise the default. */
export function getLocale(astro: { currentLocale?: string | undefined }): string {
  return astro.currentLocale ?? defaultLocale;
}

export function useTranslations(locale: string) {
  return (key: string, params?: TranslationParams) => translate(locale, key, params);
}
