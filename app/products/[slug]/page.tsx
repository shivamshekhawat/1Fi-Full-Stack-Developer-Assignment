"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { products } from "@/lib/mock-data"
import { VariantSelector } from "@/components/variant-selector"
import { EmiPlanSelector } from "@/components/emi-plan-selector"
import type { Product } from "@/lib/types"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/lib/cart-store"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </main>
    )
  }

  return <ProductPageClient product={product} />
}

function ProductPageClient({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0])
  const [selectedPlan, setSelectedPlan] = useState(product.emiPlans[0])
  const { addItem } = useCartStore()
  const router = useRouter()

  const monthlyPayment = (selectedVariant.price * (1 + product.interestRate / 100)) / selectedPlan.months

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      variantId: selectedVariant.id,
      variantName: selectedVariant.storage,
      price: selectedVariant.price,
      planMonths: selectedPlan.months,
      interestRate: product.interestRate,
    })
    router.push("/cart")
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={500}
                height={500}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-muted-foreground text-sm">{product.description}</p>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              <Badge className="mb-4">{product.category}</Badge>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            <VariantSelector
              variants={product.variants}
              selectedVariant={selectedVariant}
              onSelect={setSelectedVariant}
            />

            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-muted-foreground">Selected Price</span>
                <span className="text-3xl font-bold">₹{selectedVariant.price.toLocaleString()}</span>
              </div>
              <p className="text-xs text-muted-foreground">Includes all taxes and charges</p>
            </Card>

            <EmiPlanSelector
              plans={product.emiPlans}
              selectedPlan={selectedPlan}
              onSelect={setSelectedPlan}
              price={selectedVariant.price}
              interestRate={product.interestRate}
            />

            <Card className="p-6 border-2 border-primary">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-muted-foreground">Monthly Payment</span>
                <span className="text-4xl font-bold text-primary">
                  ₹{monthlyPayment.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                for {selectedPlan.months} months @ {product.interestRate}% interest
              </p>
              <Button className="w-full" size="lg" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
