import { formatMonth, subMonths } from "../../shared/utils/date.utils";

export const HEALTH_INDEX = 96;

export const HEALTH_INDEX_LABEL = {
	text: "+3% in 1 week",
	direction: "up",
} as const;

export const HEALTH_INDEX_VALUES = [
	{
		period: formatMonth(new Date()),
		value: 96,
	},
	{
		period: formatMonth(subMonths(new Date(), 1)),
		value: 91,
	},
	{
		period: formatMonth(subMonths(new Date(), 2)),
		value: 92,
	},
	{
		period: formatMonth(subMonths(new Date(), 3)),
		value: 86,
	},
	{
		period: formatMonth(subMonths(new Date(), 4)),
		value: 82,
	},
	{
		period: formatMonth(subMonths(new Date(), 5)),
		value: 84,
	},
];

export const GOAL = {
	title: "Improve heart health",
	progress: 98,
	tags: [new Date().getFullYear().toString()],
	progressValues: [98, 85, 65, 38, 32, 10, 4, 0],
};

export const SYSTEM_REPORT = {
	title: "Nervous system",
	progress: 94,
	label: {
		text: "+4% in 1 week",
		direction: "up",
	} as const,
	progressValues: [94, 82, 60, 42, 30, 14, 6, 0],
};
