import { SUPPORT_EMAIL } from "@/shared/constants/env";
import { SITE_URL, SUPPORT_PATH } from "@/shared/constants/links";
import { ContentBlock } from "@/shared/ui/content-block/content-block";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { cn } from "@/styles/classname";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import {
	LEGAL_DOCUMENTS,
	LEGAL_DOCUMENT_EMAIL_PATTERN,
	LEGAL_DOCUMENT_LANGUAGE,
	LEGAL_DOCUMENT_URL_PATTERN,
} from "../../config";
import type { LegalDocumentBlock, LegalDocumentKey } from "../../legal-document.types";
import { fillLegalDocumentVariables, parseLegalDocument } from "../../legal-document.utils";

interface LegalDocumentSectionProps {
	documentKey: LegalDocumentKey;
}

const LINK_CLASS_NAME = "font-semibold text-primary underline break-all";

const renderText = (text: string) => {
	if (LEGAL_DOCUMENT_EMAIL_PATTERN.test(text)) {
		return (
			<a className={LINK_CLASS_NAME} href={`mailto:${text}`}>
				{text}
			</a>
		);
	}

	if (LEGAL_DOCUMENT_URL_PATTERN.test(text)) {
		return (
			<a className={LINK_CLASS_NAME} href={text}>
				{text}
			</a>
		);
	}

	return text;
};

const renderBlock = (block: LegalDocumentBlock, index: number) => {
	if (block.type === "subheading") {
		return (
			<h3 className={cn("pt-2 font-bold", "lg:text-lg")} key={index}>
				{block.text}
			</h3>
		);
	}

	if (block.type === "list") {
		return (
			<ul className="list-disc space-y-2 ps-5" key={index}>
				{block.items.map((item, itemIndex) => (
					<li key={itemIndex}>{item}</li>
				))}
			</ul>
		);
	}

	return <p key={index}>{renderText(block.text)}</p>;
};

export const LegalDocumentSection = async ({ documentKey }: LegalDocumentSectionProps) => {
	const t = await getTranslations("sections.legalDocument");
	const format = await getFormatter();
	const locale = await getLocale();

	const { text, lastUpdated } = LEGAL_DOCUMENTS[documentKey];
	const sections = parseLegalDocument(
		fillLegalDocumentVariables(text, { supportEmail: SUPPORT_EMAIL || `${SITE_URL}${SUPPORT_PATH}` }),
	);
	const lastUpdatedDate = format.dateTime(new Date(`${lastUpdated}T00:00:00Z`), {
		dateStyle: "long",
		timeZone: "UTC",
	});

	return (
		<ContentWrapper className="flex justify-center">
			<div className={cn("w-full max-w-3xl space-y-6 py-4", "sm:space-y-8", "lg:py-10")}>
				<header className="space-y-3 text-center">
					<h1 className={cn("text-2xl font-bold text-dark", "xs:text-3xl", "lg:text-5xl")}>
						{t(`titles.${documentKey}`)}
					</h1>

					<p className={cn("text-sm font-semibold text-primary", "lg:text-base")}>
						{t("lastUpdated", { date: lastUpdatedDate })}
					</p>

					{locale !== LEGAL_DOCUMENT_LANGUAGE && (
						<p className={cn("text-sm text-dark", "lg:text-lg")}>{t("englishOnly")}</p>
					)}
				</header>

				<ContentBlock title={t("contents")}>
					<nav aria-label={t("contents")}>
						<ol className="space-y-1" lang={LEGAL_DOCUMENT_LANGUAGE} dir="ltr">
							{sections.map((section) => (
								<li key={section.id}>
									<a className="text-primary hover:underline" href={`#${section.id}`}>
										{section.title}
									</a>
								</li>
							))}
						</ol>
					</nav>
				</ContentBlock>

				<article className={cn("space-y-6", "sm:space-y-8")} lang={LEGAL_DOCUMENT_LANGUAGE} dir="ltr">
					{sections.map((section) => (
						<ContentBlock className="scroll-mt-6" id={section.id} key={section.id} title={section.title}>
							{section.blocks.map(renderBlock)}
						</ContentBlock>
					))}
				</article>
			</div>
		</ContentWrapper>
	);
};
