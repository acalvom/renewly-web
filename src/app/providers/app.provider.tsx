import type { PropsWithChildren } from 'react';

import { QueryProvider } from './query.provider';
import { ThemeProvider } from './theme.provider';

export const AppProvider = ({ children }: PropsWithChildren) => {
	return (
		<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
			<QueryProvider>{children}</QueryProvider>
		</ThemeProvider>
	);
};
