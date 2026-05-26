"use client";

import { CookieIcon } from "lucide-react";
import { useCookieBanner } from "../../modal/use-cookie-banner";
import { Button } from "@/shared/ui/button/button";
import { useTranslations } from "next-intl";
import { cn } from "@/styles/classname";

export const CookieBanner = () => {
	const { isOpen, close } = useCookieBanner();

	const t = useTranslations();

	if (!isOpen) {
		return null;
	}

	return (
		<div
			className={cn(
				"fixed bottom-5 bg-white px-3 py-3 w-2xs rounded-2xl shadow-2xl left-[50vw] -translate-x-1/2 flex flex-col items-center gap-4",
				"lg:w-3xl lg:flex-row lg:px-5",
			)}
		>
			<CookieIcon className="text-primary size-9" />

			<div className={cn("flex-1 text-center", "lg:text-left")}>
				<p className="font-bold text-base text-dark">{t("sections.cookieBanner.title")}</p>
				<p className="text-sm text-dark">{t("sections.cookieBanner.description")}</p>
			</div>

			<Button onClick={close}>{t("sections.cookieBanner.actions.ok")}</Button>
		</div>
	);
};
