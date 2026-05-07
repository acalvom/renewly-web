import { createRootRoute, createRoute } from '@tanstack/react-router';

import { AppLayout } from '@/app/layouts/app.layout';
import { DashboardPage } from '@/features/dashboard/pages/dashboard.page';
import { SettingsPage } from '@/features/settings/pages/settings.page';
import { SubscriptionsPage } from '@/features/subscriptions/ui/pages/subscriptions/subscriptions.page';

const rootRoute = createRootRoute({
	component: AppLayout,
});

const dashboardRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/',
	component: DashboardPage,
});

const subscriptionsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/subscriptions',
	component: SubscriptionsPage,
});

const settingsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/settings',
	component: SettingsPage,
});

export const routeTree = rootRoute.addChildren([dashboardRoute, subscriptionsRoute, settingsRoute]);
