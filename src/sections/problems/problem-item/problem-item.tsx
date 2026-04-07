import { cn } from "@/styles/classname";
import { ProblemItem as ProblemItemType } from "../problems.types";

export const ProblemItem = ({ title, content }: ProblemItemType) => {
	return (
		<div className="bg-main-gradient p-6 rounded-3xl space-y-3 text-center">
			<p className={cn("text-light font-bold text-xl", "lg:text-3xl")}>{title}</p>

			<p className={cn("text-light  text-sm", "lg:text-xl")}>{content}</p>
		</div>
	);
};
