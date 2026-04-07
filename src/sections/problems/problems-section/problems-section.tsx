import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { PROBLEMS_LIST } from "../problems.config";
import { ProblemItem } from "../problem-item/problem-item";
import { cn } from "@/styles/classname";

export const ProblemsSection = () => {
	return (
		<ContentWrapper className="space-y-8">
			<p className="text-5xl font-bold text-center">The problem</p>

			<div className={cn("grid grid-cols-1 gap-3", "md:grid-cols-3", "xl:grid-cols-lg xl:gap-5")}>
				{PROBLEMS_LIST.map((problem) => (
					<ProblemItem {...problem} key={problem.title} />
				))}
			</div>
		</ContentWrapper>
	);
};
