import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/shared/ui/shadcn/button';

export const App = () => {
	const { theme, setTheme } = useTheme();

	return (
		<div className="flex min-h-screen items-center justify-center bg-background text-foreground">
			<div className="space-y-4 rounded-3xl border bg-card p-6 text-card-foreground">
				<h1 className="font-semibold text-2xl">Renewly</h1>
				<p className="text-muted-foreground">Current theme: {theme}</p>

				<div className="flex gap-2">
					<Button type="button" variant="outline" onClick={() => setTheme('light')}>
						<Sun className="size-4" />
						Light
					</Button>

					<Button type="button" variant="outline" onClick={() => setTheme('dark')}>
						<Moon className="size-4" />
						Dark
					</Button>

					<Button type="button" onClick={() => setTheme('system')}>
						System
					</Button>
				</div>
			</div>
		</div>
	);
};
