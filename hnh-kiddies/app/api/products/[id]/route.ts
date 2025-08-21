import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function safeParseArray(value: string | null): string[] {
	try { return value ? JSON.parse(value) : []; } catch { return []; }
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
	const product = await prisma.product.findUnique({ where: { id: params.id } });
	if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
	return NextResponse.json({ ...product, sizes: safeParseArray(product.sizes) });
}