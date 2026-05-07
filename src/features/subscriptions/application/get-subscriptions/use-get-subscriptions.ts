import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/shared/lib/react-query';
import { subscriptionMockRepository } from '../../infrastructure/repositories/subscription-mock.repository';

export const useGetSubscriptions = () => {
	return useQuery({
		queryKey: QUERY_KEYS.subscriptions.lists(),
		queryFn: () => subscriptionMockRepository.getAll(),
	});
};
