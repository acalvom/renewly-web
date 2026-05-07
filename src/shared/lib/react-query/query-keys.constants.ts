export const QUERY_KEYS = {
	subscriptions: {
		all: ['subscriptions'] as const,
		lists: () => [...QUERY_KEYS.subscriptions.all, 'list'] as const,
		list: (filters?: unknown) => [...QUERY_KEYS.subscriptions.lists(), filters] as const,
		details: () => [...QUERY_KEYS.subscriptions.all, 'detail'] as const,
		detail: (id: string) => [...QUERY_KEYS.subscriptions.details(), id] as const,
	},
} as const;
