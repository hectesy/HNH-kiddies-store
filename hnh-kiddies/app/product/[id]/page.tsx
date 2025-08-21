"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import useSWR from "swr";
import axios from "axios";
import { useCartStore } from "@/store/cart";

export default function ProductPage() {
	const { id } = useParams<{ id: string }>();
	const { data: product } = useSWR(id ? `/api/products/${id}` : null, async (url) => (await axios.get(url)).data);
	const [size, setSize] = useState<string>("S");
	const addItem = useCartStore((s) => s.addItem);

	if (!product) return <div>Loading...</div>;

	return (
		<div className="grid gap-6 sm:grid-cols-2">
			<div className="aspect-square rounded-2xl bg-gray-100" />
			<div>
				<h1 className="text-2xl font-bold">{product.title}</h1>
				<p className="text-brand-purple font-extrabold text-xl mt-1">₦{Math.round(product.price/100).toLocaleString()}</p>
				<p className="mt-3 text-gray-600">{product.description}</p>
				<div className="mt-4">
					<div className="font-semibold mb-2">Size</div>
					<div className="flex gap-2">
						{(product.sizes as string[]).map((s) => (
							<button key={s} onClick={() => setSize(s)} className={`px-3 py-2 rounded-xl border ${size===s?"bg-brand-blue text-white border-brand-blue":"border-gray-200"}`}>{s}</button>
						))}
					</div>
				</div>
				<div className="mt-6 flex gap-3">
					<button className="btn btn-primary px-4 py-2" onClick={() => addItem({ id: product.id, title: product.title, price: Math.round(product.price/100), size })}>Add to Cart</button>
				</div>
			</div>
		</div>
	);
}