export const MAX_USER_AGENT_LENGTH = 512;

export const SMTP_TIMEOUT_MS = 5_000;

export const CLIENT_IP_HEADERS = ["x-nf-client-connection-ip", "x-real-ip", "x-forwarded-for"];

export const REQUIRED_SMTP_ENV_VARS = [
	"SMTP_HOST",
	"SMTP_PORT",
	"SMTP_SECURE",
	"SMTP_USER",
	"SMTP_PASSWORD",
	"EMAIL_FROM_ADDRESS",
] as const;
