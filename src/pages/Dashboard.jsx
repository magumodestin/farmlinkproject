import { useEffect, useMemo, useState } from 'react'
import { Container, Button, Card, Form, Alert } from 'react-bootstrap'
import SiteNavbar from '../components/SiteNavbar.jsx'
import Footer from '../components/Footer.jsx'
import FeatureDock from '../components/FeatureDock.jsx'
import ProductFilters from '../components/ProductFilters.jsx'
import { ProductCard, LivestockCard } from '../components/Cards.jsx'
import { CartModal, PaymentModal, DriverModal, TrackerModal } from '../components/CommerceModals.jsx'
import { HowItWorks, ForFarmers, ForBuyers, About, Contact } from '../components/Sections.jsx'
import { useAuth } from '../lib/auth.jsx'
import AuthLoading from '../components/AuthLoading.jsx'
import { useCatalog } from '../lib/catalog.jsx'
import { useWishlist, productKey } from '../lib/wishlist.jsx'
import { useToast } from '../lib/toast.jsx'
import { applyFilters, defaultFilters, CATEGORIES, BROWSE_CATEGORIES, SPECIES } from '../lib/filters.js'

const PAGES = ['home', 'browse', 'saved', 'livestock', 'farmers', 'buyers', 'how', 'about', 'contact']
const pageFromHash = () => {
  const h = window.location.hash.replace('#', '')
  return PAGES.includes(h) ? h : 'home'
}

const Grid = ({ children }) => <div className="product-grid">{children}</div>

export default function Dashboard() {
  const { user, loading, offline, refresh } = useAuth()
  const { products, livestock } = useCatalog()
  const { saved } = useWishlist()
  const showToast = useToast()

  const [page, setPage] = useState(pageFromHash)
  const [filters, setFilters] = useState(defaultFilters)
  const [category, setCategory] = useState('All')
  const [species, setSpecies] = useState('All')
  const [query, setQuery] = useState('')

  // Same guards as the original dashboard.js
  useEffect(() => {
    if (loading) return
    if (!user) { if (!offline) window.location.replace('/login_register.html') }
    else if (user.role === 'admin') window.location.replace('/admin.html')
    else if (user.role === 'driver') window.location.replace('/driver-dashboard.html')
  }, [loading, user, offline])

  useEffect(() => {
    const onHash = () => setPage(pageFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (p) => {
    setPage(p)
    window.history.replaceState(null, '', p === 'home' ? window.location.pathname : '#' + p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const q = query.toLowerCase().trim()
  const productMatches = useMemo(
    () => (q ? products.filter((p) => (p.name + p.category + p.location).toLowerCase().includes(q)) : products),
    [q, products],
  )
  const animalMatches = useMemo(
    () => (q ? livestock.filter((a) => (a.title + a.species + a.breed + a.location).toLowerCase().includes(q)) : livestock),
    [q, livestock],
  )

  // Searching jumps to Browse (or Livestock when only animals match) — as in the original.
  const onSearch = (value) => {
    setQuery(value)
    const s = value.toLowerCase().trim()
    if (!s) return
    const hasP = products.some((p) => (p.name + p.category + p.location).toLowerCase().includes(s))
    const hasA = livestock.some((a) => (a.title + a.species + a.breed + a.location).toLowerCase().includes(s))
    go(!hasP && hasA ? 'livestock' : 'browse')
  }

  const homeProducts = useMemo(() => applyFilters(products, filters), [products, filters])
  const browseProducts = useMemo(
    () => (category === 'All' ? productMatches : productMatches.filter((p) => p.category === category)),
    [category, productMatches],
  )
  const savedProducts = useMemo(() => saved.map((k) => products.find((p) => productKey(p.id) === k)).filter(Boolean), [saved, products])
  const animals = useMemo(() => (species === 'All' ? animalMatches : animalMatches.filter((a) => a.species === species)), [species, animalMatches])

  const countFor = (cat) => (cat === 'Livestock' ? livestock.length : products.filter((p) => p.category === cat).length)
  const enquire = (a) =>
    showToast(`Enquiry started for ${a.title}. A verified seller can confirm availability, health/identification records, collection and suitable transport.`, 'info')

  // Like the live website: nothing is shown until the server has answered (or we are told we are offline).
  if (loading || !user || user._baseOnly) {
    return <AuthLoading offline={offline} onRetry={refresh} />
  }

  const pages = [
    { key: 'home', label: 'Home' },
    { key: 'browse', label: 'Browse Products' },
    { key: 'saved', label: 'Saved', badge: saved.length },
    { key: 'farmers', label: 'For Farmers' },
    { key: 'buyers', label: 'For Buyers' },
    { key: 'how', label: 'How It Works' },
    { key: 'about', label: 'About Us' },
    { key: 'contact', label: 'Contact Us' },
  ]

  return (
    <div className="d-flex flex-column min-vh-100 old-ui">
      <SiteNavbar
        brandHref="/home.html"
        pages={pages}
        activePage={page}
        onPage={go}
        search={{ value: query, onChange: onSearch }}
        menuLinks={[
          { href: '#home', label: 'Home' },
          { href: '/browse-Product.html', label: 'Browse Products' },
          { href: '/categories.html', label: 'Categories' },
        ]}
      />

      {offline && (
        <Alert variant="warning" className="mb-0 rounded-0 text-center py-2">
          You're offline, or your connection is very slow. Please check your internet connection.{' '}
          <Button size="sm" variant="link" className="p-0 align-baseline" onClick={refresh}>Try again</Button>
        </Alert>
      )}
      <main className="flex-grow-1">
        {page === 'home' && (
          <Container className="py-4">
            <div className="ol-section-header">
              <h2>Shop by Category</h2>
              <a href="/categories.html" className="ol-view-all">View all categories</a>
            </div>
            <div className="ol-cat-grid">
              {CATEGORIES.map(([name, img, emoji]) => (
                <div
                  key={name}
                  className="ol-cat"
                  role="button"
                  tabIndex={0}
                  onClick={() => { if (name === 'Livestock') go('livestock'); else { setCategory(name); go('browse') } }}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') e.currentTarget.click() }}
                >
                  <img src={img} alt={name} />
                  <span className="ol-cat-icon">{emoji}</span>
                  <p>{name}<span className="ol-cat-count">{countFor(name)} item{countFor(name) === 1 ? '' : 's'}</span></p>
                </div>
              ))}
            </div>

            <div className="ol-section-header" style={{ marginTop: 40 }}>
              <h2>Fresh Picks Near You</h2>
              <a href="#browse" className="ol-view-all" onClick={(e) => { e.preventDefault(); setCategory('All'); go('browse') }}>View all</a>
            </div>
            <div className="ol-filter-row">
              <ProductFilters state={filters} setState={setFilters} />
              <div className="ol-location">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#e53935" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle fill="#fff" cx="12" cy="9" r="3" /></svg>
                <span>Showing products near Pretoria, Gauteng</span>
              </div>
            </div>
            {homeProducts.length ? (
              <Grid>{homeProducts.map((p) => <ProductCard key={p.id} p={p} />)}</Grid>
            ) : (
              <p className="text-center text-muted py-5">No products match those filters — try clearing a few.</p>
            )}
          </Container>
        )}

        {page === 'browse' && (
          <Container className="py-4">
            <a href="/categories.html">← All categories</a>
            <h2 className="h4 my-3">{category === 'All' ? 'Browse Products' : category}</h2>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {['All', ...BROWSE_CATEGORIES].map((c) => (
                <Button key={c} size="sm" variant={category === c ? 'success' : 'outline-success'} onClick={() => setCategory(c)}>{c}</Button>
              ))}
              <Button size="sm" variant="outline-success" onClick={() => go('livestock')}>Livestock</Button>
            </div>
            {browseProducts.length ? (
              <Grid>{browseProducts.map((p) => <ProductCard key={p.id} p={p} />)}</Grid>
            ) : (
              <p className="text-center text-muted py-5">No products in this category yet — check back soon!</p>
            )}
          </Container>
        )}

        {page === 'saved' && (
          <Container className="py-4">
            <div className="d-flex align-items-baseline gap-3 mb-4">
              <h2 className="h4 mb-0">❤️ Saved Products</h2>
              <span className="text-muted">{savedProducts.length ? `${savedProducts.length} saved` : ''}</span>
            </div>
            {savedProducts.length ? (
              <Grid>{savedProducts.map((p) => <ProductCard key={p.id} p={p} />)}</Grid>
            ) : (
              <div className="text-center py-5">
                <div className="display-4">🤍</div>
                <h3 className="h5">No saved products yet</h3>
                <p className="text-muted">Tap the heart on any product to save it here for later.</p>
                <Button className="btn-fl" onClick={() => go('browse')}>Browse products</Button>
              </div>
            )}
          </Container>
        )}

        {page === 'livestock' && (
          <Container className="py-4">
            <div className="text-center mb-4">
              <h1 className="h3">🐄 Live Livestock Marketplace</h1>
              <p className="text-muted">Buy and enquire about cattle, sheep, goats, pigs, poultry, horses and other farm animals from verified sellers.</p>
            </div>
            <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
              {SPECIES.map((s) => (
                <Button key={s} size="sm" variant={species === s ? 'success' : 'outline-success'} onClick={() => setSpecies(s)}>
                  {s === 'All' ? 'All' : s === 'Goat' ? 'Goats' : s === 'Pig' ? 'Pigs' : s + 's'}
                </Button>
              ))}
            </div>
            {animals.length ? (
              <Grid>{animals.map((a) => <LivestockCard key={a.id} a={a} onEnquire={enquire} />)}</Grid>
            ) : (
              <p className="text-center text-muted py-5">No livestock listings available.</p>
            )}
          </Container>
        )}

        {page === 'farmers' && <ForFarmers icons />}
        {page === 'buyers' && <ForBuyers icons />}
        {page === 'how' && <HowItWorks icons />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
      </main>

      <Footer />
      <FeatureDock />
      <CartModal />
      <PaymentModal />
      <DriverModal />
      <TrackerModal />
    </div>
  )
}
