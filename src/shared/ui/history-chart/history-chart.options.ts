import { IterationItem } from "@/shared/types/chart";
import { Options } from "highcharts";

export const getHistoryChartOptions = (iterations: IterationItem[], valuesOnly: boolean = false): Options => {
	const options: Options = {};

	options.chart = {
		backgroundColor: "transparent",
		className: "cursor-help",
		height: 192,
		reflow: true,
	};

	options.plotOptions = {
		series: {
			pointPlacement: "on",
			marker: {
				enabled: false,
				states: {
					hover: {
						enabled: false,
					},
				},
			},
		},
	};

	options.title = {
		text: "",
	};

	options.credits = {
		enabled: false,
	};

	options.tooltip = {
		enabled: false,
	};

	options.legend = {
		enabled: false,
	};

	options.series = [
		{
			data: iterations.map(({ value }) => value),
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
	];

	if (valuesOnly) {
		options.xAxis = {
			lineWidth: 0,
			tickWidth: 0,
			labels: {
				enabled: false,
			},
		};

		options.yAxis = {
			max: 100,
			gridLineColor: "transparent",
			title: {
				text: "",
			},
			labels: {
				enabled: false,
			},
		};
	} else {
		options.xAxis = {
			minPadding: 10,
			maxPadding: 10,
			startOnTick: false,
			endOnTick: false,
			lineWidth: 0,
			categories: iterations.map(({ period }) => period),
			labels: {
				style: {
					color: "#ffffff",
					fontWeight: "500",
				},
			},
		};

		options.yAxis = {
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
		};
	}

	return options;
};
