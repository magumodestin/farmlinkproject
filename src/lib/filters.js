// Ported 1:1 from home.js (defaultProductFilters / productMatchesFilters / renderHomeProducts sorting).
export const defaultFilters = () => ({
  sort: 'all',
  category: '',
  priceMin: null,
  priceMax: null,
  inStockOnly: false,
  discountsOnly: false,
  dietary: [],
  freshnessType: '',
  weightTier: '',
  delivery: [],
  location: '',
  packaging: '',
  allergensExclude: [],
  specialOffersOnly: false,
})

export function matchesFilters(p, f) {
  if (f.category && p.category !== f.category) return false
  if (f.priceMin != null && p.price < f.priceMin) return false
  if (f.priceMax != null && p.price > f.priceMax) return false
  if (f.inStockOnly && p.stock <= 0) return false
  if (f.discountsOnly && !p.onSale) return false
  if (f.dietary.length && !f.dietary.every((d) => (p.dietary || []).includes(d))) return false
  if (f.freshnessType && p.freshnessType !== f.freshnessType) return false
  if (f.weightTier && p.weightTier !== f.weightTier) return false
  if (f.delivery.length && !f.delivery.some((d) => (p.deliveryOptions || []).includes(d))) return false
  if (f.location && p.location !== f.location) return false
  if (f.packaging && p.packaging !== f.packaging) return false
  if (f.allergensExclude.length && f.allergensExclude.some((a) => (p.allergens || []).includes(a))) return false
  if (f.specialOffersOnly && !p.specialOffer) return false
  return true
}

export function activeFilterCount(s) {
  return (
    ['category', 'freshnessType', 'weightTier', 'location', 'packaging'].filter((k) => s[k]).length +
    (s.priceMin != null ? 1 : 0) +
    (s.priceMax != null ? 1 : 0) +
    (s.inStockOnly ? 1 : 0) +
    (s.discountsOnly ? 1 : 0) +
    (s.specialOffersOnly ? 1 : 0) +
    s.dietary.length +
    s.delivery.length +
    s.allergensExclude.length
  )
}

export function applyFilters(products, state) {
  const hasActive = Object.keys(state).some((k) => {
    if (k === 'sort') return false
    const v = state[k]
    return Array.isArray(v) ? v.length > 0 : v !== '' && v !== null && v !== false
  })
  const matching = products.filter((p) => matchesFilters(p, state))
  if (state.sort === 'cheapest') return [...matching].sort((a, b) => a.price - b.price)
  if (state.sort === 'closest') return [...matching].sort((a, b) => (a.distanceKm ?? 100) - (b.distanceKm ?? 100))
  if (state.sort === 'freshest') return [...matching].sort((a, b) => (a.freshDays ?? 99) - (b.freshDays ?? 99))
  if (hasActive) return matching
  // Show every product by default; badged items first.
  return [...matching].sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0))
}

export const CATEGORIES = [
  ['Vegetables', '/imgs/vegetable.jpg', '🥕'],
  ['Fruits', '/imgs/fruits.jpg', '🍎'],
  ['Grains & Cereals', '/imgs/maize.jpg', '🌾'],
  ['Eggs & Poultry', '/imgs/eggs.jpg', '🥚'],
  ['Meat & Poultry', '/imgs/livestock.jpg', '🍗'],
  ['Dairy', '/imgs/dairy.jpg', '🧀'],
  ['Herbs & Spices', '/imgs/herbs.jpg', '🌿'],
  ['Honey & Bee Products', '/imgs/honey.jpg', '🍯'],
  ['Nuts & Seeds', '/imgs/nuts&seeds.jpg', '🥜'],
  ['Plants & Seedlings', '/imgs/herbs.jpg', '🌱'],
  ['Farm Inputs', '/imgs/FarmInputs&Fertilizers.jpg', '🧪'],
  ['Animal Feed', '/imgs/livestock.jpg', '🐖'],
  ['Farm Goods', '/imgs/project.png', '🧺'],
  ['Flowers & Plants', '/imgs/fruits.jpg', '💐'],
  ['Farm Services', '/imgs/FarmInputs&Fertilizers.jpg', '🚜'],
  ['Farm Experiences', '/imgs/project.png', '🏡'],
  ['Livestock', '/imgs/livestock.jpg', '🐄'],
]
export const BROWSE_CATEGORIES = CATEGORIES.map(([name]) => name).filter((n) => n !== 'Livestock')
export const SPECIES = ['All', 'Cattle', 'Sheep', 'Goat', 'Pig', 'Poultry', 'Horse', 'Donkey', 'Rabbit']
export const LOCATIONS = [
  'Centurion, Gauteng', 'Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Local areas',
  'Midrand, Gauteng', 'Mpumalanga', 'North West', 'Northern Cape', 'Pretoria, Gauteng', 'Sandveld, Western Cape',
  'Soshanguve, Gauteng', 'Tshwane, Gauteng', 'Western Cape',
]
