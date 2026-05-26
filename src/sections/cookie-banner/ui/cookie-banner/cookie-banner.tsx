"use client";

import { CookieIcon } from "lucide-react";
import { useCookieBanner } from "../../modal/use-cookie-banner";
import { Button } from "@/shared/ui/button/button";
import { useTranslations } from "next-intl";

export const CookieBanner = () => {
	const { isOpen, close } = useCookieBanner();

	const t = useTranslations();

	if (!isOpen) {
		return null;
	}

	return (
		<div className="fixed bottom-5 bg-white px-5 py-3 w-3xl rounded-2xl shadow-2xl left-1/2 -translate-x-1/2 flex items-center gap-4">
			<CookieIcon className="text-primary size-9" />

			<div className="flex-1">
				<p className="font-bold text-base text-dark">{t("sections.cookieBanner.title")}</p>
				<p className="text-sm text-dark">{t("sections.cookieBanner.description")}</p>
			</div>

			<Button onClick={close}>{t("sections.cookieBanner.actions.ok")}</Button>
		</div>
	);
};
