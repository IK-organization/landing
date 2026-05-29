import { formatMonth, subMonths } from "@/shared/utils/date.utils";
import { IterationItem } from "../types/chart";
import { AppleIcon, BedDoubleIcon, GlassWaterIcon } from "lucide-react";

export const HEALTH_INDEX = 96 as const;

export const HEALTH_INDEX_LABEL = {
	text: "user.healthIndexLabel",
	direction: "up" as const,
};

export const HEALTH_INDEX_ITERATIONS: IterationItem[] = [
	{
		period: formatMonth(subMonths(new Date(), 2)),
		value: 92,
	},
	{
		period: formatMonth(subMonths(new Date(), 1)),
		value: 91,
	},
	{
		period: formatMonth(new Date()),
		value: 96,
	},
];

export const USER_GOAL = {
	title: "user.goalTitle",
	progress: 93,
};

export const USER_REPORT = {
	title: "user.reportTitle",
	progress: 98,
	iterations: [
		{
			period: formatMonth(subMonths(new Date(), 5)),
			value: 98,
		},
		{
			period: formatMonth(subMonths(new Date(), 4)),
			value: 97,
		},
		{
			period: formatMonth(subMonths(new Date(), 3)),
			value: 95,
		},
		{
			period: formatMonth(subMonths(new Date(), 2)),
			value: 92,
		},
		{
			period: formatMonth(subMonths(new Date(), 1)),
			value: 94,
		},
		{
			period: formatMonth(new Date()),
			value: 90,
		},
	],
};

export const USER_REPORT_LABEL = {
	text: "user.reportLabel",
	direction: "up" as const,
};
