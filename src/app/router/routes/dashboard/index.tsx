import { createRoute } from '@tanstack/react-router';
import { rootRoute } from '@/app/router/root-route';
import { DashboardPage } from '@/features/dashboard/pages/dashboard.page';

export const dashboardRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/',
	component: DashboardPage,
});
