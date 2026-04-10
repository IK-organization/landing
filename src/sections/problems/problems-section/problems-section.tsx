import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { PROBLEMS_LIST } from "../problems.config";
import { ProblemItem } from "../problem-item/problem-item";
import { cn } from "@/styles/classname";

export const ProblemsSection = () => {
	return (
		<ContentWrapper className={cn("flex flex-col gap-5 items-center", "sm:gap-6", "lg:gap-8")} id="problem">
			<p className={cn("text-2xl font-bold text-center", "xs:text-4xl", "md:text-5xl")}>The problem</p>

			<div
				className={cn(
					"grid grid-cols-1 gap-3",
					"xs:max-w-xs",
					"sm:max-w-sm",
					"md:grid-cols-3 md:max-w-full",
					"xl:grid-cols-lg xl:gap-5",
				)}
			>
				{PROBLEMS_LIST.map((problem) => (
					<ProblemItem {...problem} key={problem.title} />
				))}
			</div>
		</ContentWrapper>
	);
};
