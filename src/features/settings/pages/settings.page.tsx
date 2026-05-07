import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/shadcn/button';

export const SettingsPage = () => {
	const { t, i18n } = useTranslation('common');
	const { theme, setTheme } = useTheme();

	return (
		<div className="space-y-8">
			<div>
				<h1 className="font-semibold text-3xl tracking-tight">{t('navigation.settings')}</h1>
				<p className="mt-2 text-muted-foreground">{t('app.tagline')}</p>
			</div>

			<section className="space-y-3">
				<h2 className="font-medium">{t('theme.label')}</h2>

				<div className="flex flex-wrap gap-2">
					<Button type="button" variant="outline" onClick={() => setTheme('light')}>
						<Sun className="size-4" />
						{t('theme.light')}
					</Button>

					<Button type="button" variant="outline" onClick={() => setTheme('dark')}>
						<Moon className="size-4" />
						{t('theme.dark')}
					</Button>

					<Button type="button" onClick={() => setTheme('system')}>
						{t('theme.system')}
					</Button>
				</div>

				<p className="text-sm text-muted-foreground">Current theme: {theme}</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-medium">{t('language.label')}</h2>

				<div className="flex flex-wrap gap-2">
					<Button type="button" variant="outline" onClick={() => i18n.changeLanguage('es-ES')}>
						{t('language.spanish')}
					</Button>

					<Button type="button" variant="outline" onClick={() => i18n.changeLanguage('en-US')}>
						{t('language.english')}
					</Button>
				</div>

				<p className="text-sm text-muted-foreground">Current language: {i18n.language}</p>
			</section>
		</div>
	);
};
