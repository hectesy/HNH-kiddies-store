import Link from "next/link";

export default function Footer() {
	return (
		<footer className="mt-8 border-t border-gray-100 bg-white">
			<div className="container-padded py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
				<div>
					<div className="flex items-center gap-2 mb-2">
						<span className="inline-block w-6 h-6 rounded-lg bg-brand-pink" />
						<span className="font-extrabold text-brand-purple">HNH kiddies</span>
					</div>
					<p className="text-gray-600">Playful fashion for happy little humans.</p>
				</div>
				<nav className="flex flex-col gap-2">
					<Link className="hover:text-brand-blue" href="/shop">Shop</Link>
					<Link className="hover:text-brand-blue" href="/about">About</Link>
					<Link className="hover:text-brand-blue" href="/contact">Contact</Link>
				</nav>
				<div className="text-gray-500">© {new Date().getFullYear()} HNH kiddies</div>
			</div>
		</footer>
	);
}