"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import clsx from "clsx";
import { useSession, signOut } from "next-auth/react";

const navItems = [
	{ href: "/", label: "Home" },
	{ href: "/shop", label: "Shop" },
	{ href: "/about", label: "About Us" },
	{ href: "/contact", label: "Contact" },
];

export default function Navbar() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const itemCount = useCartStore((s) => s.items.reduce((n, it) => n + it.quantity, 0));
	const { data: session } = useSession();

	return (
		<header className="border-b border-gray-100 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
			<div className="container-padded h-16 flex items-center justify-between">
				<Link href="/" className="flex items-center gap-2">
					<span className="inline-block w-8 h-8 rounded-xl bg-brand-pink" />
					<span className="text-xl font-extrabold tracking-tight text-brand-purple">HNH kiddies</span>
				</Link>
				<nav className="hidden md:flex items-center gap-6">
					{navItems.map((it) => (
						<Link
							key={it.href}
							href={it.href}
							className={clsx(
								"text-sm font-semibold hover:text-brand-blue",
								pathname === it.href && "text-brand-blue"
							)}
						>
							{it.label}
						</Link>
					))}
				</nav>
				<div className="flex items-center gap-3">
					{session?.user ? (
						<div className="hidden md:flex items-center gap-3">
							<Link href="/profile" className="text-sm font-semibold hover:text-brand-blue">Profile</Link>
							<button onClick={() => signOut({ callbackUrl: "/" })} className="text-sm">Logout</button>
						</div>
					) : (
						<div className="hidden md:flex items-center gap-3">
							<Link href="/login" className="text-sm font-semibold hover:text-brand-blue">Login</Link>
							<Link href="/register" className="btn btn-outline px-3 py-1.5">Sign Up</Link>
						</div>
					)}
					<Link href="/cart" className="relative inline-flex">
						<ShoppingCart className="h-6 w-6" />
						{itemCount > 0 && (
							<span className="absolute -top-2 -right-2 text-xs bg-brand-yellow text-black rounded-full h-5 w-5 grid place-content-center">
								{itemCount}
							</span>
						)}
					</Link>
					<button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
						<Menu className="h-6 w-6" />
					</button>
				</div>
			</div>
			{open && (
				<div className="md:hidden border-t border-gray-100 bg-white">
					<div className="container-padded py-3 flex flex-col gap-3">
						{navItems.map((it) => (
							<Link key={it.href} href={it.href} className="py-2 text-sm font-semibold" onClick={() => setOpen(false)}>
								{it.label}
							</Link>
						))}
						{session?.user ? (
							<>
								<Link href="/profile" className="py-2 text-sm font-semibold" onClick={() => setOpen(false)}>Profile</Link>
								<button className="text-left py-2 text-sm font-semibold" onClick={() => { setOpen(false); signOut({ callbackUrl: "/" }); }}>Logout</button>
							</>
						) : (
							<>
								<Link href="/login" className="py-2 text-sm font-semibold" onClick={() => setOpen(false)}>Login</Link>
								<Link href="/register" className="py-2 text-sm font-semibold" onClick={() => setOpen(false)}>Sign Up</Link>
							</>
						)}
					</div>
				</div>
			)}
		</header>
	);
}