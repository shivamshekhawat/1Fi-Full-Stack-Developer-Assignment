"use client"

import Link from "next/link"
import { ShoppingCart, Trash2, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCartStore } from "@/lib/cart-store"
import { CartSummary } from "@/components/cart-summary"

export default function CartPage() {
  const { items, removeItem, clearCart, getTotalPrice, getTotalMonthlyPayment } = useCartStore()

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <ChevronLeft className="w-5 h-5" />
              <span>Back to Products</span>
            </Link>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h1 className="text-3xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Start shopping to add items to your cart</p>
          <Link href="/">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
            <ChevronLeft className="w-5 h-5" />
            <span>Back to Products</span>
          </Link>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{item.productName}</h3>
                      <p className="text-sm text-muted-foreground">{item.variantName}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.variantId, item.planMonths)}
                      className="text-destructive hover:opacity-70 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Price</p>
                      <p className="font-semibold">₹{item.price.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">EMI Period</p>
                      <p className="font-semibold">{item.planMonths} months</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Interest Rate</p>
                      <p className="font-semibold">{item.interestRate}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Monthly</p>
                      <p className="font-semibold text-primary">
                        ₹
                        {((item.price * (1 + item.interestRate / 100)) / item.planMonths).toLocaleString("en-IN", {
                          maximumFractionDigits: 0,
                        })}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Button variant="outline" onClick={clearCart} className="mt-6 w-full bg-transparent">
              Clear Cart
            </Button>
          </div>

          <CartSummary totalPrice={getTotalPrice()} totalMonthly={getTotalMonthlyPayment()} itemCount={items.length} />
        </div>
      </section>
    </main>
  )
}
