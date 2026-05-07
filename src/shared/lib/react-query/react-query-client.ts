import { type DefaultOptions, QueryClient } from '@tanstack/react-query';

const defaultOptions: DefaultOptions = {
	queries: {
		refetchOnWindowFocus: false,
		retry: 1,
		staleTime: 2 * 60 * 1000,
	},
	mutations: {
		onError: (error: unknown) => {
			console.error('[react-query] Mutation error', error);
		},
	},
};

export const queryClient = new QueryClient({
	defaultOptions,
});
