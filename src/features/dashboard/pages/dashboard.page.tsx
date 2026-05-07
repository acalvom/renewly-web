import { useTranslation } from 'react-i18next';

export const DashboardPage = () => {
	const { t } = useTranslation(['common', 'dashboard']);

	return (
		<div className="space-y-2">
			<p className="text-sm text-muted-foreground">{t('dashboard:welcomeBack')}</p>
			<h1 className="font-semibold text-3xl tracking-tight">{t('common:app.name')}</h1>
			<p className="text-muted-foreground">{t('common:app.tagline')}</p>
		</div>
	);
};
