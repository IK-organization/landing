import { cn } from "@/styles/classname";

export const HealthIndexContent = () => {
	return (
		<div className={cn("text-center max-w-2xs w-full space-y-4", "xs:max-w-full", "xl:max-w-md xl:text-left")}>
			<p className={cn("text-primary font-bold text-center", "xs:text-2xl", "lg:text-left", "xl:text-4xl")}>
				Health index
			</p>

			<div>
				<p className={cn("text-sm text-dark", "xs:text-base", "xl:text-xl")}>
					We connect health signals into one clear view — making it easier to understand change and track
					progress over time. Everything else is built on this structure.
				</p>

				<p className={cn("text-sm text-dark", "xs:text-base", "xl:text-xl")}>
					Your health works as a system. The Health Index brings signals together to show what’s changing and
					what matters.
				</p>

				<p className={cn("text-sm text-dark", "xs:text-base", "xl:text-xl")}>
					One system connects health signals into a single, coherent view. Clarity comes from structure.
				</p>
			</div>
		</div>
	);
};
