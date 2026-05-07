import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/shared/lib/react-query';
import { subscriptionMockRepository } from '../../infrastructure/repositories/subscription-mock.repository';

export const useGetSubscription = (id: string) => {
	return useQuery({
		queryKey: QUERY_KEYS.subscriptions.detail(id),
		queryFn: () => subscriptionMockRepository.getById(id),
		enabled: Boolean(id),
	});
};
