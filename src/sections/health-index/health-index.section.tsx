import { ContentWrapper } from "@/shared/content-wrapper/content-wrapper";
import { HealthIndexContent } from "./health-index-content";
import { HealthIndexCards } from "./health-index-cards";

export const HealthIndexSection = () => {
	return (
		<ContentWrapper className="space-y-5">
			<HealthIndexContent />

			<HealthIndexCards />
		</ContentWrapper>
	);
};
