"use client";

import { USER_REPORT, USER_REPORT_LABEL } from "@/shared/constants/user";
import { HistoryChart } from "@/shared/ui/history-chart/history-chart";
import { ProgressLabel } from "@/shared/ui/progress-label/progress-label";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const HealthIndexReportCard = () => {
	const t = useTranslations();

	return (
		<div
			className={cn(
				"w-full h-full rounded-3xl bg-main-gradient p-3 flex flex-col justify-between gap-5 items-start relative overflow-hidden",
				"sm:p-4",
			)}
		>
			<p className={cn("text-light text-xl", "sm:text-3xl")}>{t(USER_REPORT.title)}</p>

			<p className={cn("text-light text-4xl font-bold", "sm:text-7xl")}>{USER_REPORT.progress}</p>

			<ProgressLabel text={t(USER_REPORT_LABEL.text)} direction={USER_REPORT_LABEL.direction} />

			<div className={cn("absolute -bottom-4 -right-4 max-w-1/2 h-32", "sm:h-48")}>
				<HistoryChart iterations={USER_REPORT.iterations} valuesOnly />
			</div>
		</div>
	);
};
