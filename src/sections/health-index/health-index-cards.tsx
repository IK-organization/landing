import { HealthIndexChart } from "@/shared/health-index-chart/health-index-chart";
import { GOAL, HEALTH_INDEX, HEALTH_INDEX_LABEL, HEALTH_INDEX_VALUES, SYSTEM_REPORT } from "./health-index.config";
import { HealthIndexCard } from "@/shared/health-index-card/health-index-card";
import { GoalCard } from "@/shared/goal-card/goal-card";
import { SystemReportCard } from "@/shared/system-report-card/system-report-card";

export const HealthIndexCards = () => {
	return (
		<div className="grid grid-cols-1 gap-3">
			<HealthIndexChart healthIndex={HEALTH_INDEX} healthIndexValues={HEALTH_INDEX_VALUES} />
			<HealthIndexCard healthIndex={HEALTH_INDEX} label={HEALTH_INDEX_LABEL} />
			<GoalCard {...GOAL} />
			<SystemReportCard {...SYSTEM_REPORT} />
		</div>
	);
};
