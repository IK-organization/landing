import { cn } from "@/styles/classname";
import { MainSectionBlur } from "./main-section-blur";
import { MainSectionContent } from "./main-section-content";
import { MainSectionHeart } from "./main-section-heart";
import { MainSectionProcessors } from "./main-section-processors";

export const MainSection = () => {
	return (
		<div
			className={cn(
				"relative pt-10 flex justify-center h-72",
				"xs:pt-12 xs:h-104",
				"sm:pt-16 sm:h-120",
				"md:h-144",
				"lg:pt-24 lg:h-164",
				"xl:pt-32 xl:h-196",
			)}
		>
			<MainSectionContent />

			<MainSectionHeart />

			<MainSectionBlur />

			<MainSectionProcessors />
		</div>
	);
};
