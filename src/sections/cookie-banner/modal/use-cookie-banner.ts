import { useState, useSyncExternalStore } from "react";
import { getIsAcceptedInStorage, getIsAcceptedOnServer, subscribeToNothing } from "../cookie-banner.utils";
import { COOKIE_BANNER_KEY } from "../config";

export const useCookieBanner = () => {
	const [isClosed, setIsClosed] = useState(false);

	const isAcceptedInStorage = useSyncExternalStore(subscribeToNothing, getIsAcceptedInStorage, getIsAcceptedOnServer);

	const close = () => {
		localStorage.setItem(COOKIE_BANNER_KEY, "true");

		setIsClosed(true);
	};

	return {
		isOpen: !isClosed && !isAcceptedInStorage,
		close,
	};
};
