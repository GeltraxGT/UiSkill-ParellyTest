import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { productById } from './data'
import type { CartItem } from './types'

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  add: (item: Omit<CartItem, 'qty'>, qty?: number) => void
  remove: (productId: string, color: string, size: string) => void
  setQty: (productId: string, color: string, size: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const add = useCallback((item: Omit<CartItem, 'qty'>, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex(
        (x) => x.productId === item.productId && x.color === item.color && x.size === item.size,
      )
      if (i >= 0) {
        const next = [...prev]
        next[i] = { ...next[i], qty: next[i].qty + qty }
        return next
      }
      return [...prev, { ...item, qty }]
    })
  }, [])

  const remove = useCallback((productId: string, color: string, size: string) => {
    setItems((prev) => prev.filter((x) => !(x.productId === productId && x.color === color && x.size === size)))
  }, [])

  const setQty = useCallback((productId: string, color: string, size: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((x) => !(x.productId === productId && x.color === color && x.size === size))
        : prev.map((x) =>
            x.productId === productId && x.color === color && x.size === size ? { ...x, qty } : x,
          ),
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, x) => n + x.qty, 0)
    const subtotal = items.reduce((n, x) => n + productById(x.productId).price * x.qty, 0)
    return { items, count, subtotal, add, remove, setQty, clear }
  }, [items, add, remove, setQty, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
