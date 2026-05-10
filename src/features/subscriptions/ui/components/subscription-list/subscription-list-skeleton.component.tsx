import { Skeleton } from '@/shared/ui/shadcn/skeleton';

export const SubscriptionListSkeleton = () => {
	return (
		<section className="space-y-3">
			{Array.from({ length: 5 }).map((_, index) => (
				<div
					key={`subscription-list-skeleton-${index}`}
					className="flex items-center gap-4 rounded-3xl border  p-4"
				>
					<Skeleton className="size-12 rounded-2xl" />

					<div className="flex-1 space-y-2">
						<div className="flex items-start justify-between gap-3">
							<div className="space-y-2">
								<Skeleton className="h-4 w-28" />
								<Skeleton className="h-3 w-24" />
							</div>

							<div className="space-y-2">
								<Skeleton className="ml-auto h-4 w-16" />
								<Skeleton className="ml-auto h-3 w-12" />
							</div>
						</div>

						<Skeleton className="h-3 w-36" />
					</div>

					<Skeleton className="h-4 w-2" />
				</div>
			))}
		</section>
	);
};
