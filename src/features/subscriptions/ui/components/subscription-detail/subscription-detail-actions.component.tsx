import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/shadcn/button';

interface SubscriptionDetailActionsProps {
	onEdit?: () => void;
	onDelete?: () => void;
}

export const SubscriptionDetailActions = ({ onEdit, onDelete }: SubscriptionDetailActionsProps) => {
	const { t } = useTranslation();

	return (
		<div className="grid grid-cols-2 gap-3">
			<Button type="button" variant="outline" onClick={onEdit}>
				{t('actions.edit')}
			</Button>

			<Button type="button" variant="destructive" onClick={onDelete}>
				{t('actions.delete')}
			</Button>
		</div>
	);
};
