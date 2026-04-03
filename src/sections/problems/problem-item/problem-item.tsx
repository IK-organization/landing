import { cn } from "@/styles/classname";
import { ProblemItem as ProblemItemType } from "../problems.types";

export const ProblemItem = ({ title, subtitle, content }: ProblemItemType) => {
	return (
		<div
			className={cn(
				"bg-main-gradient px-4 py-4 text-left rounded-3xl",
				"sm:px-5 sm:py-4",
				"md:text-center md:py-6",
				"xl:p-8 xl:text-center",
			)}
		>
			<p className={cn("text-light font-bold text-xl mb-3", "sm:mb-4", "md:mb-6", "lg:text-3xl")}>{title}</p>

			<p className={cn("text-light font-semibold text-base mb-2", "sm:mb-3", "lg:text-xl")}>{subtitle}</p>

			<p className={cn("text-light  text-sm", "lg:text-xl")}>{content}</p>
		</div>
	);
};
