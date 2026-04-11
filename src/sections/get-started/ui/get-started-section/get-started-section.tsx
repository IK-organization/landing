import { cn } from "@/styles/classname";
import { GetStartedSectionBackgroundLine } from "../get-started-section-background-line/get-started-section-background-line";
import { GetStartedSectionBackground } from "../get-started-section-background/get-started-section-background";
import { GetStartedSectionContent } from "../get-started-section-content/get-started-section-content";

export const GetStartedSection = () => {
	return (
		<div className={cn("flex items-center justify-center py-12 relative", "xl:py-28")}>
			<GetStartedSectionContent />

			<GetStartedSectionBackground />

			<GetStartedSectionBackgroundLine />
		</div>
	);
};
