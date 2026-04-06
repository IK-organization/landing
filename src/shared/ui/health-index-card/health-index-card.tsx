"use client";

import dynamic from "next/dynamic";
import { ProgressLabel } from "../progress-label/progress-label";
import { getHealthIndexCardChartOptions } from "./health-index-card-chart.options";
import { HealthIndexCardProps } from "./health-index-card.props";

const Chart = dynamic(() => import("../chart/chart").then((module) => module.Chart), { ssr: false });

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
