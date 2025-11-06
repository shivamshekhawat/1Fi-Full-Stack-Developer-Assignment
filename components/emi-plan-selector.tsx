"use client"
import { Badge } from "@/components/ui/badge"
import type { EmiPlan } from "@/lib/types"

interface EmiPlanSelectorProps {
  plans: EmiPlan[]
  selectedPlan: EmiPlan
  onSelect: (plan: EmiPlan) => void
  price: number
  interestRate: number
}

export function EmiPlanSelector({ plans, selectedPlan, onSelect, price, interestRate }: EmiPlanSelectorProps) {
  const calculateMonthlyPayment = (months: number) => {
    return (price * (1 + interestRate / 100)) / months
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Select EMI Plan</h3>
      <div className="grid grid-cols-1 gap-3">
        {plans.map((plan) => {
          const monthlyPayment = calculateMonthlyPayment(plan.months)
          const totalPayment = monthlyPayment * plan.months

          return (
            <button
              key={plan.id}
              onClick={() => onSelect(plan)}
              className={`p-4 rounded-lg border-2 transition text-left ${
                selectedPlan.id === plan.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-semibold">{plan.months} Months</div>
                  <div className="text-sm text-muted-foreground">
                    ₹{monthlyPayment.toLocaleString("en-IN", { maximumFractionDigits: 0 })} per month
                  </div>
                </div>
                {plan.isPopular && <Badge className="bg-primary/80">Most Popular</Badge>}
              </div>
              <div className="text-xs text-muted-foreground">
                Total: ₹{totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
