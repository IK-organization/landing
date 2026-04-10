"use client";

import { cn } from "@/styles/classname";
import { FeatureItem } from "../feature-item/feature-item";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { useTranslations } from "next-intl";
import { FeatureDashboardContent } from "../feature-dashboard-content/feature-dashboard-content";
import { FeatureReportContent } from "../feature-report-content/feature-report-content";
import { FeatureInfoContent } from "../feature-info-content/feature-info-content";
import { FeatureItem as FeatureItemType } from "../features.types";

const FEATURE_CONTENT_COMPONENTS = [FeatureDashboardContent, FeatureReportContent, FeatureInfoContent];

export const FeaturesSection = () => {
	const t = useTranslations("sections.features");

	const features = t.raw("items") as FeatureItemType[];

	return (
		<ContentWrapper className={cn("space-y-8", "xs:space-y-10", "sm:space-y-16")} id="features">
			{features.map((feature, index) => (
				<FeatureItem
					title={feature.title}
					text={feature.text}
					content={FEATURE_CONTENT_COMPONENTS[index]}
					reverse={index % 2 === 1}
					key={feature.title}
				/>
			))}
		</ContentWrapper>
	);
};
