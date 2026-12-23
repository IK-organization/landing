import { MEDICAL_DISCLAIMER_PATH, PRIVACY_POLICY_PATH, TERMS_OF_USE_PATH } from "@/shared/constants/links";
import { MEDICAL_DISCLAIMER_TEXT } from "./content/medical-disclaimer";
import { PRIVACY_POLICY_TEXT } from "./content/privacy-policy";
import { TERMS_OF_USE_TEXT } from "./content/terms-of-use";
import type { LegalDocument, LegalDocumentKey } from "./legal-document.types";

export const LEGAL_DOCUMENTS: Record<LegalDocumentKey, LegalDocument> = {
	privacyPolicy: {
		path: PRIVACY_POLICY_PATH,
		text: PRIVACY_POLICY_TEXT,
		lastUpdated: "2026-12-23",
	},
	termsOfUse: {
		path: TERMS_OF_USE_PATH,
		text: TERMS_OF_USE_TEXT,
		lastUpdated: "2026-12-16",
	},
	medicalDisclaimer: {
		path: MEDICAL_DISCLAIMER_PATH,
		text: MEDICAL_DISCLAIMER_TEXT,
		lastUpdated: "2026-12-16",
	},
};

export const LEGAL_DOCUMENT_LANGUAGE = "en";
export const LEGAL_DOCUMENT_VARIABLE_PATTERN = /\{\{(\w+)\}\}/g;
export const LEGAL_DOCUMENT_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const LEGAL_DOCUMENT_URL_PATTERN = /^https?:\/\/\S+$/;
