import { notifySupport } from "@/shared/server/mail/notify-support";
import { getClientIp, getUserAgent, parseEmail, readJsonObject } from "@/shared/server/request/request.utils";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export const POST = async (request: Request) => {
	const body = await readJsonObject(request);
	const email = parseEmail(body?.email);

	if (!email) {
		return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
	}

	return notifySupport("Account deletion requests", {
		subject: `Account deletion request: ${email}`,
		intro: "Someone asked to delete a The IK account via the delete-account page on theik.org.",
		fields: [
			["Email", email],
			["Requested at (UTC)", new Date().toISOString()],
			["IP address", getClientIp(request.headers)],
			["User agent", getUserAgent(request.headers)],
		],
		outro: "Confirm the request with the account owner at this email address before deleting anything.",
		replyTo: email,
	});
};
