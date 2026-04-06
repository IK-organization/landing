"use client";

import { PencilIcon, Trash2Icon } from "lucide-react";
import { GoalCardProps } from "./goal-card.props";
import { getGoalCardChartOptions } from "./goal-card-chart.options";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("../chart/chart").then((module) => module.Chart), { ssr: false });

export const GoalCard = ({ title, progress, tags, progressValues }: GoalCardProps) => {
	return (
		<div className="overflow-hidden bg-main-gradient rounded-3xl relative">
			<div className="space-y-8 p-4">
				<div className="flex items-center justify-between gap-2">
					<p className="text-3xl text-light truncate">{title}</p>

					<div className="flex items-center gap-1.5 cursor-pointer">
						<Trash2Icon className="text-light" />
						<PencilIcon className="text-light" />
					</div>
				</div>

				<p className="text-light text-5xl font-bold">{progress}%</p>

				<div className="flex items-center gap-1">
					{tags.map((tag) => (
						<div className="px-5 py-0.5 bg-success rounded-full" key={tag}>
							<p className="text-light">{tag}</p>
						</div>
					))}
				</div>
			</div>

			<div className="absolute -bottom-1 -right-1 max-w-2/3 max-h-48">
				<Chart options={getGoalCardChartOptions(progressValues)} />
			</div>
		</div>
	);
};
