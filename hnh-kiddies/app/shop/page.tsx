"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useProducts } from "./hooks";

	type ProductCard = { id: string; title: string; price: number; imageUrl?: string };
	export default function ShopPage() {
	const [q, setQ] = useState("");
	const [type, setType] = useState<string>("");
	const [gender, setGender] = useState<string>("");
	const [age, setAge] = useState<string>("");

	const { data: products, isLoading } = useProducts({ q, type, gender, age });
	const filtered = useMemo<ProductCard[]>(() => {
		return (products || []).map((p: any) => ({
			id: p.id,
			title: p.title,
			price: Math.round(p.price / 100),
			imageUrl: p.imageUrl,
		}));
	}, [products]);

	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Shop</h1>
			<div className="grid gap-3 sm:grid-cols-4">
				<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products" className="sm:col-span-2 border rounded-xl px-3 py-2" />
				<select value={type} onChange={e=>setType(e.target.value)} className="border rounded-xl px-3 py-2">
					<option value="">Type</option>
					<option value="tops">Tops</option>
					<option value="bottoms">Bottoms</option>
					<option value="dresses">Dresses</option>
					<option value="accessories">Accessories</option>
				</select>
				<select value={gender} onChange={e=>setGender(e.target.value)} className="border rounded-xl px-3 py-2">
					<option value="">Gender</option>
					<option value="unisex">Unisex</option>
					<option value="boys">Boys</option>
					<option value="girls">Girls</option>
				</select>
				<select value={age} onChange={e=>setAge(e.target.value)} className="border rounded-xl px-3 py-2">
					<option value="">Age</option>
					<option value="0-2">0-2</option>
					<option value="3-5">3-5</option>
					<option value="6-8">6-8</option>
					<option value="9-12">9-12</option>
				</select>
			</div>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{filtered.map(p => (
					<Link key={p.id} href={`/product/${p.id}`} className="card p-4">
						<div className="aspect-square rounded-xl bg-gray-100" />
						<div className="mt-3 font-semibold">{p.title}</div>
						<div className="text-brand-purple font-bold">₦{p.price.toLocaleString()}</div>
					</Link>
				))}
			</div>
		</div>
	);
}