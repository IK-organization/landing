"use client";

import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { FaqItem } from "../faq-item/faq-item";
import { FaqBackground } from "../faq-background/faq-background";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import { FaqItem as FaqItemType } from "../faq.types";

export const FaqSection = () => {
	const t = useTranslations("sections.faq");

	const items = t.raw("items") as FaqItemType[];

	return (
		<ContentWrapper className={cn("flex flex-col gap-6 items-center justify-center relative", "sm:gap-8")} id="faq">
			<p className={cn("text-2xl font-bold", "xl:text-4xl")}>{t("title")}</p>

			<div className={cn("space-y-3 w-full", "xs:max-w-sm", "sm:max-w-xl", "lg:max-w-3xl lg:space-y-4")}>
				{items.map((item, index) => (
					<FaqItem {...item} key={index} />
				))}
			</div>

			<FaqBackground />
		</ContentWrapper>
	);
};
