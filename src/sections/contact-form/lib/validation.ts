import {
	MAX_EMAIL_LENGTH,
	MAX_FIRST_NAME_LENGTH,
	MAX_LAST_NAME_LENGTH,
	MIN_EMAIL_LENGTH,
	MIN_FIRST_NAME_LENGTH,
	MIN_LAST_NAME_LENGTH,
} from "@/shared/constants/validation";
import { isEmail } from "@/shared/utils/validation.utils";

export const isFirstNameInvalid = (value: string) =>
	value.length <= MIN_FIRST_NAME_LENGTH || value.length >= MAX_FIRST_NAME_LENGTH;

export const isLastNameInvalid = (value: string) =>
	value.length > 0 && (value.length <= MIN_LAST_NAME_LENGTH || value.length >= MAX_LAST_NAME_LENGTH);

export const isEmailInvalid = (value: string) =>
	value.length <= MIN_EMAIL_LENGTH || value.length >= MAX_EMAIL_LENGTH || !isEmail(value);
