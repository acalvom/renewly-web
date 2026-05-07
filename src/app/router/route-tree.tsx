import { createRootRoute, createRoute } from '@tanstack/react-router';

import { AppLayout } from '@/app/layouts/app.layout';
import { DashboardPage } from '@/features/dashboard/pages/dashboard.page';
import { RenewalsPage } from '@/features/renewals/pages/renewals.page';
import { SettingsPage } from '@/features/settings/pages/settings.page';

const rootRoute = createRootRoute({
	component: AppLayout,
});

const dashboardRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/',
	component: DashboardPage,
});

const renewalsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/renewals',
	component: RenewalsPage,
});

const settingsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/settings',
	component: SettingsPage,
});

export const routeTree = rootRoute.addChildren([dashboardRoute, renewalsRoute, settingsRoute]);
