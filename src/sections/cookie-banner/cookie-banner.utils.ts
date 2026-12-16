import { COOKIE_BANNER_KEY } from "./config";

export const subscribeToNothing = () => () => {};

export const getIsAcceptedInStorage = () => localStorage.getItem(COOKIE_BANNER_KEY) === "true";

export const getIsAcceptedOnServer = () => true;
