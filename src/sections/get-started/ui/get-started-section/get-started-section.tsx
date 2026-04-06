import { GetStartedSectionBackgroundLine } from "../get-started-section-background-line/get-started-section-background-line";
import { GetStartedSectionBackground } from "../get-started-section-background/get-started-section-background";
import { GetStartedSectionContent } from "../get-started-section-content/get-started-section-content";

export const GetStartedSection = () => {
	return (
		<div className="flex items-center justify-center py-28 relative">
			<GetStartedSectionContent />

			<GetStartedSectionBackground />
			<GetStartedSectionBackgroundLine />
		</div>
	);
};
