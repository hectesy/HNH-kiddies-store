import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
	const secret = process.env.PAYSTACK_SECRET_KEY || "";
	const signature = req.headers.get("x-paystack-signature");
	const text = await req.text();
	const hash = crypto.createHmac("sha512", secret).update(text).digest("hex");
	if (!signature || signature !== hash) return NextResponse.json({ ok: false }, { status: 401 });
	const event = JSON.parse(text);
	if (event?.event === "charge.success") {
		const reference: string | undefined = event?.data?.reference;
		if (reference) {
			await prisma.order.updateMany({ where: { paymentRef: reference }, data: { status: "paid" } });
		}
	}
	return NextResponse.json({ ok: true });
}