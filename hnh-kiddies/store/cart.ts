import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
	id: string;
	title: string;
	price: number;
	imageUrl?: string;
	size?: string;
	quantity: number;
};

type CartState = {
	items: CartItem[];
	addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
	removeItem: (id: string, size?: string) => void;
	updateQuantity: (id: string, size: string | undefined, quantity: number) => void;
	clear: () => void;
	subtotal: () => number;
};

export const useCartStore = create<CartState>()(
	persist(
		(set, get) => ({
			items: [],
			addItem: (item, qty = 1) => {
				const keyMatch = (it: CartItem) => it.id === item.id && it.size === item.size;
				const existing = get().items.find(keyMatch);
				if (existing) {
					set({
						items: get().items.map((it) => (keyMatch(it) ? { ...it, quantity: it.quantity + qty } : it)),
					});
				} else {
					set({ items: [...get().items, { ...item, quantity: qty }] });
				}
			},
			removeItem: (id, size) => set({ items: get().items.filter((it) => !(it.id === id && it.size === size)) }),
			updateQuantity: (id, size, quantity) =>
				set({ items: get().items.map((it) => (it.id === id && it.size === size ? { ...it, quantity } : it)) }),
			clear: () => set({ items: [] }),
			subtotal: () => get().items.reduce((sum, it) => sum + it.price * it.quantity, 0),
		}),
		{ name: "hnh-kiddies-cart" }
	)
);