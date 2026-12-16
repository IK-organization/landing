import { SUPPORT_EMAIL } from "@/shared/constants/env";
import { createTransport } from "nodemailer";
import { REQUIRED_SMTP_ENV_VARS, SMTP_TIMEOUT_MS } from "./config";
import { DeletionRequestDetails, MailConfig } from "./types";

export const getMailConfig = (): MailConfig | null => {
	const missingEnvVars: string[] = REQUIRED_SMTP_ENV_VARS.filter((name) => !process.env[name]?.trim());
	const port = Number(process.env.SMTP_PORT);

	if (!SUPPORT_EMAIL) {
		missingEnvVars.push("NEXT_PUBLIC_SUPPORT_EMAIL");
	}

	if (missingEnvVars.length > 0 || !Number.isInteger(port) || port <= 0) {
		console.error(
			"Account deletion requests: email is not configured. Missing or invalid env vars:",
			missingEnvVars.length > 0 ? missingEnvVars.join(", ") : "SMTP_PORT",
		);

		return null;
	}

	return {
		host: process.env.SMTP_HOST!,
		port,
		secure: process.env.SMTP_SECURE === "true",
		user: process.env.SMTP_USER!,
		password: process.env.SMTP_PASSWORD!,
		fromAddress: process.env.EMAIL_FROM_ADDRESS!,
		fromName: process.env.EMAIL_FROM_NAME ?? "",
		recipient: SUPPORT_EMAIL,
	};
};

export const sendDeletionRequestNotification = async (config: MailConfig, details: DeletionRequestDetails) => {
	const transport = createTransport({
		host: config.host,
		port: config.port,
		secure: config.secure,
		auth: {
			user: config.user,
			pass: config.password,
		},
		connectionTimeout: SMTP_TIMEOUT_MS,
		greetingTimeout: SMTP_TIMEOUT_MS,
		socketTimeout: SMTP_TIMEOUT_MS,
	});

	const fields = [
		["Email", details.email],
		["Requested at (UTC)", details.requestedAt.toISOString()],
		["IP address", details.clientIp],
		["User agent", details.userAgent],
	];

	const intro = "Someone asked to delete a The IK account via the delete-account page on theik.org.";
	const outro = "Confirm the request with the account owner at this email address before deleting anything.";

	const text = [intro, "", ...fields.map(([label, value]) => `${label}: ${value}`), "", outro].join("\n");

	const html = [
		`<p>${escapeHtml(intro)}</p>`,
		"<ul>",
		...fields.map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`),
		"</ul>",
		`<p>${escapeHtml(outro)}</p>`,
	].join("\n");

	try {
		await transport.sendMail({
			from: { name: config.fromName, address: config.fromAddress },
			to: config.recipient,
			subject: `Account deletion request: ${details.email}`,
			text,
			html,
		});
	} finally {
		transport.close();
	}
};

const escapeHtml = (value: string) => {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
};
