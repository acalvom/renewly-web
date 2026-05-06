import { APP_CONFIG } from '@/shared/config/app.config';

export const App = () => {
	return <h1>{APP_CONFIG.name}</h1>;
};
