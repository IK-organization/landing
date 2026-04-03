import { cn } from "@/styles/classname";
import { MainSectionBlur } from "../main-section-blur/main-section-blur";
import { MainSectionContent } from "../main-section-content/main-section-content";
import { MainSectionHeart } from "../main-section-heart/main-section-heart";
import { MainSectionProcessors } from "../main-section-processors/main-section-processors";

export const MainSection = () => {
	return (
		<div
			className={cn(
				"relative pt-10 flex justify-center h-72",
				"xs:pt-12 xs:h-96",
				"sm:pt-16 sm:h-104",
				"md:h-112",
				"lg:pt-24 lg:h-148",
				"xl:pt-32 xl:h-168",
			)}
		>
			<MainSectionContent />

			<MainSectionHeart />

			<MainSectionBlur />

			<MainSectionProcessors />
		</div>
	);
};
