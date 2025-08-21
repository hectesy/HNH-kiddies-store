import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
	const count = await prisma.product.count();
	if (count > 0) return;
	await prisma.product.createMany({
		data: [
			{ title: "Rainbow Tee", description: "Soft cotton tee with rainbow print.", price: 650000, gender: "unisex", type: "tops", ageRange: "3-5", sizes: JSON.stringify(["S","M","L"]), inStock: 50, imageUrl: "" },
			{ title: "Comfy Joggers", description: "Cozy joggers for active days.", price: 880000, gender: "boys", type: "bottoms", ageRange: "6-8", sizes: JSON.stringify(["M","L"]), inStock: 40, imageUrl: "" },
			{ title: "Sunny Dress", description: "Bright dress for sunny outings.", price: 1200000, gender: "girls", type: "dresses", ageRange: "3-5", sizes: JSON.stringify(["S","M"]), inStock: 30, imageUrl: "" },
		],
	});
	console.log("Seeded demo products");
}

main().finally(() => prisma.$disconnect());