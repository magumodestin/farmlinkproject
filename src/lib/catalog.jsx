import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient.js'
import {
  PRODUCTS,
  LIVESTOCK,
  productThumb,
  enrichProductFilters,
  LOCATION_DISTANCE_KM,
  PERISHABLE_CATEGORIES,
  hashId,
} from '../data/catalog.js'

function apiProductToCard(p) {
  const base = {
    id: 'db-p-' + p.id,
    name: p.name,
    price: Number(p.price),
    unit: p.unit || 'unit',
    category: p.category || 'Farm Goods',
    location: p.location || 'Location on request',
    stock: Number(p.stock || 0),
    image: p.image_url || productThumb({ id: p.id, name: p.name, category: p.category || 'Farm Goods' }),
    service: !!p.is_service && p.is_service !== '0',
    sellerName: p.seller_name || '',
    live: true,
  }
  // Give live listings the same filter fields as the demo catalogue so the filters never crash.
  const e = enrichProductFilters(base)
  const perishable = PERISHABLE_CATEGORIES.has(e.category)
  return {
    ...e,
    onSale: false,
    specialOffer: false,
    distanceKm: LOCATION_DISTANCE_KM[e.location] ?? 100,
    freshDays: (perishable ? 1 : 6) + (hashId(String(p.id)) % (perishable ? 5 : 20)),
  }
}

function apiLivestockToCard(l) {
  const unitMap = { per_animal: 'animal', per_kg: 'kg', lot: 'lot', contact_seller: 'enquiry' }
  return {
    id: 'db-l-' + l.id,
    species: l.species ? l.species[0].toUpperCase() + l.species.slice(1) : 'Other',
    breed: l.breed || '—',
    title: l.listing_title,
    price: Number(l.price || 0),
    unit: unitMap[l.price_type] || 'animal',
    location: l.location,
    age: l.age_months ? `${l.age_months} months` : 'Age on request',
    weight: l.weight_kg ? `${l.weight_kg} kg` : 'Weight on request',
    qty: Number(l.quantity || 1),
    image: l.image_url || `/imgs/animals/${(l.species || '').toLowerCase()}.svg`,
    sellerName: l.seller_name || '',
    live: true,
  }
}

async function fetchRows(table) {
  const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false })
  if (error) {
    console.warn('FarmLink: could not load ' + table + ':', error.message)
    return []
  }
  return data || []
}

// Demo catalogue + live seller listings from Supabase (live ones first, like the original).
export function useCatalog() {
  const [live, setLive] = useState({ products: [], livestock: [] })

  useEffect(() => {
    let cancelled = false
    Promise.all([fetchRows('products'), fetchRows('livestock')])
      .then(([p, l]) => {
        if (!cancelled) setLive({ products: p.map(apiProductToCard), livestock: l.map(apiLivestockToCard) })
      })
      .catch((e) => console.warn('FarmLink: live listings unavailable, showing demo catalogue only.', e))
    return () => {
      cancelled = true
    }
  }, [])

  return { products: [...live.products, ...PRODUCTS], livestock: [...live.livestock, ...LIVESTOCK] }
}
