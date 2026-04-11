"use client";

import { NAV_LINKS } from "@/shared/constants/layout";
import { Button } from "@/shared/ui/button/button";
import { Link } from "@/shared/ui/link/link";
import { Logo } from "@/shared/ui/logo/logo";
import { cn } from "@/styles/classname";
import { BurgerMenu } from "@/shared/ui/burger-menu/burger-menu";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import NextLink from "next/link";
import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { LanguageSelect } from "@/shared/ui/language-select/language-select";
import { useTranslations } from "next-intl";

export const Header = () => {
	const t = useTranslations("layout.header");

	return (
		<ContentWrapper
			className={cn(
				"items-center justify-between flex pt-5",
				"xs:pt-6",
				"sm:grid sm:grid-cols-[1fr_auto_auto] sm:gap-6",
				"xl:grid-cols-[1fr_auto_1fr]",
			)}
		>
			<Logo className="w-16" />

			<div className={cn("items-center gap-6 hidden", "xl:flex")}>
				{NAV_LINKS.map((link) => (
					<Link href={link.href} key={link.href}>
						{t(`nav.${link.labelKey}`)}
					</Link>
				))}
			</div>

			<div className={cn(" justify-end hidden", "xs:flex")}>
				<div className="flex items-center gap-2">
					<LanguageSelect />

					<NextLink href={`${PLATFORM_DOMAIN}/register`}>
						<Button>{t("actions.tryFree")}</Button>
					</NextLink>
				</div>
			</div>

			<BurgerMenu />
		</ContentWrapper>
	);
};
