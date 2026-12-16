import { EMAIL_REGEX, MAX_EMAIL_LENGTH } from "@/shared/constants/validation";

export const isEmail = (value: string) => EMAIL_REGEX.test(value);

export const isValidEmailAddress = (value: string) => value.length <= MAX_EMAIL_LENGTH && isEmail(value);

export const normalizeEmail = (value: string) => value.trim().toLowerCase();

export const createValidator = <T>(validators: Array<(data: T) => boolean>) => {
	return {
		validate: (data: T) => validators.every((validate) => validate(data)),
	};
};
