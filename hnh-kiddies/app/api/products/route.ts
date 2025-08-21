import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
	const { searchParams } = new URL(req.url);
	const q = searchParams.get("q") || undefined;
	const type = searchParams.get("type") || undefined;
	const gender = searchParams.get("gender") || undefined;
	const age = searchParams.get("age") || undefined;

	const products = await prisma.product.findMany({
		where: {
			title: q ? { contains: q } : undefined,
			type: type || undefined,
			gender: gender || undefined,
			ageRange: age || undefined,
		},
		orderBy: { createdAt: "desc" },
	});
	return NextResponse.json(products.map(p => ({ ...p, sizes: safeParseArray(p.sizes) })));
}

function safeParseArray(value: string | null): string[] {
	try { return value ? JSON.parse(value) : []; } catch { return []; }
}