import { HealthIndexHistoryValue } from "./health-index-chart.props";
import { Options } from "highcharts";

export const getHealthIndexChartOptions = (values: HealthIndexHistoryValue[]): Options => {
	const reversedValues = values.toReversed();

	return {
		chart: {
			backgroundColor: "transparent",
			className: "cursor-help",
			height: 192,
			reflow: true,
		},
		plotOptions: {
			series: {
				marker: {
					enabled: false,
					states: {
						hover: {
							enabled: false,
						},
					},
				},
			},
		},
		title: {
			text: "",
		},
		credits: {
			enabled: false,
		},
		tooltip: {
			enabled: false,
		},
		legend: {
			enabled: false,
		},
		xAxis: {
			lineWidth: 0,
			categories: reversedValues.map(({ period }) => period),
			labels: {
				style: {
					color: "#ffffff",
					fontWeight: "500",
				},
			},
		},
		yAxis: {
			gridLineDashStyle: "Dash",
			gridLineColor: "#8D57FF",
			tickAmount: 3,
			max: 100,
			title: {
				text: "",
			},
			labels: {
				style: {
					color: "#ffffff",
					fontWeight: "500",
				},
			},
		},
		series: [
			{
				data: reversedValues.map(({ value }) => value),
				lineWidth: 3,
				type: "areaspline",
				color: "#78dfff",
				fillColor: {
					linearGradient: {
						x1: 0,
						y1: 0,
						x2: 0,
						y2: 1,
					},
					stops: [
						[0, "rgba(120, 223, 255, 0.4)"],
						[1, "rgba(120, 223, 255, 0.01)"],
					],
				},
			},
		],
	};
};
