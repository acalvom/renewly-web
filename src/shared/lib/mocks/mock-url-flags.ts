export const hasMockFlag = (flag: string): boolean => {
	return new URLSearchParams(window.location.search).get(flag) === 'true';
};
