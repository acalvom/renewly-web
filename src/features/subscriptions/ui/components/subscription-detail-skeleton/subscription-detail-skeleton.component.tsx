import { Skeleton } from '@/shared/ui/shadcn/skeleton';

export const SubscriptionDetailSkeleton = () => {
	return (
		<div className="space-y-6">
			<div className="space-y-3">
				<Skeleton className="h-4 w-24" />
				<Skeleton className="h-9 w-48" />
				<Skeleton className="h-4 w-64" />
			</div>

			<div className="rounded-3xl border p-5">
				<Skeleton className="mb-5 h-5 w-24" />

				<div className="space-y-4">
					{Array.from({ length: 4 }).map((_, index) => (
						<div key={`detail-skeleton-row-${index}`} className="flex items-center justify-between">
							<Skeleton className="h-4 w-28" />
							<Skeleton className="h-4 w-20" />
						</div>
					))}
				</div>
			</div>

			<div className="grid grid-cols-2 gap-3">
				<Skeleton className="h-10 rounded-md" />
				<Skeleton className="h-10 rounded-md" />
			</div>
		</div>
	);
};
