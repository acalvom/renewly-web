import { createRoute, Outlet } from '@tanstack/react-router';
import { rootRoute } from '@/app/router/root-route';
import { AddSubscriptionPage } from '@/features/subscriptions/ui/pages/add-subscription/add-subscription.page';
import { SubscriptionDetailPage } from '@/features/subscriptions/ui/pages/subscription-detail/subscription-detail.page';
import { SubscriptionsPage } from '@/features/subscriptions/ui/pages/subscriptions/subscriptions.page';

export const subscriptionsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/subscriptions',
	component: () => <Outlet />,
});

export const subscriptionsIndexRoute = createRoute({
	getParentRoute: () => subscriptionsRoute,
	path: '/',
	component: SubscriptionsPage,
});

export const subscriptionDetailRoute = createRoute({
	getParentRoute: () => subscriptionsRoute,
	path: '$subscriptionId',
	component: SubscriptionDetailPage,
});

export const addSubscriptionRoute = createRoute({
	getParentRoute: () => subscriptionsRoute,
	path: 'new',
	component: AddSubscriptionPage,
});
