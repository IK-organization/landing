"use client";

import { cn } from "@/styles/classname";
import { FeatureItem } from "../feature-item/feature-item";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { useTranslations } from "next-intl";
import { FeatureItem as FeatureItemType } from "../features.types";

export const FeaturesSection = () => {
	const t = useTranslations("sections.features");

	const features = t.raw("items") as FeatureItemType[];

	return (
		<ContentWrapper className={cn("space-y-8", "xs:space-y-10", "sm:space-y-16")} id="features">
			{features.map((feature, index) => (
				<FeatureItem {...feature} reverse={index % 2 === 1} key={feature.id} />
			))}
		</ContentWrapper>
	);
};
