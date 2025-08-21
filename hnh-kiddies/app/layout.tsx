import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/app/providers";

const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" });

export const metadata: Metadata = {
	title: {
		default: "HNH kiddies",
		template: "%s • HNH kiddies",
	},
	description: "Vibrant kids' fashion store – playful styles for every adventure.",
	icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className={quicksand.variable}>
			<body className="min-h-screen flex flex-col">
				<Providers>
					<Navbar />
					<main className="flex-1 container-padded py-6 sm:py-10">{children}</main>
					<Footer />
				</Providers>
			</body>
		</html>
	);
}