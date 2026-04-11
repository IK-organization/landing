"use client";

import { FeatureContentWrapper } from "../feature-content-wrapper/feature-content-wrapper";
import { FeatureInfoCard } from "../feature-info-card/feature-info-card";
import { INFO_CARDS } from "@/shared/constants/user";
import { useTranslations } from "next-intl";

export const FeatureInfoContent = () => {
	const t = useTranslations();

	return (
		<FeatureContentWrapper>
			<div className="space-y-6">
				<p className="font-bold text-2xl">{t("sections.features.items.2.info.title")}</p>

				<div className="space-y-3">
					{INFO_CARDS.map((item) => (
						<FeatureInfoCard title={t(item.title)} text={t(item.text)} icon={item.icon} key={item.title} />
					))}
				</div>
			</div>
		</FeatureContentWrapper>
	);
};
