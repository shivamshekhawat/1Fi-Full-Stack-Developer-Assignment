export interface Variant {
  id: string
  storage: string
  ram: string
  price: number
}

export interface EmiPlan {
  id: string
  months: number
  isPopular?: boolean
}

export interface Product {
  id: string
  name: string
  slug: string
  category: string
  emoji: string
  image: string
  description: string
  variants: Variant[]
  emiPlans: EmiPlan[]
  interestRate: number
}
