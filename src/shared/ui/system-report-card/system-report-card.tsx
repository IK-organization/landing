"use client";

import dynamic from "next/dynamic";
import { ProgressLabel } from "../progress-label/progress-label";
import { getSystemReportCardChartOptions } from "./system-report-card-chart.options";
import { SystemReportCardProps } from "./system-report-card.props";

const Chart = dynamic(() => import("../chart/chart").then((module) => module.Chart), { ssr: false });

export const SystemReportCard = ({ title, progress, label, progressValues }: SystemReportCardProps) => {
	return (
		<div className="bg-main-gradient rounded-3xl relative overflow-hidden">
			<div className="flex flex-col gap-8 items-start p-4">
				<p className="text-3xl text-light truncate">{title}</p>

				<p className="text-light text-5xl font-bold">{progress}</p>

				<ProgressLabel {...label} />
			</div>

			<div className="absolute -bottom-1 -right-1 max-w-1/2 max-h-40">
				<Chart options={getSystemReportCardChartOptions(progressValues)} />
			</div>
		</div>
	);
};
