import { formatMonth, subMonths } from "@/shared/utils/date.utils";
import { IterationItem } from "../types/chart";
import { AppleIcon, BedDoubleIcon, GlassWaterIcon } from "lucide-react";

export const USER = {
	firstName: "user.firstName",
	lastName: "user.lastName",
	icon: "😊",
};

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

export const REPORT_DATES = {
	to: new Date(),
	from: subMonths(new Date(), HEALTH_INDEX_ITERATIONS.length - 1),
};

export const INFO_CARDS = [
	{
		title: "user.infoCards.0.title",
		text: "user.infoCards.0.text",
		icon: AppleIcon,
	},
	{
		title: "user.infoCards.1.title",
		text: "user.infoCards.1.text",
		icon: GlassWaterIcon,
	},
	{
		title: "user.infoCards.2.title",
		text: "user.infoCards.2.text",
		icon: BedDoubleIcon,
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
