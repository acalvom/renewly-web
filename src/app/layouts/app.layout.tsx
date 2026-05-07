import { Link, Outlet } from '@tanstack/react-router';
import { Home, LibraryBig, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/shared/ui/utils';

const navigationItems = [
	{
		to: '/',
		labelKey: 'navigation.home',
		icon: Home,
	},
	{
		to: '/subscriptions',
		labelKey: 'navigation.subscriptions',
		icon: LibraryBig,
	},
	{
		to: '/settings',
		labelKey: 'navigation.settings',
		icon: Settings,
	},
] as const;

export const AppLayout = () => {
	const { t } = useTranslation('common');

	// TODO: Split into smaller components
	return (
		<div className="min-h-screen bg-background text-foreground">
			<div className="mx-auto flex min-h-screen w-full max-w-md flex-col border-x bg-background">
				<main className="flex-1 px-6 py-8 pb-24">
					<Outlet />
				</main>

				<nav className="fixed right-0 bottom-0 left-0 mx-auto w-full max-w-md border-t bg-background/95 px-4 py-3 backdrop-blur">
					<div className="grid grid-cols-3 gap-2">
						{navigationItems.map((item) => {
							const Icon = item.icon;

							return (
								<Link
									key={item.to}
									to={item.to}
									className="flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-muted-foreground text-xs transition-colors hover:text-foreground"
									activeProps={{
										className: cn(
											'flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs transition-colors',
											'bg-primary text-primary-foreground hover:text-primary-foreground',
										),
									}}
								>
									<Icon className="size-4" />
									<span>{t(item.labelKey)}</span>
								</Link>
							);
						})}
					</div>
				</nav>
			</div>
		</div>
	);
};
