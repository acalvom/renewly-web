import {
	Clapperboard,
	Cloud,
	Cpu,
	Dumbbell,
	Gamepad2,
	GraduationCap,
	Hamburger,
	type LucideIcon,
	Music,
	Newspaper,
	ShoppingBag,
	Sparkles,
} from 'lucide-react';
import type { SubscriptionCategory } from '../../domain/entities/subscription-category.model';

const SUBSCRIPTION_CATEGORY_ICONS: Record<SubscriptionCategory, LucideIcon> = {
	musicAndPodcasts: Music,
	videoAndFilms: Clapperboard,
	gaming: Gamepad2,
	foodDelivery: Hamburger,
	shopping: ShoppingBag,
	software: Cpu,
	cloud: Cloud,
	newsAndMagazines: Newspaper,
	education: GraduationCap,
	healthAndFitness: Dumbbell,
	other: Sparkles,
};

export const getSubscriptionCategoryIcon = (category: SubscriptionCategory): LucideIcon => {
	return SUBSCRIPTION_CATEGORY_ICONS[category];
};
