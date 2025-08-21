"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";

export default function CartPage() {
	const { items, updateQuantity, removeItem, subtotal } = useCartStore();

	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Your Cart</h1>
			{items.length === 0 ? (
				<div className="card p-6 text-center">
					<p className="mb-3">Your cart is empty.</p>
					<Link href="/shop" className="btn btn-primary px-4 py-2">Find something cute</Link>
				</div>
			) : (
				<div className="grid gap-6 lg:grid-cols-3">
					<div className="lg:col-span-2 space-y-3">
						{items.map((it) => (
							<div key={`${it.id}-${it.size}`} className="card p-4 flex items-center gap-4">
								<div className="h-20 w-20 rounded-xl bg-gray-100" />
								<div className="flex-1">
									<div className="font-semibold">{it.title}</div>
									<div className="text-sm text-gray-500">Size: {it.size || "-"}</div>
								</div>
								<div className="flex items-center gap-2">
									<button className="border rounded-xl px-2" onClick={() => updateQuantity(it.id, it.size, Math.max(1, it.quantity - 1))}>-</button>
									<input className="w-12 text-center border rounded-xl py-1" value={it.quantity} onChange={(e)=> updateQuantity(it.id, it.size, Math.max(1, parseInt(e.target.value)||1))} />
									<button className="border rounded-xl px-2" onClick={() => updateQuantity(it.id, it.size, it.quantity + 1)}>+</button>
								</div>
								<div className="w-24 text-right font-bold">₦{(it.price * it.quantity).toLocaleString()}</div>
								<button className="text-red-600 text-sm" onClick={() => removeItem(it.id, it.size)}>Remove</button>
							</div>
						))}
					</div>
					<div className="card p-4 space-y-3 h-fit">
						<div className="flex justify-between font-semibold">
							<span>Subtotal</span>
							<span>₦{subtotal().toLocaleString()}</span>
						</div>
						<Link href="/checkout" className="btn btn-primary w-full px-4 py-2 text-center">Checkout</Link>
					</div>
				</div>
			)}
		</div>
	);
}