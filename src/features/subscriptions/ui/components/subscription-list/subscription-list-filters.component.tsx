import { useTranslation } from 'react-i18next';

import {
	SUBSCRIPTION_STATUS_FILTERS,
	type SubscriptionStatusFilter,
} from '@/features/subscriptions/ui/models/subscription-filters.model';
import { Button } from '@/shared/ui/shadcn/button';
import { Input } from '@/shared/ui/shadcn/input';

interface SubscriptionListFiltersProps {
	search: string;
	status: SubscriptionStatusFilter;
	onSearchChange: (search: string) => void;
	onStatusChange: (status: SubscriptionStatusFilter) => void;
}

export const SubscriptionListFilters = ({
	search,
	status,
	onSearchChange,
	onStatusChange,
}: SubscriptionListFiltersProps) => {
	const { t } = useTranslation('subscriptions');

	return (
		<div className="space-y-4">
			<Input
				value={search}
				onChange={(event) => onSearchChange(event.target.value)}
				placeholder={t('filters.searchPlaceholder')}
				className="h-11 rounded-full"
			/>

			<div className="flex gap-2 overflow-x-auto pb-1">
				{SUBSCRIPTION_STATUS_FILTERS.map((statusFilter) => (
					<Button
						key={statusFilter}
						type="button"
						variant={status === statusFilter ? 'default' : 'outline'}
						size="sm"
						className="shrink-0 rounded-full"
						onClick={() => onStatusChange(statusFilter)}
					>
						{t(`filters.status.${statusFilter}`)}
					</Button>
				))}
			</div>
		</div>
	);
};
