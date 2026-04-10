"use client";

import { HEALTH_INDEX, HEALTH_INDEX_ITERATIONS } from "@/shared/constants/user";
import { HistoryChart } from "@/shared/ui/history-chart/history-chart";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const HealthIndexChartCard = () => {
	const t = useTranslations("sections.healthIndex.cards");

	return (
		<div
			className={cn(
				"w-full h-full p-3 flex flex-col justify-between bg-main-gradient gap-8 rounded-3xl",
				"sm:p-4",
			)}
		>
			<div className="flex items-center justify-between">
				<p className="text-light font-bold">{t("chartTitle")}</p>

				<p className="text-light font-bold text-xl">{HEALTH_INDEX}</p>
			</div>

			<HistoryChart iterations={HEALTH_INDEX_ITERATIONS} />
		</div>
	);
};
