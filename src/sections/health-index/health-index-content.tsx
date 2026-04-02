import { cn } from "@/styles/classname";

export const HealthIndexContent = () => {
	return (
		<div className={cn("text-center max-w-2xs w-full", "xs:max-w-full", "xl:max-w-md xl:text-left")}>
			<p
				className={cn(
					"font-bold text-2xl text-primary mb-3",
					"xs:text-3xl",
					"md:text-4xl",
					"lg:text-5xl",
					"xl:text-6xl",
				)}
			>
				Health index
			</p>

			<p className={cn("font-bold mb-4", "xs:text-2xl", "xl:text-4xl")}>Structure before insight</p>

			<div className="space-y-3">
				<p className={cn("text-sm", "xs:text-base", "xl:text-2xl")}>
					We connect health signals into one clear view — making it easier to understand change and track
					progress over time. Everything else is built on this structure.
				</p>

				<p className={cn("text-sm", "xs:text-base", "xl:text-2xl")}>
					Your health works as a system. The Health Index brings signals together to show what’s changing and
					what matters.
				</p>

				<p className={cn("text-sm", "xs:text-base", "xl:text-2xl")}>
					One system connects health signals into a single, coherent view. Clarity comes from structure.
				</p>
			</div>
		</div>
	);
};
