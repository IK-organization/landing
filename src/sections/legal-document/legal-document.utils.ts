import { SITE_URL } from "@/shared/constants/links";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LEGAL_DOCUMENTS, LEGAL_DOCUMENT_VARIABLE_PATTERN } from "./config";
import type { LegalDocumentKey, LegalDocumentSection } from "./legal-document.types";

const HEADING_PREFIX = "## ";
const SUBHEADING_PREFIX = "### ";
const LIST_ITEM_PREFIX = "- ";

const toSectionId = (title: string) => {
	return title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
};

export const fillLegalDocumentVariables = (text: string, values: Partial<Record<string, string>>) => {
	return text.replace(LEGAL_DOCUMENT_VARIABLE_PATTERN, (match, name: string) => values[name] || match);
};

export const parseLegalDocument = (text: string) => {
	const sections: LegalDocumentSection[] = [];

	for (const rawLine of text.split("\n")) {
		const line = rawLine.trim();

		if (!line) {
			continue;
		}

		if (line.startsWith(HEADING_PREFIX)) {
			const title = line.slice(HEADING_PREFIX.length);

			sections.push({ id: toSectionId(title), title, blocks: [] });

			continue;
		}

		const section = sections.at(-1);

		if (!section) {
			continue;
		}

		if (line.startsWith(SUBHEADING_PREFIX)) {
			section.blocks.push({ type: "subheading", text: line.slice(SUBHEADING_PREFIX.length) });

			continue;
		}

		if (line.startsWith(LIST_ITEM_PREFIX)) {
			const item = line.slice(LIST_ITEM_PREFIX.length);
			const lastBlock = section.blocks.at(-1);

			if (lastBlock?.type === "list") {
				lastBlock.items.push(item);
			} else {
				section.blocks.push({ type: "list", items: [item] });
			}

			continue;
		}

		section.blocks.push({ type: "paragraph", text: line });
	}

	return sections;
};

export const getLegalDocumentMetadata = async (documentKey: LegalDocumentKey): Promise<Metadata> => {
	const t = await getTranslations(`metadata.${documentKey}`);
	const { path } = LEGAL_DOCUMENTS[documentKey];

	return {
		title: t("title"),
		description: t("description"),
		alternates: {
			canonical: path,
		},
		openGraph: {
			title: t("title"),
			description: t("description"),
			url: `${SITE_URL}${path}`,
			siteName: "IK",
			type: "website",
			images: [
				{
					url: "/og.png",
					width: 1200,
					height: 630,
					alt: t("title"),
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: t("title"),
			description: t("description"),
			images: ["/og.png"],
		},
	};
};
