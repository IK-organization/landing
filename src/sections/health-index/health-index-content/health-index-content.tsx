"use client";

import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const HealthIndexContent = () => {
	const t = useTranslations("sections.healthIndex");

	const descriptions = t.raw("description") as string[];

	return (
		<div className={cn("text-center max-w-4/5 space-y-3", "sm:space-y-5 sm:max-w-xl", "xl:max-w-md")}>
			<p className={cn("text-primary font-bold text-center text-2xl", "xl:text-4xl")}>{t("title")}</p>

			<div>
				{descriptions.map((text, index) => (
					<p
						className={cn("text-sm text-dark", index === 0 ? "md:text-base" : "xs:text-base", "xl:text-xl")}
						key={index}
					>
						{text}
					</p>
				))}
			</div>
		</div>
	);
};
