import { SUPPORT_EMAIL } from "@/shared/constants/env";
import { createTransport } from "nodemailer";
import { REQUIRED_SMTP_ENV_VARS, SMTP_TIMEOUT_MS } from "./mail.config";
import { MailConfig, SupportNotification } from "./mail.types";

export const getMailConfig = (logContext: string): MailConfig | null => {
	const missingEnvVars: string[] = REQUIRED_SMTP_ENV_VARS.filter((name) => !process.env[name]?.trim());
	const port = Number(process.env.SMTP_PORT);

	if (!SUPPORT_EMAIL) {
		missingEnvVars.push("NEXT_PUBLIC_SUPPORT_EMAIL");
	}

	if (missingEnvVars.length > 0 || !Number.isInteger(port) || port <= 0) {
		console.error(
			`${logContext}: email is not configured. Missing or invalid env vars:`,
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

export const sendSupportNotification = async (config: MailConfig, notification: SupportNotification) => {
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

	try {
		await transport.sendMail({
			from: { name: config.fromName, address: config.fromAddress },
			to: config.recipient,
			replyTo: notification.replyTo,
			subject: notification.subject,
			text: renderText(notification),
			html: renderHtml(notification),
		});
	} finally {
		transport.close();
	}
};

const renderText = ({ intro, fields, message, outro }: SupportNotification) => {
	const lines = [intro, "", ...fields.map(([label, value]) => `${label}: ${value}`)];

	if (message !== undefined) {
		lines.push("", "Message:", message);
	}

	if (outro) {
		lines.push("", outro);
	}

	return lines.join("\n");
};

const renderHtml = ({ intro, fields, message, outro }: SupportNotification) => {
	const parts = [
		`<p>${escapeHtml(intro)}</p>`,
		"<ul>",
		...fields.map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`),
		"</ul>",
	];

	if (message !== undefined) {
		parts.push("<p><strong>Message:</strong></p>", `<p style="white-space: pre-wrap">${escapeHtml(message)}</p>`);
	}

	if (outro) {
		parts.push(`<p>${escapeHtml(outro)}</p>`);
	}

	return parts.join("\n");
};

const escapeHtml = (value: string) => {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
};
