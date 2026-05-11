import { useTranslation } from 'react-i18next';
import type { SubscriptionStatus } from '@/features/subscriptions/domain/entities/subscription-status.model';
import { Badge } from '@/shared/ui/shadcn/badge';
import { cn } from '@/shared/ui/utils';

interface SubscriptionStatusBadgeProps {
	status: SubscriptionStatus;
}

export const SubscriptionStatusBadge = ({ status }: SubscriptionStatusBadgeProps) => {
	const { t } = useTranslation('subscriptions');

	return (
		<Badge
			variant="outline"
			className={cn(
				'rounded-full border px-2.5 py-0.5 font-medium text-xs',
				status === 'active' &&
					'border-lime-300 bg-lime-100 text-lime-900 dark:border-lime-800 dark:bg-lime-950 dark:text-lime-200',
				status === 'paused' &&
					'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200',
				status === 'cancelled' &&
					'border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300',
			)}
		>
			{t(`status.${status}`)}
		</Badge>
	);
};
