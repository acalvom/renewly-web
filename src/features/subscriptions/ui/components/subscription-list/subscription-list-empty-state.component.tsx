import { HeartCrack } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/shared/ui/shadcn/empty';

export const SubscriptionListEmptyState = () => {
	const { t } = useTranslation('subscriptions');

	return (
		<Empty className="rounded-3xl border border-solid">
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<HeartCrack className="size-5" />
				</EmptyMedia>
				<EmptyTitle>{t('emptyState.title')}</EmptyTitle>
				<EmptyDescription>{t('emptyState.description')}</EmptyDescription>
			</EmptyHeader>
		</Empty>
	);
};
