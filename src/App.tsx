import { CalendarDays, Plus, RefreshCcw, Settings } from 'lucide-react';
import { Badge } from '@/shared/ui/shadcn/badge';
import { Button } from '@/shared/ui/shadcn/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/shadcn/card';
import { Input } from '@/shared/ui/shadcn/input';

const renewals = [
	{
		id: '1',
		name: 'Streaming plan',
		category: 'Streaming',
		amount: '12.99 €',
		period: 'Monthly',
		nextDate: 'Renews May 28',
	},
	{
		id: '2',
		name: 'Cloud storage',
		category: 'Cloud',
		amount: '59.99 €',
		period: 'Semiannual',
		nextDate: 'Renews Jun 14',
	},
	{
		id: '3',
		name: 'Design tools',
		category: 'Software',
		amount: '119.99 €',
		period: 'Yearly',
		nextDate: 'Renews Sep 02',
	},
];

export const App = () => {
	return (
		<div className="min-h-screen bg-[#FAFAF7] text-zinc-950 dark:bg-[#0E0F0F] dark:text-zinc-50">
			<main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-6">
				<header className="mb-6 flex items-center justify-between">
					<div>
						<p className="text-sm text-zinc-500 dark:text-zinc-400">Welcome back</p>
						<h1 className="font-semibold text-2xl tracking-tight">Renewly</h1>
					</div>

					<Button variant="outline" size="icon" className="rounded-full">
						<Settings className="size-4" />
					</Button>
				</header>

				<section className="mb-5 rounded-3xl bg-lime-300 p-5 text-zinc-950">
					<div className="mb-6 flex items-start justify-between">
						<div>
							<p className="text-sm opacity-70">Monthly equivalent</p>
							<p className="mt-1 font-semibold text-4xl tracking-tight">€42.98</p>
						</div>
						<div className="rounded-full bg-white/40 p-3">
							<RefreshCcw className="size-5" />
						</div>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<div className="rounded-2xl bg-white/35 p-3">
							<p className="text-xs opacity-70">Annual estimate</p>
							<p className="mt-1 font-medium">€515.76</p>
						</div>
						<div className="rounded-2xl bg-white/35 p-3">
							<p className="text-xs opacity-70">Active renewals</p>
							<p className="mt-1 font-medium">3</p>
						</div>
					</div>
				</section>

				<section className="mb-4 flex items-center gap-2">
					<Input
						placeholder="Search renewals"
						className="h-11 rounded-full border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
					/>
					<Button className="h-11 rounded-full bg-zinc-950 px-4 text-white hover:bg-zinc-800 dark:bg-lime-300 dark:text-zinc-950">
						<Plus className="mr-1 size-4" />
						Add
					</Button>
				</section>

				<section className="mb-4 flex gap-2 overflow-x-auto pb-1">
					<Badge
						variant="default"
						className="rounded-full bg-zinc-950 px-4 py-1.5 dark:bg-lime-300 dark:text-zinc-950"
					>
						All
					</Badge>
					<Badge variant="outline" className="rounded-full px-4 py-1.5">
						Monthly
					</Badge>
					<Badge variant="outline" className="rounded-full px-4 py-1.5">
						Semiannual
					</Badge>
					<Badge variant="outline" className="rounded-full px-4 py-1.5">
						Yearly
					</Badge>
				</section>

				<section className="space-y-3">
					{renewals.map((renewal) => (
						<Card
							key={renewal.id}
							className="rounded-3xl border-zinc-200 bg-white shadow-none dark:border-zinc-800 dark:bg-zinc-900"
						>
							<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
								<div className="flex items-center gap-3">
									<div className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800">
										<CalendarDays className="size-5" />
									</div>
									<div>
										<CardTitle className="text-base">{renewal.name}</CardTitle>
										<p className="text-sm text-zinc-500 dark:text-zinc-400">{renewal.category}</p>
									</div>
								</div>
								<p className="font-medium">{renewal.amount}</p>
							</CardHeader>
							<CardContent className="flex items-center justify-between pt-0 text-sm text-zinc-500 dark:text-zinc-400">
								<span>{renewal.period}</span>
								<span>{renewal.nextDate}</span>
							</CardContent>
						</Card>
					))}
				</section>
			</main>
		</div>
	);
};

export default App;
