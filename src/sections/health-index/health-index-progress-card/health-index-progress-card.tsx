import { ProgressLabel } from "@/shared/ui/progress-label/progress-label";
import { HEALTH_INDEX, HEALTH_INDEX_LABEL } from "../health-index.config";
import { ProgressChart } from "@/shared/ui/progress-chart/progress-chart";

export const HealthIndexProgressCard = () => {
	return (
		<div className="w-full h-full flex flex-col items-center justify-between gap-3 bg-main-gradient rounded-3xl py-6">
			<ProgressLabel {...HEALTH_INDEX_LABEL} />

			<ProgressChart progress={HEALTH_INDEX} />
		</div>
	);
};
