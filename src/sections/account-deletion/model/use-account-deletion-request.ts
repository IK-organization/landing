import { ACCOUNT_DELETION_REQUESTS_API_PATH } from "@/shared/constants/links";
import { isValidEmailAddress, normalizeEmail } from "@/shared/utils/validation.utils";
import { useState } from "react";
import { AccountDeletionRequestStatus } from "../account-deletion.types";
import { getStatusFromResponse } from "../account-deletion.utils";

export const useAccountDeletionRequest = () => {
	const [email, setEmail] = useState("");
	const [submittedEmail, setSubmittedEmail] = useState("");
	const [status, setStatus] = useState<AccountDeletionRequestStatus>("idle");

	const handleEmailChange = (value: string) => {
		setEmail(value);

		if (status !== "sending") {
			setStatus("idle");
		}
	};

	const handleSubmit = async () => {
		if (status === "sending") {
			return;
		}

		const normalizedEmail = normalizeEmail(email);

		if (!isValidEmailAddress(normalizedEmail)) {
			setStatus("invalidEmail");

			return;
		}

		setStatus("sending");

		const response = await fetch(ACCOUNT_DELETION_REQUESTS_API_PATH, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email: normalizedEmail }),
		}).catch(() => null);

		const nextStatus = response ? getStatusFromResponse(response) : "failed";

		if (nextStatus === "success") {
			setSubmittedEmail(normalizedEmail);
			setEmail("");
		}

		setStatus(nextStatus);
	};

	return {
		email,
		submittedEmail,
		status,

		onEmailChange: handleEmailChange,
		onSubmit: handleSubmit,
	};
};
