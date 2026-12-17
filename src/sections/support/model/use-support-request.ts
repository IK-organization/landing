import { SUPPORT_REQUESTS_API_PATH } from "@/shared/constants/links";
import { DEFAULT_SUPPORT_TOPIC, SUPPORT_TOPICS, SupportTopic } from "@/shared/constants/support";
import { isValidEmailAddress, normalizeEmail } from "@/shared/utils/validation.utils";
import { useState } from "react";
import { SupportFormErrors, SupportRequestStatus } from "../support.types";

export const useSupportRequest = () => {
	const [email, setEmail] = useState("");
	const [topic, setTopic] = useState<SupportTopic>(DEFAULT_SUPPORT_TOPIC);
	const [message, setMessage] = useState("");
	const [submittedEmail, setSubmittedEmail] = useState("");
	const [status, setStatus] = useState<SupportRequestStatus>("idle");
	const [errors, setErrors] = useState<SupportFormErrors>({});

	const resetStatus = () => {
		if (status !== "sending") {
			setStatus("idle");
		}
	};

	const handleEmailChange = (value: string) => {
		setEmail(value);
		setErrors((prev) => ({ ...prev, email: undefined }));
		resetStatus();
	};

	const handleTopicChange = (value: string) => {
		setTopic(SUPPORT_TOPICS.find((item) => item === value) ?? DEFAULT_SUPPORT_TOPIC);
		resetStatus();
	};

	const handleMessageChange = (value: string) => {
		setMessage(value);
		setErrors((prev) => ({ ...prev, message: undefined }));
		resetStatus();
	};

	const handleSubmit = async () => {
		if (status === "sending") {
			return;
		}

		const normalizedEmail = normalizeEmail(email);
		const trimmedMessage = message.trim();

		const nextErrors: SupportFormErrors = {
			email: isValidEmailAddress(normalizedEmail) ? undefined : "invalidEmail",
			message: trimmedMessage ? undefined : "emptyMessage",
		};

		setErrors(nextErrors);

		if (nextErrors.email || nextErrors.message) {
			setStatus("idle");

			return;
		}

		setStatus("sending");

		const response = await fetch(SUPPORT_REQUESTS_API_PATH, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email: normalizedEmail, topic, message: trimmedMessage }),
		}).catch(() => null);

		if (!response?.ok) {
			setStatus("failed");

			return;
		}

		setSubmittedEmail(normalizedEmail);
		setEmail("");
		setTopic(DEFAULT_SUPPORT_TOPIC);
		setMessage("");
		setStatus("success");
	};

	return {
		email,
		topic,
		message,
		submittedEmail,
		status,
		errors,

		onEmailChange: handleEmailChange,
		onTopicChange: handleTopicChange,
		onMessageChange: handleMessageChange,
		onSubmit: handleSubmit,
	};
};
