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

interface SubscriptionListNoResultsStateProps {
	onResetFilters?: () => void;
}

export const SubscriptionListNoResultsState = ({
	onResetFilters,
}: SubscriptionListNoResultsStateProps) => {
	const { t } = useTranslation('subscriptions');

	return (
		<Empty className="rounded-3xl border border-solid">
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<SearchX className="size-5" />
				</EmptyMedia>
				<EmptyTitle>{t('noResultsState.title')}</EmptyTitle>
				<EmptyDescription>{t('noResultsState.description')}</EmptyDescription>
			</EmptyHeader>

			{onResetFilters && (
				<Button type="button" variant="outline" onClick={onResetFilters}>
					{t('noResultsState.resetFilters')}
				</Button>
			)}
		</Empty>
	);
};
