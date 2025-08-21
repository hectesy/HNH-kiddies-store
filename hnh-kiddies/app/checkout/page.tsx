"use client";

import { useState } from "react";
import axios from "axios";
import { useCartStore } from "@/store/cart";
import { useSession } from "next-auth/react";

export default function CheckoutPage() {
	const { items, clear, subtotal } = useCartStore();
	const { data: session } = useSession();
	const [address, setAddress] = useState("");
	const [city, setCity] = useState("");
	const [state, setState] = useState("");
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const canSubmit = items.length > 0 && address && city && state && (session?.user?.email || email);

	return (
		<div className="max-w-xl">
			<h1 className="text-2xl font-bold mb-4">Checkout</h1>
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					setLoading(true);
					try {
						const orderRes = await axios.post("/api/orders", {
							items: items.map(it => ({ productId: it.id, size: it.size, quantity: it.quantity })),
							shipping: { address, city, state },
						});
						const order = orderRes.data;
						const payRes = await axios.post("/api/paystack/initialize", {
							orderId: order.id,
							email: session?.user?.email || email,
						});
						clear();
						window.location.href = payRes.data.authorization_url;
					} finally {
						setLoading(false);
					}
				}}
				className="space-y-3"
			>
				<input className="w-full border rounded-xl px-3 py-2" placeholder="Address" value={address} onChange={(e)=>setAddress(e.target.value)} />
				<div className="grid grid-cols-2 gap-3">
					<input className="border rounded-xl px-3 py-2" placeholder="City" value={city} onChange={(e)=>setCity(e.target.value)} />
					<input className="border rounded-xl px-3 py-2" placeholder="State" value={state} onChange={(e)=>setState(e.target.value)} />
				</div>
				{!session?.user?.email && (
					<input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
				)}
				<button disabled={!canSubmit || loading} className="btn btn-primary px-4 py-2 w-full">{loading?"Processing...":"Pay with Paystack"}</button>
			</form>
			<div className="mt-4 text-sm text-gray-600">Subtotal: ₦{subtotal().toLocaleString()}</div>
		</div>
	);
}