"use client";

import {
	DELETE_ACCOUNT_PATH,
	MEDICAL_DISCLAIMER_PATH,
	PRIVACY_POLICY_PATH,
	SUPPORT_PATH,
	TERMS_OF_USE_PATH,
} from "@/shared/constants/links";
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

			<nav className={cn("flex flex-wrap items-center justify-center gap-x-6 gap-y-3", "sm:justify-start")}>
				<Link href={SUPPORT_PATH}>{t("links.support")}</Link>

				<Link href={DELETE_ACCOUNT_PATH}>{t("links.deleteAccount")}</Link>

				<Link href={PRIVACY_POLICY_PATH}>{t("links.privacyPolicy")}</Link>

				<Link href={TERMS_OF_USE_PATH}>{t("links.termsOfUse")}</Link>

				<Link href={MEDICAL_DISCLAIMER_PATH}>{t("links.medicalDisclaimer")}</Link>
			</nav>

			<Logo />
		</ContentWrapper>
	);
};
