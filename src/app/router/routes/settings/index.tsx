import { createRoute } from '@tanstack/react-router';
import { rootRoute } from '@/app/router/root-route';
import { SettingsPage } from '@/features/settings/pages/settings.page';

export const settingsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/settings',
	component: SettingsPage,
});
