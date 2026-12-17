"use client";

import { DELETE_ACCOUNT_PATH, SUPPORT_PATH } from "@/shared/constants/links";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { Link } from "@/shared/ui/link/link";
import { Logo } from "@/shared/ui/logo/logo";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const Footer = () => {
	const t = useTranslations("layout.footer");

	return (
		<ContentWrapper
			className={cn("flex items-center flex-col-reverse gap-6 pb-5", "xs:pb-6", "sm:flex-row sm:justify-between")}
		>
			<p className="text-sm text-dark">{t("copyright", { year: new Date().getFullYear() })}</p>

			<nav className="flex items-center gap-6">
				<Link href={SUPPORT_PATH}>{t("links.support")}</Link>

				<Link href={DELETE_ACCOUNT_PATH}>{t("links.deleteAccount")}</Link>
			</nav>

			<Logo />
		</ContentWrapper>
	);
};
