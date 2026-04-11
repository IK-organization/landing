"use client";

import { cn } from "@/styles/classname";
import { FeatureItemProps } from "./feature-item.props";
import { ProcessorIcon } from "@/shared/ui/icons/processor-icon";
import { LightPrimary } from "@/shared/ui/icons/light-primary";

export const FeatureItem = ({ title, text, content: Content, reverse }: FeatureItemProps) => {
	return (
		<div
			className={cn("flex flex-col items-center gap-8", "lg:flex-row lg:gap-16", {
				["lg:flex-row-reverse"]: reverse,
			})}
		>
			<div className={cn("space-y-3 max-w-4/5", "sm:space-y-5 sm:max-w-xl", "lg:flex-1")}>
				<p className={cn("text-primary font-bold text-center text-2xl", "lg:text-left", "xl:text-4xl")}>
					{title}
				</p>

				<div className={cn("text-center", "lg:text-left")}>
					{text.map((item) => (
						<p className={cn("text-sm text-dark", "md:text-base", "xl:text-xl")} key={item}>
							{item}
						</p>
					))}
				</div>
			</div>

			<div className={cn("relative w-full flex justify-center", "lg:flex-1")}>
				<div
					className={cn(
						"w-36 p-2 bg-secondary-gradient rounded-xl",
						"xs:w-52",
						"lg:w-56",
						"xl:w-96 xl:p-4 xl:rounded-3xl",
					)}
				>
					<div className={cn("w-full rounded-lg overflow-hidden", "xl:rounded-2xl")}>
						<Content />
					</div>
				</div>

				<ProcessorIcon
					className={cn("-z-1 top-2 w-54 absolute", "xs:w-84", "sm:w-md", "xl:w-164")}
					pathId="feature-processor"
					pathColor={<LightPrimary id="feature-processor" />}
				/>
			</div>
		</div>
	);
};
