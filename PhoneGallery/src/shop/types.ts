export type ScreenName = 'home' | 'catalog' | 'product' | 'cart' | 'checkout'

export type Screen =
  | { name: 'home' }
  | { name: 'catalog'; category?: string }
  | { name: 'product'; id: string }
  | { name: 'cart' }
  | { name: 'checkout' }

export interface Product {
  id: string
  name: string
  tagline: string
  price: number
  compareAt?: number
  rating: number
  reviews: number
  colors: string[]
  sizes: string[]
  category: 'Trail' | 'Urban' | 'Sport' | 'Kids'
  /** CSS gradient for the bottle body, e.g. 'linear-gradient(180deg,#67e8f9,#0e7490)' */
  gradient: string
  /** Cap / accent color */
  accent: string
  blurb: string
}

export interface CartItem {
  productId: string
  color: string
  size: string
  qty: number
}

export interface ShopNav {
  go: (screen: Screen) => void
}
