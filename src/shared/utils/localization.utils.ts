import { LOCALIZATION_COOKIE_NAME } from "@/shared/constants/localization";

export const saveLocaleCookie = (locale: string) => {
	document.cookie = `${LOCALIZATION_COOKIE_NAME}=${locale};`;
};
