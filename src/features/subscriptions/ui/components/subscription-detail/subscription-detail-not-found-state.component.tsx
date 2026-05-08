import { Link } from '@tanstack/react-router';
import { SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/shadcn/button';
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/shared/ui/shadcn/empty';

export const SubscriptionDetailNotFoundState = () => {
	const { t } = useTranslation('subscriptions');

	return (
		<Empty className="rounded-3xl border border-solid">
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<SearchX className="size-5" />
				</EmptyMedia>
				<EmptyTitle>{t('subscriptions:notFoundState.title')}</EmptyTitle>
				<EmptyDescription>{t('subscriptions:notFoundState.description')}</EmptyDescription>
			</EmptyHeader>

			<Button asChild type="button">
				<Link to="/subscriptions">{t('actions.back')}</Link>
			</Button>
		</Empty>
	);
};
