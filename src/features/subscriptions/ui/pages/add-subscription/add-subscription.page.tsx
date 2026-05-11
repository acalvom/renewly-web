import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/shadcn/button';
import { Card, CardContent } from '@/shared/ui/shadcn/card';

export const AddSubscriptionPage = () => {
	const { t } = useTranslation('subscriptions');

	return (
		<div className="space-y-6">
			<Button asChild variant="ghost" className="-ml-3">
				<Link to="/subscriptions">
					<ArrowLeft className="size-4" />
					{t('common:actions.back')}
				</Link>
			</Button>

			<div>
				<h1 className="font-semibold text-3xl tracking-tight">{t('actions.add.title')}</h1>
				<p className="mt-2 text-muted-foreground">{t('actions.add.description')}</p>
			</div>

			<Card className="rounded-3xl shadow-none">
				<CardContent className="p-5">
					<p className="text-muted-foreground text-sm">{t('actions.add.placeholder')}</p>
				</CardContent>
			</Card>
		</div>
	);
};
