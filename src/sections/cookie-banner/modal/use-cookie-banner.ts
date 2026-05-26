import { useEffect, useState } from "react";
import { COOKIE_BANNER_KEY } from "../config";

export const useCookieBanner = () => {
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		setIsOpen(localStorage.getItem(COOKIE_BANNER_KEY) !== "true");
	}, []);

	const close = () => {
		localStorage.setItem(COOKIE_BANNER_KEY, "true");

		setIsOpen(false);
	};

	return {
		isOpen,
		close,
	};
};
