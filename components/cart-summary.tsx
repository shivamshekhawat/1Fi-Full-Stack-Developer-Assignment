import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface CartSummaryProps {
  totalPrice: number
  totalMonthly: number
  itemCount: number
}

export function CartSummary({ totalPrice, totalMonthly, itemCount }: CartSummaryProps) {
  return (
    <Card className="p-6 h-fit sticky top-4">
      <h2 className="text-xl font-bold mb-6">Order Summary</h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Items</span>
          <Badge variant="secondary">{itemCount}</Badge>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold">₹{totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Processing Fee</span>
          <span className="font-semibold">Free</span>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between items-center text-lg">
          <span className="font-semibold">Total Amount</span>
          <span className="font-bold text-primary">₹{totalPrice.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-muted-foreground">Monthly Payment</span>
          <span className="font-bold text-primary text-lg">
            ₹{totalMonthly.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">Across all selected EMI plans</p>
      </div>

      <Link href="/checkout">
        <Button className="w-full" size="lg">
          Proceed to Checkout
        </Button>
      </Link>
    </Card>
  )
}
