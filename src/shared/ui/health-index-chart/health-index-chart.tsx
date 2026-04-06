"use client";

import dynamic from "next/dynamic";
import { getHealthIndexChartOptions } from "./health-index-chart.options";
import { HealthIndexChartProps } from "./health-index-chart.props";

const Chart = dynamic(() => import("../chart/chart").then((module) => module.Chart), { ssr: false });

export const HealthIndexChart = ({ healthIndex, healthIndexValues }: HealthIndexChartProps) => {
	return (
		<div className="bg-main-gradient rounded-3xl p-3 space-y-6">
			<div className="flex items-center justify-between">
				<p className="text-light font-bold">Your health index</p>

				<p className="text-light font-bold">{healthIndex}</p>
			</div>

			<div className="max-h-48">
				<Chart options={getHealthIndexChartOptions(healthIndexValues)} />
			</div>
		</div>
	);
};
