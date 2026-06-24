import {
	MAX_EMAIL_LENGTH,
	MAX_FIRST_NAME_LENGTH,
	MAX_LAST_NAME_LENGTH,
	MIN_EMAIL_LENGTH,
	MIN_FIRST_NAME_LENGTH,
	MIN_LAST_NAME_LENGTH,
} from "@/shared/constants/validation";
import { createValidator, isEmail } from "@/shared/utils/validation.utils";
import { ContactPayload } from "./types";

export const isContactPayload = (body: unknown): body is ContactPayload => {
	if (typeof body !== "object" || body === null) {
		return false;
	}

	const { firstName, email, lastName } = body as Record<string, unknown>;

	return (
		typeof firstName === "string" &&
		typeof email === "string" &&
		(lastName === undefined || typeof lastName === "string")
	);
};

export const contactValidator = createValidator<ContactPayload>([
	(data) => data.firstName.length > MIN_FIRST_NAME_LENGTH,
	(data) => data.firstName.length < MAX_FIRST_NAME_LENGTH,
	(data) => data.email.length > MIN_EMAIL_LENGTH,
	(data) => data.email.length < MAX_EMAIL_LENGTH,
	(data) => isEmail(data.email),
	(data) => data.lastName === undefined || data.lastName.length > MIN_LAST_NAME_LENGTH,
	(data) => data.lastName === undefined || data.lastName.length < MAX_LAST_NAME_LENGTH,
]);
