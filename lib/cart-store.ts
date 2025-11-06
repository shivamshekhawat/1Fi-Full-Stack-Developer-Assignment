import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface CartItem {
  productId: string
  productName: string
  variantId: string
  variantName: string
  price: number
  planMonths: number
  interestRate: number
}

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string, variantId: string, planMonths: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalMonthlyPayment: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),
      removeItem: (productId, variantId, planMonths) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId && i.planMonths === planMonths),
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        const items = get().items
        return items.reduce((sum, item) => sum + item.price, 0)
      },
      getTotalMonthlyPayment: () => {
        const items = get().items
        return items.reduce((sum, item) => {
          const total = item.price * (1 + item.interestRate / 100)
          return sum + total / item.planMonths
        }, 0)
      },
    }),
    {
      name: "cart-store",
    },
  ),
)
