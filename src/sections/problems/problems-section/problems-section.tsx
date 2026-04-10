"use client";

import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { ProblemItem } from "../problem-item/problem-item";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import { ProblemItem as ProblemItemType } from "../problems.types";

export const ProblemsSection = () => {
	const t = useTranslations("sections.problems");

	const problems = t.raw("items") as ProblemItemType[];

	return (
		<ContentWrapper className={cn("flex flex-col gap-5 items-center", "sm:gap-6", "lg:gap-8")} id="problem">
			<p className={cn("text-2xl font-bold text-center", "xs:text-4xl", "md:text-5xl")}>{t("title")}</p>

			<div
				className={cn(
					"grid grid-cols-1 gap-3",
					"xs:max-w-xs",
					"sm:max-w-sm",
					"md:grid-cols-3 md:max-w-full",
					"xl:grid-cols-lg xl:gap-5",
				)}
			>
				{problems.map((problem) => (
					<ProblemItem {...problem} key={problem.title} />
				))}
			</div>
		</ContentWrapper>
	);
};
