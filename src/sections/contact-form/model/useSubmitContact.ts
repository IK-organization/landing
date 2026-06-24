import { useState } from "react";
import { ContactField } from "../contact-form.types";
import { isEmailInvalid, isFirstNameInvalid, isLastNameInvalid } from "../lib/validation";

export const useSubmitContact = () => {
	const [firstName, setFirstName] = useState<ContactField>({ value: "", isError: false });
	const [lastName, setLastName] = useState<ContactField>({ value: "", isError: false });
	const [email, setEmail] = useState<ContactField>({ value: "", isError: false });
	const [isLoading, setIsLoading] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleFirstNameChange = (value: string) => setFirstName({ value, isError: false });

	const handleLastNameChange = (value: string) => setLastName({ value, isError: false });

	const handleEmailChange = (value: string) => setEmail({ value, isError: false });

	const validate = () => {
		const firstNameError = isFirstNameInvalid(firstName.value.trim());
		const lastNameError = isLastNameInvalid(lastName.value.trim());
		const emailError = isEmailInvalid(email.value.trim());

		setFirstName((prev) => ({ ...prev, isError: firstNameError }));
		setLastName((prev) => ({ ...prev, isError: lastNameError }));
		setEmail((prev) => ({ ...prev, isError: emailError }));

		return !firstNameError && !lastNameError && !emailError;
	};

	const handleSubmit = async () => {
		if (isLoading || !validate()) {
			return;
		}

		setIsLoading(true);

		const payload: Record<string, string> = {
			firstName: firstName.value.trim(),
			email: email.value.trim(),
		};

		if (lastName.value.trim()) {
			payload.lastName = lastName.value.trim();
		}

		await fetch("/api/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		}).catch(() => null);

		setFirstName({ value: "", isError: false });
		setLastName({ value: "", isError: false });
		setEmail({ value: "", isError: false });

		setIsSubmitted(true);
		setIsLoading(false);
	};

	return {
		fields: {
			firstName,
			lastName,
			email,
		},

		isLoading,
		isSubmitted,

		onFirstNameChange: handleFirstNameChange,
		onLastNameChange: handleLastNameChange,
		onEmailChange: handleEmailChange,

		onSubmit: handleSubmit,
	};
};
