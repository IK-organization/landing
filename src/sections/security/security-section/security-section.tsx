import { SecuritySectionContent } from "../security-section-content/security-section-content";
import { SecuritySectionProcessors } from "../security-section-processors/security-section-processors";

export const SecuritySection = () => {
	return (
		<div className="relative flex items-center justify-center" id="security">
			<SecuritySectionContent />

			<SecuritySectionProcessors />
		</div>
	);
};
