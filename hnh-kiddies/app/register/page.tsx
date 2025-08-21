"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const router = useRouter();

	return (
		<div className="max-w-sm mx-auto">
			<h1 className="text-2xl font-bold mb-4">Create Account</h1>
			{error && <div className="mb-3 text-red-600 text-sm">{error}</div>}
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					try {
						await axios.post("/api/register", { name, email, password });
						await signIn("credentials", { email, password, redirect: false });
						router.push("/profile");
					} catch (err: any) {
						setError(err?.response?.data?.error || "Registration failed");
					}
				}}
				className="space-y-3"
			>
				<input className="w-full border rounded-xl px-3 py-2" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
				<input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
				<input className="w-full border rounded-xl px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
				<button className="btn btn-primary px-4 py-2 w-full">Create Account</button>
			</form>
		</div>
	);
}