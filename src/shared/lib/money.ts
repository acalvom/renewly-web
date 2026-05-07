export const formatMoney = (amountCents: number, currency = 'EUR', locale = 'en-US') => {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
	}).format(amountCents / 100);
};
