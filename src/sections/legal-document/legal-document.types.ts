export type LegalDocumentKey = "privacyPolicy" | "termsOfUse" | "medicalDisclaimer";

export interface LegalDocument {
	path: string;
	text: string;
	lastUpdated: string;
}

export type LegalDocumentBlock =
	| { type: "subheading"; text: string }
	| { type: "paragraph"; text: string }
	| { type: "list"; items: string[] };

export interface LegalDocumentSection {
	id: string;
	title: string;
	blocks: LegalDocumentBlock[];
}
