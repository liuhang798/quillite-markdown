// Persist the preference, not its resolved value: "system" must survive a restart.
export const interfaceLanguages = Object.freeze({
  'zh-CN': '简体中文', 'zh-TW': '繁體中文', en: 'English', ja: '日本語',
  ko: '한국어', es: 'Español', fr: 'Français', de: 'Deutsch',
  'pt-BR': 'Português (Brasil)', it: 'Italiano', ru: 'Русский',
});
const systemLabels = {
  'zh-CN': '跟随系统', 'zh-TW': '跟隨系統', en: 'System default', ja: 'システム設定に従う',
  ko: '시스템 설정 따르기', es: 'Idioma del sistema', fr: 'Langue du système', de: 'Systemsprache',
  'pt-BR': 'Idioma do sistema', it: 'Lingua di sistema', ru: 'Язык системы',
};
export const systemLanguageLabel = locale => systemLabels[locale] || systemLabels.en;
export const normalizeInterfacePreference = value =>
  typeof value === 'string' && Object.hasOwn(interfaceLanguages, value) ? value : 'system';

export function resolveInterfaceLanguage(preference, languages = []) {
  const choice = normalizeInterfacePreference(preference);
  if (choice !== 'system') return choice;
  for (const tag of languages) {
    try {
      const locale = new Intl.Locale(tag);
      if (locale.language === 'zh') return locale.maximize().script === 'Hant' ? 'zh-TW' : 'zh-CN';
      if (locale.language === 'pt') return 'pt-BR'; // The only Portuguese translation offered.
      if (Object.hasOwn(interfaceLanguages, locale.language)) return locale.language;
    } catch { /* An invalid OS hint must not block startup. */ }
  }
  return 'en';
}

export function currentSystemLanguages() {
  return navigator.languages?.length ? navigator.languages : [navigator.language];
}

// For auxiliaries that provide only Chinese and English text (e.g. release notes).
export function prefersChinese(locale) {
  return locale === 'zh' || locale === 'zh-CN' || locale === 'zh-TW';
}
