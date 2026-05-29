"use client";

import { cn } from "@/styles/classname";
import { FeatureItemProps } from "./feature-item.props";
import { ProcessorIcon } from "@/shared/ui/icons/processor-icon";
import { LightPrimary } from "@/shared/ui/icons/light-primary";
import Image from "next/image";
import { useLocale } from "next-intl";

export const FeatureItem = ({ title, text, id, reverse }: FeatureItemProps) => {
	const locale = useLocale();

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
				<Image
					src={`/features/${id}/${id}-${locale}.png`}
					alt={title}
					width={0}
					height={0}
					sizes="(min-width: 1280px) 448px, (min-width: 1024px) 256px, (min-width: 480px) 240px, 160px"
					className={cn("w-40 h-auto", "xs:w-60", "lg:w-64", "xl:w-md")}
				/>

				<ProcessorIcon
					className={cn("-z-1 top-2 w-54 absolute", "xs:w-84", "sm:w-md", "xl:w-164")}
					pathId="feature-processor"
					pathColor={<LightPrimary id="feature-processor" />}
				/>
			</div>
		</div>
	);
};
