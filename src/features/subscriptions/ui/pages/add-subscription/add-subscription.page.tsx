import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { useAddSubscription } from '@/features/subscriptions/application/add-subscription/use-add-subscription';
import { SubscriptionForm } from '@/features/subscriptions/ui/components/subscription-form/subscription-form.component';
import { toCreateSubscription } from '@/features/subscriptions/ui/mappers/subscription-form.mapper';
import type { SubscriptionFormModel } from '@/features/subscriptions/ui/models/subscription-form.model';
import { Button } from '@/shared/ui/shadcn/button';
import { Card, CardContent } from '@/shared/ui/shadcn/card';

export const AddSubscriptionPage = () => {
	const { t } = useTranslation('subscriptions');
	const navigate = useNavigate();
	const { mutateAsync: addSubscription, isPending } = useAddSubscription();

	const onSubmit = async (data: SubscriptionFormModel) => {
		const createdSubscription = await addSubscription(toCreateSubscription(data));

		if (!createdSubscription) {
			toast.error(t('messages.createError'));
			return;
		}

		toast.success(t('messages.created'));

		await navigate({ to: '/subscriptions' });
	};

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
					<SubscriptionForm
						submitLabel={t('actions.add.title')}
						isSubmitting={isPending}
						onSubmit={onSubmit}
					/>
				</CardContent>
			</Card>
		</div>
	);
};
