import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/ui/shadcn/button';

export const SubscriptionDetailPageHeader = () => {
	const { t } = useTranslation();

	return (
		<Button asChild variant="ghost" className="-ml-3">
			<Link to="/subscriptions">
				<ArrowLeft className="size-4" />
				{t('actions.back')}
			</Link>
		</Button>
	);
};
