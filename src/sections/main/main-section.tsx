import { MainSectionBlur } from "./main-section-blur";
import { MainSectionContent } from "./main-section-content";
import { MainSectionHeart } from "./main-section-heart";
import { MainSectionLine } from "./main-section-line";
import { MainSectionProcessors } from "./main-section-processors";

export const MainSection = () => {
	return (
		<div className="h-196 relative pt-32 flex justify-center">
			<MainSectionContent />

			<MainSectionHeart />

			<MainSectionBlur />

			<MainSectionProcessors />

			<MainSectionLine />
		</div>
	);
};
