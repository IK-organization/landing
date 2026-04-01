import { ContentWrapper } from "@/shared/content-wrapper/content-wrapper";
import { PROBLEMS_LIST } from "./problems.config";
import { ProblemItem } from "./problem-item";

export const ProblemsSection = () => {
	return (
		<ContentWrapper className="space-y-7">
			<p className="font-bold text-4xl text-center">The problem</p>

			<div className="grid grid-cols-3 gap-5">
				{PROBLEMS_LIST.map((problem) => (
					<ProblemItem {...problem} key={problem.title} />
				))}
			</div>
		</ContentWrapper>
	);
};
