import { Options } from "highcharts";

export const getProgressChartOptions = (progress: number): Options => ({
	chart: {
		backgroundColor: "transparent",
		height: "auto",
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
		pie: {
			innerSize: "75%",
			borderWidth: 0,
			startAngle: 0,
			endAngle: progress * 3.6,
			borderRadius: 100,
			animation: {
				duration: 1000,
			},
			dataLabels: {
				enabled: false,
			},
			states: {
				hover: {
					enabled: false,
				},
				inactive: {
					enabled: false,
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
	colors: [
		{
			linearGradient: {
				x1: 0,
				y1: 1,
				x2: 1,
				y2: 0,
			},
			stops: [
				[0, "rgba(120, 223, 255, 1)"],
				[1, "rgba(121, 222, 255, 0.5)"],
			],
		},
	],
	series: [
		{
			type: "pie",
			name: "",
			data: [1],
		},
	],
});
