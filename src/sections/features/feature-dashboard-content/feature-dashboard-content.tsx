"use client";

import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { Button } from "@/shared/ui/button/button";
import { ProgressChart } from "@/shared/ui/progress-chart/progress-chart";
import { ProgressLabel } from "@/shared/ui/progress-label/progress-label";
import Link from "next/link";
import { FeatureContentWrapper } from "../feature-content-wrapper/feature-content-wrapper";
import { HEALTH_INDEX, HEALTH_INDEX_LABEL } from "@/shared/constants/user";
import { useTranslations } from "next-intl";

export const FeatureDashboardContent = () => {
	const t = useTranslations();

	return (
		<FeatureContentWrapper>
			<div className="bg-main-gradient flex flex-col items-center py-6 rounded-3xl space-y-10">
				<div className="flex flex-col gap-4 items-center">
					<p className="font-bold text-light text-xl">{t("sections.features.items.0.dashboard.title")}</p>

					<ProgressLabel text={t(HEALTH_INDEX_LABEL.text)} direction={HEALTH_INDEX_LABEL.direction} />
				</div>

				<ProgressChart
					progress={HEALTH_INDEX}
					label={() => <p className="text-6xl font-bold text-light absolute">{HEALTH_INDEX}</p>}
				/>

				<Link href={`${PLATFORM_DOMAIN}/register`}>
					<Button size="md" variant="secondary">
						{t("sections.features.items.0.dashboard.actions.reports")}
					</Button>
				</Link>
			</div>
		</FeatureContentWrapper>
	);
};
