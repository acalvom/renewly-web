import { rootRoute } from './root-route';
import { dashboardRoute } from './routes/dashboard';
import { settingsRoute } from './routes/settings';
import {
	subscriptionDetailRoute,
	subscriptionsIndexRoute,
	subscriptionsRoute,
} from './routes/subscriptions';

export const routeTree = rootRoute.addChildren([
	dashboardRoute,
	subscriptionsRoute.addChildren([subscriptionsIndexRoute, subscriptionDetailRoute]),
	settingsRoute,
]);
