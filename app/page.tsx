"use client"
import Link from "next/link"
import { ShoppingCart, Smartphone } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold">EMI Store</h1>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/15 to-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-primary/20 text-primary hover:bg-primary/30">NEW COLLECTION</Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
            Own Premium Phones With Flexible EMI
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Choose from flagship smartphones with EMI plans starting from 3 months. Zero down payment on selected
            models.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="#products">
              <Button size="lg">Shop Now</Button>
            </Link>
            <Link href="#faq">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="text-4xl mb-3">0%</div>
            <h3 className="font-bold mb-2">Zero Down Payment</h3>
            <p className="text-sm text-muted-foreground">Start your EMI without any upfront cost</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl mb-3">24mo</div>
            <h3 className="font-bold mb-2">Flexible Terms</h3>
            <p className="text-sm text-muted-foreground">Choose from 3 to 24 month payment plans</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl mb-3">∞</div>
            <h3 className="font-bold mb-2">Instant Approval</h3>
            <p className="text-sm text-muted-foreground">Get approved in minutes with minimal documentation</p>
          </Card>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-3xl font-bold mb-8">Featured Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-8">
        <h3 className="text-3xl font-bold mb-8">Frequently Asked Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h4 className="font-bold mb-2">How does EMI work?</h4>
            <p className="text-sm text-muted-foreground">
              Select your phone, choose an EMI plan, and pay in equal monthly installments. The interest rate varies by
              product.
            </p>
          </Card>
          <Card className="p-6">
            <h4 className="font-bold mb-2">What are the eligibility criteria?</h4>
            <p className="text-sm text-muted-foreground">
              You need to be 18+, have a valid ID, and pass our credit check. Most applicants get approved instantly.
            </p>
          </Card>
          <Card className="p-6">
            <h4 className="font-bold mb-2">Can I pay off early?</h4>
            <p className="text-sm text-muted-foreground">
              Yes, you can settle your EMI anytime. We provide a prepayment calculator to help you manage payments.
            </p>
          </Card>
          <Card className="p-6">
            <h4 className="font-bold mb-2">Is there a processing fee?</h4>
            <p className="text-sm text-muted-foreground">
              No hidden fees. The interest rate is transparent and shown upfront. All taxes are included in the price.
            </p>
          </Card>
        </div>
      </section>
    </main>
  )
}
