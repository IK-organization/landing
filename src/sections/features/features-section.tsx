import { FeatureItem } from "./feature-item";
import { FEATURES_LIST } from "./features.config";

export const FeaturesSection = () => {
	return (
		<div className="space-y-8">
			{FEATURES_LIST.map((feature) => (
				<FeatureItem {...feature} key={feature.title} />
			))}
		</div>
	);
};
