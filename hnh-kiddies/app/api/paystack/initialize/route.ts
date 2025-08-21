import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
	const { orderId, email } = await req.json();
	if (!orderId || !email) return NextResponse.json({ error: "Missing orderId or email" }, { status: 400 });
	const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
	if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
	const reference = `HNH_${order.id}`;
	const init = await axios.post("https://api.paystack.co/transaction/initialize", {
		email,
		amount: order.totalAmount,
		currency: "NGN",
		reference,
		metadata: { orderId: order.id },
	}, { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } });
	await prisma.order.update({ where: { id: order.id }, data: { paymentRef: reference } });
	return NextResponse.json(init.data.data);
}