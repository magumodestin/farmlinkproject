import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { supabase } from '../supabaseClient.js'
import { useAuth } from './auth.jsx'
import { useToast } from './toast.jsx'

// Saved products: localStorage first (instant), synced to the Supabase `saved_products` table.
const WishlistContext = createContext(null)
const TABLE = 'saved_products'

export const productKey = (id) => 'id:' + id

export function WishlistProvider({ children }) {
  const { user } = useAuth()
  const showToast = useToast()
  const [saved, setSaved] = useState([])
  const userId = user?.id
  const loadedFor = useRef(null)

  useEffect(() => {
    if (!userId || loadedFor.current === userId) return
    loadedFor.current = userId
    try {
      const raw = JSON.parse(localStorage.getItem('farmlinkSaved_' + userId) || '[]')
      if (Array.isArray(raw)) setSaved(raw)
    } catch {
      /* ignore */
    }
    supabase
      .from(TABLE)
      .select('product_key, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error || !data) return
        setSaved(data.map((r) => r.product_key))
      })
  }, [userId])

  useEffect(() => {
    if (!userId) return
    try {
      localStorage.setItem('farmlinkSaved_' + userId, JSON.stringify(saved))
    } catch {
      /* ignore */
    }
  }, [saved, userId])

  const isSaved = useCallback((id) => saved.includes(productKey(id)), [saved])

  const toggle = useCallback(
    async (id) => {
      if (!userId) {
        showToast('Log in to save products', 'info')
        return
      }
      const key = productKey(id)
      const on = !saved.includes(key)
      setSaved((s) => (on ? [key, ...s] : s.filter((k) => k !== key)))
      if (on) showToast('Saved ♥')
      try {
        const { error } = on
          ? await supabase
              .from(TABLE)
              .upsert({ user_id: userId, product_key: key }, { onConflict: 'user_id,product_key', ignoreDuplicates: true })
          : await supabase.from(TABLE).delete().eq('user_id', userId).eq('product_key', key)
        if (error) throw error
      } catch (err) {
        setSaved((s) => (on ? s.filter((k) => k !== key) : [key, ...s]))
        showToast('Could not save: ' + String(err?.message || err).slice(0, 90), 'error')
      }
    },
    [saved, userId, showToast],
  )

  return <WishlistContext.Provider value={{ saved, isSaved, toggle }}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
