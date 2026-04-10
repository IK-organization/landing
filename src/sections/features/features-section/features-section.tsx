import { cn } from "@/styles/classname";
import { FeatureItem } from "../feature-item/feature-item";
import { FEATURES_LIST } from "../features.config";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";

export const FeaturesSection = () => {
	return (
		<ContentWrapper className={cn("space-y-8", "xs:space-y-10", "sm:space-y-16")} id="features">
			{FEATURES_LIST.map((feature, index) => (
				<FeatureItem {...feature} reverse={index % 2 === 1} key={feature.title} />
			))}
		</ContentWrapper>
	);
};
