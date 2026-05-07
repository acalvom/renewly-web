export const delay = (ms: number = 300): Promise<void> => {
	return new Promise((resolve) => window.setTimeout(resolve, ms));
};
