"use client"

import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Product } from "@/lib/types"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const minPrice = Math.min(...product.variants.map((v) => v.price))
  const maxPrice = Math.max(...product.variants.map((v) => v.price))

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all hover:scale-105">
      <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center p-6 overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          width={400}
          height={400}
          className="w-full h-full object-cover"
          unoptimized
        />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{product.description}</p>

        <div className="mb-4">
          <Badge variant="secondary" className="mb-3">
            {product.variants.length} variants
          </Badge>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold">₹{minPrice.toLocaleString()}</span>
            {minPrice !== maxPrice && (
              <span className="text-sm text-muted-foreground">- ₹{maxPrice.toLocaleString()}</span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Starting from</p>
        </div>

        <Link href={`/products/${product.slug}`}>
          <Button className="w-full" variant="default">
            View Plans
          </Button>
        </Link>
      </div>
    </Card>
  )
}
