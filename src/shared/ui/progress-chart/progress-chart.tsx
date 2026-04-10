"use client";

import { cn } from "@/styles/classname";
import { Chart } from "../chart/chart";
import { getProgressChartOptions } from "./progress-chart.options";
import { ProgressChartProps } from "./progress-chart.props";
import { useRef, useState } from "react";
import { useOnVisible } from "@/shared/hooks/use-on-visible";

export const ProgressChart = ({ progress, className, label, ...props }: ProgressChartProps) => {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const [isVisible, setIsVisible] = useState(false);

	useOnVisible(wrapperRef, () => setIsVisible(true));

	return (
		<div {...props} className={cn("flex items-center justify-center relative size-48", className)} ref={wrapperRef}>
			{isVisible && <Chart options={getProgressChartOptions(progress)} />}

			{!!label && label()}
		</div>
	);
};
