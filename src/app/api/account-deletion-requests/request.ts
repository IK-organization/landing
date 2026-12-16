import { isValidEmailAddress, normalizeEmail } from "@/shared/utils/validation.utils";
import { CLIENT_IP_HEADERS, MAX_USER_AGENT_LENGTH } from "./config";

export const parseEmail = (body: unknown) => {
	if (typeof body !== "object" || body === null) {
		return null;
	}

	const { email } = body as Record<string, unknown>;

	if (typeof email !== "string") {
		return null;
	}

	const normalizedEmail = normalizeEmail(email);

	return isValidEmailAddress(normalizedEmail) ? normalizedEmail : null;
};

export const getClientIp = (headers: Headers) => {
	for (const header of CLIENT_IP_HEADERS) {
		const ip = headers.get(header)?.split(",")[0]?.trim();

		if (ip) {
			return ip;
		}
	}

	return "unknown";
};

export const getUserAgent = (headers: Headers) => {
	return (headers.get("user-agent") ?? "unknown").slice(0, MAX_USER_AGENT_LENGTH);
};
