import { EMAIL_REGEX } from "@/shared/constants/validation";

export const isEmail = (value: string) => EMAIL_REGEX.test(value);

export const createValidator = <T>(validators: Array<(data: T) => boolean>) => {
	return {
		validate: (data: T) => validators.every((validate) => validate(data)),
	};
};
