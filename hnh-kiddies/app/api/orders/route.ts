import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import authOptions from "@/lib/auth";
import { getServerSession } from "next-auth";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
	const session = await getServerSession(authOptions);
	const body = await req.json();
	const { items, shipping } = body as {
		items: { productId: string; size?: string; quantity: number }[];
		shipping: { address: string; city: string; state: string };
	};

	if (!items?.length) return NextResponse.json({ error: "No items" }, { status: 400 });

	const products = await prisma.product.findMany({ where: { id: { in: items.map(i => i.productId) } } });
	const orderItems = items.map((i) => {
		const product = products.find(p => p.id === i.productId);
		if (!product) throw new Error("Product not found");
		return { productId: product.id, quantity: i.quantity, unitPrice: product.price, size: i.size };
	});
	const totalAmount = orderItems.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);

	const order = await prisma.order.create({
		data: {
			totalAmount,
			items: { create: orderItems },
			shipping: { create: { ...shipping, country: "Nigeria" } },
			userId: session?.user ? (session.user as any).id : undefined,
		},
		include: { items: true }
	});

	return NextResponse.json(order);
}