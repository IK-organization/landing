import { HEALTH_INDEX, HEALTH_INDEX_ITERATIONS } from "@/shared/constants/user";
import { HistoryChart } from "@/shared/ui/history-chart/history-chart";

export const HealthIndexChartCard = () => {
	return (
		<div className="w-full h-full p-4 flex flex-col justify-between bg-main-gradient gap-8 rounded-3xl">
			<div className="flex items-center justify-between">
				<p className="text-light font-bold">Your health index</p>

				<p className="text-light font-bold text-xl">{HEALTH_INDEX}</p>
			</div>

			<HistoryChart iterations={HEALTH_INDEX_ITERATIONS} />
		</div>
	);
};
