"use client";

import { useRef, useState } from "react";
import { Chart } from "../chart/chart";
import { getHistoryChartOptions } from "./history-chart.options";
import { HistoryChartProps } from "./history-chart.props";
import { useOnVisible } from "@/shared/hooks/use-on-visible";

export const HistoryChart = ({ iterations, valuesOnly }: HistoryChartProps) => {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const [isVisible, setIsVisible] = useState(false);

	useOnVisible(wrapperRef, () => setIsVisible(true));

	return (
		<div className="h-full w-full" ref={wrapperRef}>
			{isVisible && <Chart options={getHistoryChartOptions(iterations, valuesOnly)} />}
		</div>
	);
};
