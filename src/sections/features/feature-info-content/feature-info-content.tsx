import { FeatureContentWrapper } from "../feature-content-wrapper/feature-content-wrapper";
import { FeatureInfoCard } from "../feature-info-card/feature-info-card";
import { INFO_CARDS } from "@/shared/constants/user";

export const FeatureInfoContent = () => {
	return (
		<FeatureContentWrapper>
			<div className="space-y-6">
				<p className="font-bold text-2xl">Fill in details</p>

				<div className="space-y-3">
					{INFO_CARDS.map((item) => (
						<FeatureInfoCard {...item} key={item.title} />
					))}
				</div>
			</div>
		</FeatureContentWrapper>
	);
};
