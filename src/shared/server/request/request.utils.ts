import { isValidEmailAddress, normalizeEmail } from "@/shared/utils/validation.utils";
import { CLIENT_IP_HEADERS, MAX_USER_AGENT_LENGTH } from "./request.config";

export const readJsonObject = async (request: Request) => {
	const body: unknown = await request.json().catch(() => null);

	if (typeof body !== "object" || body === null || Array.isArray(body)) {
		return null;
	}

	return body as Record<string, unknown>;
};

export const parseEmail = (value: unknown) => {
	if (typeof value !== "string") {
		return null;
	}

	const normalizedEmail = normalizeEmail(value);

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
