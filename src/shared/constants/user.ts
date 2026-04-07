import { formatMonth, subMonths } from "@/shared/utils/date.utils";
import { IterationItem } from "../types/chart";
import { Label } from "../types/label";
import { AppleIcon, BedDoubleIcon, GlassWaterIcon } from "lucide-react";

export const USER = {
	firstName: "John",
	lastName: "Doe",
	icon: "😊",
};

export const HEALTH_INDEX = 96 as const;

export const HEALTH_INDEX_LABEL: Label = {
	text: "+3% in 1 week",
	direction: "up",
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
		title: "Food",
		text: "1680kcal",
		icon: AppleIcon,
	},
	{
		title: "Water",
		text: "1.76L",
		icon: GlassWaterIcon,
	},
	{
		title: "Sleep",
		text: "8h 30m",
		icon: BedDoubleIcon,
	},
];
