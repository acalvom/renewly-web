import { Link } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/shadcn/button';

export const SubscriptionListHeader = () => {
	const { t } = useTranslation('subscriptions');

	return (
		<div className="flex items-start justify-between gap-4">
			<div>
				<h1 className="font-semibold text-3xl tracking-tight">{t('title')}</h1>
				<p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
			</div>

			<Button asChild size="icon" className="shrink-0 rounded-full">
				<Link to="/subscriptions/new" aria-label={t('actions.add.title')}>
					<Plus className="size-4" />
				</Link>
			</Button>
		</div>
	);
};
