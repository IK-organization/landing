import { DEFAULT_LANGUAGE, LOCALIZATION_COOKIE_NAME } from "@/shared/constants/localization";
import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
	const store = await cookies();
	const locale = store.get(LOCALIZATION_COOKIE_NAME)?.value ?? DEFAULT_LANGUAGE;

	const { default: messages } = await import(`../../messages/${locale}.json`);

	return {
		locale,
		messages,
	};
});
