"use client";

import { CalendarIcon } from "lucide-react";
import { FeatureContentWrapper } from "../feature-content-wrapper/feature-content-wrapper";
import { HistoryChart } from "@/shared/ui/history-chart/history-chart";
import { HEALTH_INDEX, HEALTH_INDEX_ITERATIONS, REPORT_DATES } from "@/shared/constants/user";
import { formatDate } from "@/shared/utils/date.utils";
import { useTranslations } from "next-intl";

export const FeatureReportContent = () => {
	const t = useTranslations("sections.features.items.1.report");

	return (
		<FeatureContentWrapper>
			<div className="space-y-4">
				<div className="flex flex-col gap-2 items-start">
					<p className="text-2xl font-bold">{t("title")}</p>

					<div className="bg-secondary-gradient rounded-full flex items-center gap-2 px-3 py-1">
						<CalendarIcon className="size-6" />

						<p>{`${formatDate(REPORT_DATES.from)} - ${formatDate(REPORT_DATES.to)}`}</p>
					</div>
				</div>

				<div className="p-4 bg-primary rounded-3xl space-y-6">
					<div className="flex items-center justify-between">
						<p className="text-light font-bold">{t("chartTitle")}</p>

						<p className="text-light font-bold text-xl">{HEALTH_INDEX}</p>
					</div>

					<HistoryChart iterations={HEALTH_INDEX_ITERATIONS} />
				</div>
			</div>
		</FeatureContentWrapper>
	);
};
