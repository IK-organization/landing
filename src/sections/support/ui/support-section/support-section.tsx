"use client";

import { SUPPORT_EMAIL } from "@/shared/constants/env";
import {
	APPLE_REFUND_URL,
	DELETE_ACCOUNT_PATH,
	MEDICAL_DISCLAIMER_PATH,
	PRIVACY_POLICY_PATH,
	TERMS_OF_USE_PATH,
} from "@/shared/constants/links";
import { ContentBlock } from "@/shared/ui/content-block/content-block";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import NextLink from "next/link";
import { FAQ_KEYS } from "../../config";
import { SupportForm } from "../support-form/support-form";

const LEGAL_LINKS = [
	{ key: "privacyPolicy", href: PRIVACY_POLICY_PATH },
	{ key: "termsOfUse", href: TERMS_OF_USE_PATH },
	{ key: "medicalDisclaimer", href: MEDICAL_DISCLAIMER_PATH },
] as const;

export const SupportSection = () => {
	const t = useTranslations("sections.support");

	const supportLink = (chunks: React.ReactNode) => (
		<a className="font-semibold text-primary underline break-all" href={`mailto:${SUPPORT_EMAIL}`}>
			{chunks}
		</a>
	);

	const faqLinks: Record<(typeof FAQ_KEYS)[number], (chunks: React.ReactNode) => React.ReactNode> = {
		cancelSubscription: (chunks) => chunks,
		restorePurchases: (chunks) => chunks,
		refund: (chunks) => (
			<a
				className="font-semibold text-primary underline"
				href={APPLE_REFUND_URL}
				target="_blank"
				rel="noopener noreferrer"
			>
				{chunks}
			</a>
		),
		deleteAccount: (chunks) => (
			<NextLink className="font-semibold text-primary underline" href={DELETE_ACCOUNT_PATH}>
				{chunks}
			</NextLink>
		),
		medicalAdvice: (chunks) => chunks,
	};

	return (
		<ContentWrapper className="flex justify-center">
			<div className={cn("w-full max-w-3xl space-y-6 py-4", "sm:space-y-8", "lg:py-10")}>
				<header className="space-y-3 text-center">
					<h1 className={cn("text-2xl font-bold text-dark", "xs:text-3xl", "lg:text-5xl")}>{t("title")}</h1>

					<p className={cn("text-sm font-semibold text-primary", "lg:text-base")}>{t("appInfo")}</p>

					<p className={cn("text-sm text-dark", "lg:text-lg")}>{t("intro")}</p>
				</header>

				<ContentBlock title={t("contact.title")}>
					<p>{t("contact.description")}</p>

					<SupportForm />

					{SUPPORT_EMAIL && (
						<p>{t.rich("contact.directEmail", { email: SUPPORT_EMAIL, link: supportLink })}</p>
					)}
				</ContentBlock>

				<ContentBlock title={t("faq.title")}>
					<div className="space-y-4">
						{FAQ_KEYS.map((key) => (
							<div className="space-y-1" key={key}>
								<h3 className="font-bold">{t(`faq.${key}.question`)}</h3>

								<p>{t.rich(`faq.${key}.answer`, { link: faqLinks[key] })}</p>
							</div>
						))}
					</div>
				</ContentBlock>

				<ContentBlock title={t("links.title")}>
					<ul className="space-y-1">
						{LEGAL_LINKS.map(({ key, href }) => (
							<li key={key}>
								<NextLink className="font-semibold text-primary underline" href={href}>
									{t(`links.${key}`)}
								</NextLink>
							</li>
						))}
					</ul>
				</ContentBlock>
			</div>
		</ContentWrapper>
	);
};
