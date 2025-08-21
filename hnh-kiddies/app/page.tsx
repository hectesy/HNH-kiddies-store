"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
	return (
		<div className="space-y-10">
			<section className="grid items-center gap-6 sm:grid-cols-2">
				<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
					<h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
						Bright. Cozy. Fun.
						<span className="block text-brand-blue">Kids&apos; clothes they love</span>
					</h1>
					<p className="mt-4 text-gray-600 max-w-prose">Discover playful outfits for every age. Soft fabrics, bold colors, and joyful designs that keep up with big imaginations.</p>
					<div className="mt-6 flex gap-3">
						<Link href="/shop" className="btn btn-primary px-4 py-2">Shop Now</Link>
						<Link href="/about" className="btn btn-outline px-4 py-2">About Us</Link>
					</div>
				</motion.div>
				<motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 120 }} className="relative">
					<div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-brand-yellow to-brand-pink grid place-content-center">
						<div className="text-6xl">👕🧸🧢</div>
					</div>
				</motion.div>
			</section>
			<section>
				<h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{[
						{ href: "/shop?type=tops", label: "Tops", emoji: "👕" },
						{ href: "/shop?type=bottoms", label: "Bottoms", emoji: "🩳" },
						{ href: "/shop?type=dresses", label: "Dresses", emoji: "👗" },
						{ href: "/shop?type=accessories", label: "Accessories", emoji: "🧢" },
					].map((c) => (
						<Link key={c.href} href={c.href} className="card p-6 hover:shadow-md transition-shadow">
							<div className="text-4xl">{c.emoji}</div>
							<div className="mt-2 font-semibold">{c.label}</div>
						</Link>
					))}
				</div>
			</section>
		</div>
	);
}