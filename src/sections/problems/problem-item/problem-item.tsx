import { cn } from "@/styles/classname";
import { ProblemItem as ProblemItemType } from "../problems.types";

export const ProblemItem = ({ title, content }: ProblemItemType) => {
	return (
		<div
			className={cn(
				"bg-main-gradient py-3 px-4 rounded-3xl space-y-1 text-center",
				"sm:p-6 sm:space-y-3",
				"md:py-3 md:px-4 md:space-y-1",
				"lg:p-5 lg:space-y-3",
				"xl:p-6",
			)}
		>
			<p
				className={cn(
					"text-light font-bold text-lg",
					"sm:text-2xl",
					"md:text-lg",
					"lg:text-2xl",
					"xl:text-3xl",
				)}
			>
				{title}
			</p>

			<p className={cn("text-light text-sm", "sm:text-base", "md:text-sm", "lg:text-base", "xl:text-lg")}>
				{content}
			</p>
		</div>
	);
};
