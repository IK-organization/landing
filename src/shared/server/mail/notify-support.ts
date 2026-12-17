import { NextResponse } from "next/server";
import { SupportNotification } from "./mail.types";
import { getMailConfig, sendSupportNotification } from "./mail.utils";

export const notifySupport = async (logContext: string, notification: SupportNotification) => {
	const mailConfig = getMailConfig(logContext);

	if (!mailConfig) {
		return NextResponse.json({ message: "Internal server error." }, { status: 500 });
	}

	try {
		await sendSupportNotification(mailConfig, notification);
	} catch (error) {
		console.error(`${logContext}: failed to send the notification email.`, error);

		return NextResponse.json({ message: "Internal server error." }, { status: 500 });
	}

	return NextResponse.json({ message: "OK" }, { status: 202 });
};
