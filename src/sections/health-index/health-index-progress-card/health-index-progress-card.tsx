"use client";

import { ProgressLabel } from "@/shared/ui/progress-label/progress-label";
import { ProgressChart } from "@/shared/ui/progress-chart/progress-chart";
import { HEALTH_INDEX, HEALTH_INDEX_LABEL } from "@/shared/constants/user";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const HealthIndexProgressCard = () => {
	const t = useTranslations();

	return (
		<div
			className={cn(
				"w-full h-full flex flex-col items-center justify-between gap-2 bg-main-gradient rounded-3xl py-4",
				"sm:py-6 sm:gap-3",
			)}
		>
			<ProgressLabel text={t(HEALTH_INDEX_LABEL.text)} direction={HEALTH_INDEX_LABEL.direction} />

			<ProgressChart
				className={cn("size-36", "sm:size-48")}
				progress={HEALTH_INDEX}
				label={() => (
					<p className={cn("text-5xl font-bold text-light absolute", "sm:text-6xl")}>{HEALTH_INDEX}</p>
				)}
			/>
		</div>
	);
};
