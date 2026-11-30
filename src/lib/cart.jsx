import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Same storage key as the original home.js, so the cart is shared with the legacy Browse page.
const KEY = 'farmlinkCart'
const CartContext = createContext(null)

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)
  const [modal, setModal] = useState(null) // 'cart' | 'payment' | 'driver' | 'tracker' | null

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = useCallback((product) => {
    setCart((c) => {
      const existing = c.find((x) => x.id === product.id)
      if (existing) return c.map((x) => (x.id === product.id ? { ...x, qty: x.qty + 1 } : x))
      return [...c, { ...product, qty: 1 }]
    })
    setModal('cart')
  }, [])

  const changeQty = useCallback((id, delta) => {
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x)).filter((x) => x.qty > 0))
  }, [])

  const removeItems = useCallback((items) => {
    const ids = new Set(items.map((i) => i.id))
    setCart((c) => c.filter((i) => !ids.has(i.id)))
  }, [])

  const count = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart])
  const total = useMemo(() => cart.reduce((n, i) => n + i.price * i.qty, 0), [cart])

  return (
    <CartContext.Provider value={{ cart, count, total, addToCart, changeQty, removeItems, modal, setModal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
