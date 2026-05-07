import * as z from 'zod';
import { DEFAULT_LANGUAGE, i18n } from '@/shared/i18n/i18n.config';

const getCurrentLanguage = () => {
	return i18n.resolvedLanguage ?? i18n.language ?? DEFAULT_LANGUAGE;
};

const applyZodLocale = () => {
	const language = getCurrentLanguage();

	z.config(language.startsWith('es') ? z.locales.es() : z.locales.en());
};

applyZodLocale();

i18n.on('initialized', applyZodLocale);
i18n.on('languageChanged', applyZodLocale);

export { z };
