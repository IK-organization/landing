import { HUBSPOT_CONTACTS_URL } from "@/shared/constants/links";
import { NextResponse } from "next/server";
import { contactValidator, isContactPayload } from "./validation";

export const POST = async (request: Request) => {
	const body = await request.json().catch(() => null);

	if (!isContactPayload(body) || !contactValidator.validate(body)) {
		return NextResponse.json({ error: "Invalid contact payload." }, { status: 400 });
	}

	const properties: Record<string, string> = {
		email: body.email,
		firstname: body.firstName,
	};

	if (body.lastName) {
		properties.lastname = body.lastName;
	}

	await fetch(HUBSPOT_CONTACTS_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${process.env.HUBSPOT_API_TOKEN}`,
		},
		body: JSON.stringify({
			properties,
		}),
	}).catch((error) => {
		console.log("HubSpot contact creation request failed.", error);

		return null;
	});

	return NextResponse.json({ success: true }, { status: 201 });
};
