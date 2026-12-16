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

export interface DeletionRequestDetails {
	email: string;
	requestedAt: Date;
	clientIp: string;
	userAgent: string;
}
