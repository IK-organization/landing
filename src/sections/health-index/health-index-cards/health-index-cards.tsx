"use client";

import { cn } from "@/styles/classname";
import { HealthIndexChartCard } from "../health-index-chart-card/health-index-chart-card";
import { HealthIndexProgressCard } from "../health-index-progress-card/health-index-progress-card";
import { HealthIndexGoalCard } from "../health-index-goal-card/health-index-goal-card";
import { HealthIndexReportCard } from "../health-index-report-card/health-index-report-card";

export const HealthIndexCards = () => {
	return (
		<div
			className={cn(
				"grid grid-cols-1 gap-3 w-full",
				"xs:max-w-xs",
				"sm:grid-cols-2 sm:grid-rows-2 sm:max-w-full",
				"lg:max-w-2xl",
			)}
		>
			<HealthIndexChartCard />
			<HealthIndexProgressCard />
			<HealthIndexGoalCard />
			<HealthIndexReportCard />
		</div>
	);
};
