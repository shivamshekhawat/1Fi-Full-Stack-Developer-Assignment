"use client"
import type { Variant } from "@/lib/types"

interface VariantSelectorProps {
  variants: Variant[]
  selectedVariant: Variant
  onSelect: (variant: Variant) => void
}

export function VariantSelector({ variants, selectedVariant, onSelect }: VariantSelectorProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Choose Storage Option</h3>
      <div className="grid grid-cols-2 gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onSelect(variant)}
            className={`p-4 rounded-lg border-2 transition text-center ${
              selectedVariant.id === variant.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="font-semibold mb-1">{variant.storage}</div>
            <div className="text-sm text-muted-foreground mb-2">RAM: {variant.ram}</div>
            <div className="font-bold text-primary">₹{variant.price.toLocaleString()}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
