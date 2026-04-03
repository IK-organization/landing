import { HeartIcon } from "@/shared/ui/icons/heart-icon";
import { WhiteGradient } from "@/shared/ui/icons/white-gradient";
import { cn } from "@/styles/classname";

export const MainSectionHeart = () => {
	return (
		<HeartIcon
			className={cn(
				"absolute -z-1 w-80 h-66 top-0",
				"xs:w-96 xs:h-80",
				"sm:w-126 sm:h-102",
				"lg:w-150 lg:h-124 lg:top-4",
				"xl:top-8 xl:w-180 xl:h-150",
			)}
			pathId="main-section-heart"
			pathColor={<WhiteGradient id="main-section-heart" />}
		/>
	);
};
