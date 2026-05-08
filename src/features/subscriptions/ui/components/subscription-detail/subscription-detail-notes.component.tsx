import { useTranslation } from 'react-i18next';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/shadcn/card';

interface SubscriptionNotesProps {
	notes?: string | null;
}

export const SubscriptionNotes = ({ notes }: SubscriptionNotesProps) => {
	const { t } = useTranslation('subscriptions');

	if (!notes) return null;

	return (
		<Card className="rounded-3xl shadow-none">
			<CardHeader>
				<CardTitle>{t('form.notes')}</CardTitle>
			</CardHeader>

			<CardContent>
				<p className="text-muted-foreground">{notes}</p>
			</CardContent>
		</Card>
	);
};
