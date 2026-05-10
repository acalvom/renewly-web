const parseDateOnly = (date: string): Date => {
	const [year, month, day] = date.split('-').map(Number);

	return new Date(year, month - 1, day);
};

export const formatDate = (date: string, locale = 'en-US') => {
	return new Intl.DateTimeFormat(locale, {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	}).format(parseDateOnly(date));
};
