import i18n from 'i18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import { initReactI18next } from 'react-i18next';

export const DEFAULT_LANGUAGE = 'en-US';
export const LANGUAGE_STORAGE_KEY = 'renewly-language';

export type Language = 'en-US' | 'es-ES';
export const LANGUAGES = ['en-US', 'es-ES'] as const;

export type Namespace = 'common' | 'dashboard' | 'subscriptions' | 'settings' | 'zod';
export const NAMESPACES = ['common', 'dashboard', 'subscriptions', 'settings', 'zod'] as const;

const getInitialLanguage = (): Language => {
	const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
	const browserLanguage = navigator.language;

	if (storedLanguage && LANGUAGES.includes(storedLanguage)) return storedLanguage;
	if (browserLanguage.startsWith('es')) return 'es-ES';
	if (browserLanguage.startsWith('en')) return 'en-US';

	return DEFAULT_LANGUAGE;
};

void i18n
	.use(initReactI18next)
	.use(
		resourcesToBackend(
			(language: string, namespace: Namespace) => import(`./locales/${language}/${namespace}.json`),
		),
	)
	.init({
		lng: getInitialLanguage(),
		fallbackLng: DEFAULT_LANGUAGE,
		supportedLngs: LANGUAGES,
		ns: NAMESPACES,
		defaultNS: 'common',
		interpolation: {
			escapeValue: false,
		},
	});

i18n.on('languageChanged', (language) => {
	localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
});

export { i18n };
