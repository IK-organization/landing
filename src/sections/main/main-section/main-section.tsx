import { MainSectionBlur } from "../main-section-blur/main-section-blur";
import { MainSectionContent } from "../main-section-content/main-section-content";
import { MainSectionProcessors } from "../main-section-processors/main-section-processors";

export const MainSection = () => {
	return (
		<div className="relative pt-6 flex justify-center">
			<MainSectionContent />

			<MainSectionBlur />

			<MainSectionProcessors />
		</div>
	);
};
