export interface MailConfig {
	host: string;
	port: number;
	secure: boolean;
	user: string;
	password: string;
	fromAddress: string;
	fromName: string;
	recipient: string;
}

export interface SupportNotification {
	subject: string;
	intro: string;
	fields: [label: string, value: string][];
	message?: string;
	outro?: string;
	replyTo?: string;
}
