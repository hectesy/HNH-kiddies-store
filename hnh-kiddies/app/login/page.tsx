"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const router = useRouter();

	return (
		<div className="max-w-sm mx-auto">
			<h1 className="text-2xl font-bold mb-4">Login</h1>
			{error && <div className="mb-3 text-red-600 text-sm">{error}</div>}
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					const res = await signIn("credentials", { email, password, redirect: false });
					if (res?.error) setError("Invalid credentials");
					else router.push("/profile");
				}}
				className="space-y-3"
			>
				<input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
				<input className="w-full border rounded-xl px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
				<button className="btn btn-primary px-4 py-2 w-full">Sign In</button>
			</form>
		</div>
	);
}