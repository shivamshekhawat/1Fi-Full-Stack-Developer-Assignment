import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { CartItem } from "@/lib/cart-store"

interface CheckoutSummaryProps {
  items: CartItem[]
}

export function CheckoutSummary({ items }: CheckoutSummaryProps) {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0)
  const totalMonthly = items.reduce((sum, item) => {
    const total = item.price * (1 + item.interestRate / 100)
    return sum + total / item.planMonths
  }, 0)

  return (
    <Card className="p-6 h-fit sticky top-4">
      <h2 className="text-xl font-bold mb-6">Order Details</h2>

      <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
        {items.map((item, index) => (
          <div key={index} className="text-sm border-b border-border pb-3 last:border-0">
            <p className="font-semibold text-sm mb-1">{item.productName}</p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>{item.variantName}</p>
              <p>
                {item.planMonths} months @ {item.interestRate}% interest
              </p>
            </div>
            <p className="font-bold mt-2 text-primary">₹{item.price.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>₹{totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Taxes & Charges</span>
          <span>Included</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Delivery</span>
          <Badge variant="secondary">Free</Badge>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-bold text-lg text-primary">₹{totalPrice.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
        <p className="text-xs text-muted-foreground mb-1">Monthly EMI Commitment</p>
        <p className="font-bold text-lg text-primary">
          ₹{totalMonthly.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </p>
        <p className="text-xs text-muted-foreground mt-2">Starting next month for selected periods</p>
      </div>
    </Card>
  )
}
