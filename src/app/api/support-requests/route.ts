import { MAX_SUPPORT_MESSAGE_LENGTH, SUPPORT_TOPICS, SupportTopic } from "@/shared/constants/support";
import { notifySupport } from "@/shared/server/mail/notify-support";
import { getClientIp, getUserAgent, parseEmail, readJsonObject } from "@/shared/server/request/request.utils";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const TOPIC_LABELS: Record<SupportTopic, string> = {
	account: "Account and sign-in",
	subscription: "Subscription and payments",
	bug: "Bug report",
	feedback: "Feedback and ideas",
	other: "Other",
};

export const POST = async (request: Request) => {
	const body = await readJsonObject(request);
	const email = parseEmail(body?.email);

	if (!email) {
		return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
	}

	const topic = parseTopic(body?.topic);

	if (!topic) {
		return NextResponse.json({ message: "Invalid topic." }, { status: 400 });
	}

	const message = parseMessage(body?.message);

	if (!message) {
		return NextResponse.json({ message: "Invalid message." }, { status: 400 });
	}

	const topicLabel = TOPIC_LABELS[topic];

	return notifySupport("Support requests", {
		subject: `Support request (${topicLabel}): ${email}`,
		intro: "A new message was sent via the support page on theik.org.",
		fields: [
			["Email", email],
			["Topic", topicLabel],
			["Sent at (UTC)", new Date().toISOString()],
			["IP address", getClientIp(request.headers)],
			["User agent", getUserAgent(request.headers)],
		],
		message,
		outro: "Reply to this email to answer the user.",
		replyTo: email,
	});
};

const parseTopic = (value: unknown) => {
	return SUPPORT_TOPICS.find((topic) => topic === value) ?? null;
};

const parseMessage = (value: unknown) => {
	if (typeof value !== "string") {
		return null;
	}

	const message = value.trim();

	return message.length > 0 && message.length <= MAX_SUPPORT_MESSAGE_LENGTH ? message : null;
};
