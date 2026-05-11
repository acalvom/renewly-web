export const SUBSCRIPTION_CATEGORIES = [
	'musicAndPodcasts',
	'videoAndFilms',
	'gaming',
	'foodDelivery',
	'shopping',
	'software',
	'cloud',
	'newsAndMagazines',
	'education',
	'healthAndFitness',
	'other',
] as const;

export type SubscriptionCategory =
	| 'musicAndPodcasts'
	| 'videoAndFilms'
	| 'gaming'
	| 'foodDelivery'
	| 'shopping'
	| 'software'
	| 'cloud'
	| 'newsAndMagazines'
	| 'education'
	| 'healthAndFitness'
	| 'other';
