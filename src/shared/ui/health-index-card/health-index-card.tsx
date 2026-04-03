"use client";

import { Chart } from "../chart/chart";
import { ProgressLabel } from "../progress-label/progress-label";
import { getHealthIndexCardChartOptions } from "./health-index-card-chart.options";
import { HealthIndexCardProps } from "./health-index-card.props";

export const HealthIndexCard = ({ label, healthIndex }: HealthIndexCardProps) => {
	return (
		<div className="bg-main-gradient rounded-3xl p-6 flex flex-col gap-2.5 items-center">
			<ProgressLabel {...label} />

			<div className="flex items-center justify-center relative size-48">
				<Chart options={getHealthIndexCardChartOptions(healthIndex)} />

				<p className="text-6xl font-bold text-light absolute">{healthIndex}</p>
			</div>
		</div>
	);
};
