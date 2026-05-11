import type { PropsWithChildren } from 'react';
import { Toaster } from '@/shared/ui/shadcn/sonner';

import { QueryProvider } from './query.provider';
import { ThemeProvider } from './theme.provider';

export const AppProvider = ({ children }: PropsWithChildren) => {
	return (
		<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
			<QueryProvider>
				{children}
				<Toaster />
			</QueryProvider>
		</ThemeProvider>
	);
};
