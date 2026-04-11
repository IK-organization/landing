import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { HealthIndexContent } from "../health-index-content/health-index-content";
import { HealthIndexCards } from "../health-index-cards/health-index-cards";
import { cn } from "@/styles/classname";

export const HealthIndexSection = () => {
	return (
		<ContentWrapper
			className={cn(
				"flex flex-col gap-5 items-center justify-center",
				"xl:flex-row-reverse xl:gap-8",
				"2xl:gap-32",
			)}
			id="health-index"
		>
			<HealthIndexContent />

			<HealthIndexCards />
		</ContentWrapper>
	);
};
