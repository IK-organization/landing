import { cn } from "@/styles/classname";
import { Chart } from "../chart/chart";
import { getProgressChartOptions } from "./progress-chart.options";
import { ProgressChartProps } from "./progress-chart.props";

export const ProgressChart = ({ progress, className, label, ...props }: ProgressChartProps) => {
	return (
		<div {...props} className={cn("flex items-center justify-center relative size-48", className)}>
			<Chart options={getProgressChartOptions(progress)} />

			{!!label && label()}
		</div>
	);
};
