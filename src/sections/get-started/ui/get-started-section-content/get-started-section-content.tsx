"use client";

import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { Button } from "@/shared/ui/button/button";
import { cn } from "@/styles/classname";
import Link from "next/link";
import { useTranslations } from "next-intl";

export const GetStartedSectionContent = () => {
	const t = useTranslations("sections.getStarted");

	return (
		<div className={cn("flex flex-col gap-6 items-center max-w-4/5", "lg:gap-9")}>
			<div className={cn("text-center space-y-2", "sm:space-y-3")}>
				<p className={cn("font-bold text-2xl text-light", "xs:text-4xl", "sm:text-5xl", "lg:text-6xl")}>
					{t("title")}
				</p>

				<p className={cn("text-sm text-light", "xs:text-base", "sm:text-lg", "lg:text-xl")}>
					{t("description")}
				</p>
			</div>

			<Link href={`${PLATFORM_DOMAIN}/register`}>
				<Button className="sm:h-12 sm:px-16 sm:text-xl" size="lg">
					{t("actions.getStarted")}
				</Button>
			</Link>
		</div>
	);
};
