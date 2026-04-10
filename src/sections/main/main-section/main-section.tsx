import { cn } from "@/styles/classname";
import { MainSectionBlur } from "../main-section-blur/main-section-blur";
import { MainSectionContent } from "../main-section-content/main-section-content";
import { MainSectionProcessors } from "../main-section-processors/main-section-processors";

export const MainSection = () => {
	return (
		<div className={cn("relative pt-2 flex justify-center", "xl:pt-6")} id="home">
			<MainSectionContent />

			<MainSectionBlur />

			<MainSectionProcessors />
		</div>
	);
};
