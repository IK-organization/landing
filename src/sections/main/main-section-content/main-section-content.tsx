"use client";

import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { Button } from "@/shared/ui/button/button";
import { HeartIcon } from "@/shared/ui/icons/heart-icon";
import { WhiteGradient } from "@/shared/ui/icons/white-gradient";
import { cn } from "@/styles/classname";
import Link from "next/link";
import { useTranslations } from "next-intl";

export const MainSectionContent = () => {
	const t = useTranslations("sections.main");

	return (
		<div
			className={cn(
				"w-72 relative flex justify-center",
				"xs:w-104",
				"sm:w-124",
				"md:w-xl",
				"lg:w-2xl",
				"xl:w-176",
			)}
		>
			<HeartIcon className="w-full" pathId="main-heart" pathColor={<WhiteGradient id="main-heart" />} />

			<div
				className={cn(
					"absolute flex flex-col gap-3 items-center px-8 top-8",
					"xs:top-14 xs:gap-6",
					"sm:top-16 sm:gap-8",
					"md:top-24",
					"xl:top-28 xl:gap-10",
				)}
			>
				<div className={cn("space-y-2 text-center", "xs:space-y-3", "sm:space-y-6")}>
					<p className={cn("text-2xl/6 font-bold text-light", "xs:text-4xl", "sm:text-5xl", "lg:text-6xl")}>
						{t("title")}
					</p>

					<p className={cn("text-sm/4 text-light", "xs:text-base", "md:text-xl")}>
						{t("description")}
					</p>
				</div>

				<Link href={`${PLATFORM_DOMAIN}/register`}>
					<Button size="lg">{t("actions.getStarted")}</Button>
				</Link>
			</div>
		</div>
	);
};
