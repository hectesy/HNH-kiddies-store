"use client";

import { useState } from "react";

export default function ContactPage() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [sent, setSent] = useState(false);

	return (
		<div className="max-w-xl">
			<h1 className="text-2xl font-bold mb-4">Contact Us</h1>
			{sent ? (
				<div className="card p-4">Thanks! We&apos;ll get back to you soon.</div>
			) : (
				<form className="space-y-3" onSubmit={(e)=>{ e.preventDefault(); setSent(true); }}>
					<input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full border rounded-xl px-3 py-2" />
					<input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full border rounded-xl px-3 py-2" />
					<textarea value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Message" className="w-full border rounded-xl px-3 py-2" rows={5} />
					<button className="btn btn-primary px-4 py-2">Send</button>
				</form>
			)}
		</div>
	);
}