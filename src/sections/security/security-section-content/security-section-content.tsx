"use client";

import { HeartIcon } from "@/shared/ui/icons/heart-icon";
import { PrimaryGradient } from "@/shared/ui/icons/primary-gradient";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const SecuritySectionContent = () => {
	const t = useTranslations("sections.security");

	return (
		<div className={cn("w-72 relative flex justify-center", "xs:w-104", "sm:w-124", "md:w-xl")}>
			<HeartIcon
				className="w-full h-auto"
				pathId="security-heart"
				pathColor={<PrimaryGradient id="security-heart" />}
				animationDuration={2}
			/>

			<div className={cn("max-w-4/5 h-full flex flex-col absolute top-1/7 text-center", "xs:top-1/5")}>
				<div className={cn("text-center space-y-1", "xs:space-y-3", "sm:space-x-4", "md:space-x-6")}>
					<p
						className={cn(
							"text-xl/6 font-bold text-dark",
							"xs:text-2xl",
							"sm:text-3xl",
							"md:text-4xl md:px-0",
						)}
					>
						{t("title")}
					</p>

					<p
						className={cn(
							"text-xs font-semibold text-dark px-5",
							"xs:text-base",
							"sm:text-lg",
							"md:text-xl md:px-0",
						)}
					>
						{t("description")}
					</p>
				</div>
			</div>
		</div>
	);
};
