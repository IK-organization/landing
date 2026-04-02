import { Options } from "highcharts";

export const getSystemReportCardChartOptions = (values: number[]): Options => ({
	chart: {
		backgroundColor: "transparent",
		className: "cursor-help",
		height: 160,
		margin: 0,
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
	tooltip: {
		enabled: false,
	},
	credits: {
		enabled: false,
	},
	yAxis: {
		labels: {
			enabled: false,
		},
		lineWidth: 0,
		tickLength: 0,
		gridLineWidth: 0,
	},
	xAxis: {
		labels: {
			enabled: false,
		},
		lineWidth: 0,
		tickLength: 0,
	},
	legend: {
		enabled: false,
	},
	series: [
		{
			data: values.toReversed(),
			lineWidth: 2,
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
});
