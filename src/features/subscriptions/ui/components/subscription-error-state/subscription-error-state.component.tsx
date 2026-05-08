import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/shadcn/button';
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/shared/ui/shadcn/empty';

interface SubscriptionErrorStateProps {
	onRetry: () => void;
}

export const SubscriptionErrorState = ({ onRetry }: SubscriptionErrorStateProps) => {
	const { t } = useTranslation('subscriptions');

	return (
		<Empty className="rounded-3xl border border-solid">
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<AlertTriangle className="size-5 text-destructive" />
				</EmptyMedia>
				<EmptyTitle>{t('errorState.title')}</EmptyTitle>
				<EmptyDescription>{t('errorState.description')}</EmptyDescription>
			</EmptyHeader>

			<Button type="button" onClick={onRetry}>
				<RotateCcw className="size-4" />
				{t('errorState.retry')}
			</Button>
		</Empty>
	);
};
