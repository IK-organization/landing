"use client";

import { SUPPORT_EMAIL } from "@/shared/constants/env";
import { PRIVACY_POLICY_URL } from "@/shared/constants/links";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import { AccountDeletionBlock } from "../account-deletion-block/account-deletion-block";
import { AccountDeletionForm } from "../account-deletion-form/account-deletion-form";

export const AccountDeletionSection = () => {
	const t = useTranslations("sections.accountDeletion");

	const inAppSteps = t.raw("inApp.steps") as string[];
	const deletedItems = t.raw("deleted.items") as string[];
	const keptItems = t.raw("kept.items") as string[];

	const supportLink = (chunks: React.ReactNode) => (
		<a className="font-semibold text-primary underline break-all" href={`mailto:${SUPPORT_EMAIL}`}>
			{chunks}
		</a>
	);

	return (
		<ContentWrapper className="flex justify-center">
			<div className={cn("w-full max-w-3xl space-y-6 py-4", "sm:space-y-8", "lg:py-10")}>
				<header className="space-y-3 text-center">
					<h1 className={cn("text-2xl font-bold text-dark", "xs:text-3xl", "lg:text-5xl")}>{t("title")}</h1>

					<p className={cn("text-sm font-semibold text-primary", "lg:text-base")}>{t("appInfo")}</p>

					<p className={cn("text-sm text-dark", "lg:text-lg")}>{t("intro")}</p>
				</header>

				<AccountDeletionBlock title={t("inApp.title")}>
					<ol className="list-decimal space-y-1 ps-5">
						{inAppSteps.map((step, index) => (
							<li key={index}>{step}</li>
						))}
					</ol>

					{SUPPORT_EMAIL && <p>{t.rich("inApp.note", { email: SUPPORT_EMAIL, link: supportLink })}</p>}
				</AccountDeletionBlock>

				<AccountDeletionBlock title={t("web.title")}>
					<p>{t("web.description")}</p>

					<AccountDeletionForm />
				</AccountDeletionBlock>

				<AccountDeletionBlock title={t("deleted.title")}>
					<p>{t("deleted.description")}</p>

					<ul className="list-disc space-y-1 ps-5">
						{deletedItems.map((item, index) => (
							<li key={index}>{item}</li>
						))}
					</ul>
				</AccountDeletionBlock>

				<AccountDeletionBlock title={t("timing.title")}>
					<p>{t("timing.description")}</p>
				</AccountDeletionBlock>

				<AccountDeletionBlock title={t("kept.title")}>
					<p>{t("kept.description")}</p>

					<ul className="list-disc space-y-1 ps-5">
						{keptItems.map((item, index) => (
							<li key={index}>{item}</li>
						))}
					</ul>
				</AccountDeletionBlock>

				{(SUPPORT_EMAIL || PRIVACY_POLICY_URL) && (
					<AccountDeletionBlock title={t("contact.title")}>
						{SUPPORT_EMAIL && (
							<p>{t.rich("contact.description", { email: SUPPORT_EMAIL, link: supportLink })}</p>
						)}

						{PRIVACY_POLICY_URL && (
							<p>
								<a
									className="font-semibold text-primary underline"
									href={PRIVACY_POLICY_URL}
									target="_blank"
									rel="noopener noreferrer"
								>
									{t("contact.privacyPolicy")}
								</a>
							</p>
						)}
					</AccountDeletionBlock>
				)}
			</div>
		</ContentWrapper>
	);
};
