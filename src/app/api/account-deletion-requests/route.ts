import { NextResponse } from "next/server";
import { getMailConfig, sendDeletionRequestNotification } from "./notification";
import { getClientIp, getUserAgent, parseEmail } from "./request";

export const runtime = "nodejs";

export const POST = async (request: Request) => {
	const email = parseEmail(await request.json().catch(() => null));

	if (!email) {
		return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
	}

	const mailConfig = getMailConfig();

	if (!mailConfig) {
		return NextResponse.json({ message: "Internal server error." }, { status: 500 });
	}

	try {
		await sendDeletionRequestNotification(mailConfig, {
			email,
			requestedAt: new Date(),
			clientIp: getClientIp(request.headers),
			userAgent: getUserAgent(request.headers),
		});
	} catch (error) {
		console.error("Account deletion requests: failed to send the notification email.", error);

		return NextResponse.json({ message: "Internal server error." }, { status: 500 });
	}

	return NextResponse.json({ message: "OK" }, { status: 202 });
};
