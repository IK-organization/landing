import { DEFAULT_LANGUAGE, LOCALIZATION_COOKIE_NAME, LANGUAGES } from "@/shared/constants/localization";
import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";

export default getRequestConfig(async () => {
	const locale = await getLocale();

	const { default: messages } = await import(`../../messages/${locale}.json`);

	return {
		locale,
		messages,
	};
});

async function getLocale() {
	const supportedLocales = LANGUAGES.map(({ code }) => code);

	const cookieStore = await cookies();
	const cookieLocale = cookieStore.get(LOCALIZATION_COOKIE_NAME)?.value;

	if (cookieLocale && supportedLocales.includes(cookieLocale)) {
		return cookieLocale;
	}

	const cookieHeaders = await headers();
	const acceptLanguage = cookieHeaders.get("accept-language");

	if (!acceptLanguage) {
		return DEFAULT_LANGUAGE;
	}

	const parsedLanguages = acceptLanguage
		.split(",")
		.map((entry) => {
			const [lang, priority] = entry.trim().split(";q=");

			return {
				lang: lang.trim().toLowerCase().split("-")[0],
				priority: priority ? parseFloat(priority) : 1,
			};
		})
		.sort((a, b) => b.priority - a.priority);

	for (const { lang } of parsedLanguages) {
		if (supportedLocales.includes(lang)) {
			return lang;
		}
	}

	return DEFAULT_LANGUAGE;
}
