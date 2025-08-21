import { getServerSession } from "next-auth";
import authOptions from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
	const session = await getServerSession(authOptions);
	if (!session?.user) {
		return (
			<div className="max-w-xl">
				<h1 className="text-2xl font-bold mb-2">Please sign in</h1>
				<Link href="/login" className="btn btn-primary px-4 py-2">Go to Login</Link>
			</div>
		);
	}
	const orders = await prisma.order.findMany({ where: { userId: (session.user as any).id || undefined }, orderBy: { createdAt: "desc" }, include: { items: true } });
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Hello{session.user.name ? `, ${session.user.name}` : ""}!</h1>
			<h2 className="text-xl font-semibold">Order History</h2>
			{orders.length === 0 ? (
				<p className="text-gray-600">No orders yet.</p>
			) : (
				<div className="space-y-3">
					{orders.map(o => (
						<div key={o.id} className="card p-4 flex items-center justify-between">
							<div>
								<div className="font-semibold">Order {o.id.slice(0,8)}</div>
								<div className="text-sm text-gray-600">Status: {o.status} • Items: {o.items.length} • Total: ₦{Math.round(o.totalAmount/100).toLocaleString()}</div>
							</div>
							<div className="text-sm text-gray-500">{o.createdAt.toDateString?.() || new Date(o.createdAt).toDateString()}</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}