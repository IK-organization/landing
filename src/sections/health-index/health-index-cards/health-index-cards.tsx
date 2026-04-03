import { HealthIndexChart } from "@/shared/ui/health-index-chart/health-index-chart";
import { GOAL, HEALTH_INDEX, HEALTH_INDEX_LABEL, HEALTH_INDEX_VALUES, SYSTEM_REPORT } from "../health-index.config";
import { HealthIndexCard } from "@/shared/ui/health-index-card/health-index-card";
import { GoalCard } from "@/shared/ui/goal-card/goal-card";
import { SystemReportCard } from "@/shared/ui/system-report-card/system-report-card";
import { cn } from "@/styles/classname";

export const HealthIndexCards = () => {
	return (
		<div className={cn("grid grid-cols-1 gap-3 w-full", "sm:grid-cols-2", "lg:max-w-2xl")}>
			<HealthIndexChart healthIndex={HEALTH_INDEX} healthIndexValues={HEALTH_INDEX_VALUES} />
			<HealthIndexCard healthIndex={HEALTH_INDEX} label={HEALTH_INDEX_LABEL} />
			<GoalCard {...GOAL} />
			<SystemReportCard {...SYSTEM_REPORT} />
		</div>
	);
};
