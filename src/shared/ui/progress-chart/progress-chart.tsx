import { Chart } from "../chart/chart";
import { getProgressChartOptions } from "./progress-chart.options";
import { ProgressChartProps } from "./progress-chart.props";

export const ProgressChart = ({ progress }: ProgressChartProps) => {
	return (
		<div className="flex items-center justify-center relative size-48">
			<Chart options={getProgressChartOptions(progress)} />

			<p className="text-6xl font-bold text-light absolute">{progress}</p>
		</div>
	);
};
