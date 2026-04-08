import { USER_REPORT, USER_REPORT_LABEL } from "@/shared/constants/user";
import { HistoryChart } from "@/shared/ui/history-chart/history-chart";
import { ProgressLabel } from "@/shared/ui/progress-label/progress-label";

export const HealthIndexReportCard = () => {
	return (
		<div className="w-full h-full rounded-3xl bg-main-gradient p-4 flex flex-col justify-between gap-5 items-start relative overflow-hidden">
			<p className="text-light text-3xl">{USER_REPORT.title}</p>

			<p className="text-light text-7xl font-bold">{USER_REPORT.progress}</p>

			<ProgressLabel {...USER_REPORT_LABEL} />

			<div className="absolute -bottom-4 -right-4 max-w-1/2 h-48">
				<HistoryChart iterations={USER_REPORT.iterations} valuesOnly />
			</div>
		</div>
	);
};
