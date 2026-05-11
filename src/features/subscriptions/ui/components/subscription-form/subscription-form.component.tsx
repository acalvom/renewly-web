import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { BILLING_PERIODS } from '@/features/subscriptions/domain/entities/billing-period.model';
import { SUBSCRIPTION_CATEGORIES } from '@/features/subscriptions/domain/entities/subscription-category.model';
import { SUBSCRIPTION_STATUSES } from '@/features/subscriptions/domain/entities/subscription-status.model';
import {
	DEFAULT_SUBSCRIPTION_FORM_VALUES,
	type SubscriptionFormModel,
	SubscriptionFormSchema,
} from '@/features/subscriptions/ui/models/subscription-form.model';
import { PositiveNumberInput } from '@/shared/ui/app/positive-number-input';
import { Button } from '@/shared/ui/shadcn/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/shadcn/field';
import { Input } from '@/shared/ui/shadcn/input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/shared/ui/shadcn/select';
import { Textarea } from '@/shared/ui/shadcn/textarea';

interface SubscriptionFormProps {
	defaultValues?: SubscriptionFormModel;
	submitLabel: string;
	isSubmitting?: boolean;
	onSubmit: (values: SubscriptionFormModel) => void;
}

export const SubscriptionForm = ({
	defaultValues = DEFAULT_SUBSCRIPTION_FORM_VALUES,
	submitLabel,
	isSubmitting = false,
	onSubmit,
}: SubscriptionFormProps) => {
	const { t } = useTranslation('subscriptions');

	const { control, handleSubmit } = useForm<SubscriptionFormModel>({
		resolver: zodResolver(SubscriptionFormSchema),
		defaultValues,
	});

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<FieldGroup>
				<Controller
					name="name"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={field.name}>{t('form.name')}</FieldLabel>
							<Input
								{...field}
								id={field.name}
								aria-invalid={fieldState.invalid}
								placeholder={t('form.placeholders.name')}
								autoComplete="off"
							/>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="description"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={field.name}>{t('form.description')}</FieldLabel>
							<Input
								{...field}
								id={field.name}
								aria-invalid={fieldState.invalid}
								placeholder={t('form.placeholders.description')}
								autoComplete="off"
							/>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="category"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>{t('form.category')}</FieldLabel>
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger aria-invalid={fieldState.invalid} className="w-full">
									<SelectValue placeholder={t('form.placeholders.category')} />
								</SelectTrigger>
								<SelectContent>
									{SUBSCRIPTION_CATEGORIES.map((category) => (
										<SelectItem key={category} value={category}>
											{t(`categories.${category}`)}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="amount"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={field.name}>{t('form.amount')}</FieldLabel>
							<PositiveNumberInput
								{...field}
								id={field.name}
								aria-invalid={fieldState.invalid}
								placeholder={t('form.placeholders.amount')}
							/>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="billingPeriod"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>{t('form.billingPeriod')}</FieldLabel>
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger aria-invalid={fieldState.invalid} className="w-full">
									<SelectValue placeholder={t('form.placeholders.billingPeriod')} />
								</SelectTrigger>
								<SelectContent>
									{BILLING_PERIODS.map((billingPeriod) => (
										<SelectItem key={billingPeriod} value={billingPeriod}>
											{t(`billingPeriods.${billingPeriod}`)}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="nextPaymentDate"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={field.name}>{t('form.nextPaymentDate')}</FieldLabel>
							<Input {...field} id={field.name} type="date" aria-invalid={fieldState.invalid} />
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="status"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>{t('form.status')}</FieldLabel>
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger aria-invalid={fieldState.invalid} className="w-full">
									<SelectValue placeholder={t('form.placeholders.status')} />
								</SelectTrigger>
								<SelectContent>
									{SUBSCRIPTION_STATUSES.map((status) => (
										<SelectItem key={status} value={status}>
											{t(`status.${status}`)}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Controller
					name="notes"
					control={control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor={field.name}>{t('form.notes')}</FieldLabel>
							<Textarea
								{...field}
								id={field.name}
								aria-invalid={fieldState.invalid}
								placeholder={t('form.placeholders.notes')}
								className="min-h-24 resize-none"
							/>
							{fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
						</Field>
					)}
				/>

				<Button type="submit" className="w-full rounded-full" disabled={isSubmitting}>
					{submitLabel}
				</Button>
			</FieldGroup>
		</form>
	);
};
