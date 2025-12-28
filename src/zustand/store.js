import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStore = create(
  persist(
    (set) => ({
      cart: [],

      addToCart: (product) =>
        set((state) => ({ cart: [...state.cart, product] })),

      removeFromCart: (indexToRemove) =>
        set((state) => ({
          cart: state.cart.filter((_, index) => index !== indexToRemove),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart-storage", // unique name in localStorage
    }
  )
);

export default useStore;
