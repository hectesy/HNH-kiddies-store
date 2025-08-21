"use client";

import useSWR from "swr";
import axios from "axios";

export function useProducts(params: { q?: string; type?: string; gender?: string; age?: string }) {
	const query = new URLSearchParams();
	if (params.q) query.set("q", params.q);
	if (params.type) query.set("type", params.type);
	if (params.gender) query.set("gender", params.gender);
	if (params.age) query.set("age", params.age);
	const key = `/api/products${query.toString() ? `?${query.toString()}` : ""}`;
	return useSWR(key, async (url) => (await axios.get(url)).data);
}