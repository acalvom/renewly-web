import { useQueryClient } from '@tanstack/react-query';

import type { CreateSubscription } from '@/features/subscriptions/domain/entities/subscription.entity';
import { subscriptionMockRepository } from '@/features/subscriptions/infrastructure/repositories/subscription-mock.repository';
import { QUERY_KEYS, useMutationWrapper } from '@/shared/lib/react-query';

export const useAddSubscription = () => {
	const queryClient = useQueryClient();

	return useMutationWrapper(
		(subscription: CreateSubscription) => subscriptionMockRepository.add(subscription),
		{
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.subscriptions.lists(),
				});
			},
		},
	);
};
