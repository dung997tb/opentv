export const locales = ['zh-CN', 'en-US', 'ja-JP', 'ko-KR', 'vi-VN'] as const;
export type Locale = typeof locales[number];
export type LanguagePreference = Locale | 'system';

export function matchLanguage(tag?: string | null): Locale | undefined {
  const base = tag?.trim().toLowerCase().slice(0, 2);
  return locales.find(locale => locale.slice(0, 2) === base);
}

export function systemLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en-US';
  for (const tag of [...(navigator.languages ?? []), navigator.language]) {
    const locale = matchLanguage(tag);
    if (locale) return locale;
  }
  return 'en-US';
}
