import { useCallback, useEffect, useState } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert, Nav, Badge, Placeholder } from 'react-bootstrap'
import SiteNavbar from '../components/SiteNavbar.jsx'
import Footer from '../components/Footer.jsx'
import ImageField from '../components/ImageField.jsx'
import { openWhatsApp } from '../components/FeatureDock.jsx'
import { supabase } from '../supabaseClient.js'
import { useAuth } from '../lib/auth.jsx'
import AuthLoading from '../components/AuthLoading.jsx'
import { useToast } from '../lib/toast.jsx'
import { money } from '../lib/format.js'

const PRODUCT_CATEGORIES = [
  'Vegetables', 'Fruits', 'Grains & Cereals', 'Eggs & Poultry', 'Meat & Poultry', 'Dairy', 'Herbs & Spices',
  'Honey & Bee Products', 'Nuts & Seeds', 'Plants & Seedlings', 'Farm Inputs', 'Animal Feed', 'Flowers & Plants',
  'Farm Services', 'Farm Experiences', 'Farm Goods',
]
const SPECIES = ['cattle', 'sheep', 'goat', 'pig', 'poultry', 'horse', 'donkey', 'rabbit', 'other']

const emptyProduct = { name: '', category: 'Farm Goods', unit: '', price: '', stock: '', location: '', image: '', description: '', isService: false }
const emptyLivestock = {
  title: '', species: 'cattle', breed: '', sex: 'unknown', age: '', quantity: '1', weight: '', price: '', priceType: 'per_animal',
  location: '', image: '', health: '', vaccination: '', idRef: '', description: '', transport: false,
}

function normaliseStatus(user) {
  if (!Object.prototype.hasOwnProperty.call(user, 'verification_status')) return 'approved'
  const v = String(user.verification_status ?? '').trim().toLowerCase()
  if (['approved', 'verified', 'active'].includes(v)) return 'approved'
  if (v === 'rejected') return 'rejected'
  return 'pending'
}

async function resolveImage(value, userId) {
  if (!value) return null
  if (!value.startsWith('data:')) return value
  try {
    const blob = await (await fetch(value)).blob()
    const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
    const { error } = await supabase.storage.from('listing-images').upload(path, blob, { contentType: 'image/jpeg' })
    if (error) throw error
    return supabase.storage.from('listing-images').getPublicUrl(path).data.publicUrl
  } catch (err) {
    console.warn('Photo upload failed:', err.message || err)
    return value
  }
}

const Field = ({ label, hint, children, ...rest }) => (
  <Form.Group {...rest}>
    <Form.Label>{label} {hint && <small className="text-muted">{hint}</small>}</Form.Label>
    {children}
  </Form.Group>
)

function ProductForm({ user, disabled, disabledLabel, onDone }) {
  const showToast = useToast()
  const [f, setF] = useState(emptyProduct)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setMsg(null)
    const price = parseFloat(f.price)
    const stock = parseInt(f.stock, 10)
    if (!f.name.trim() || !f.unit.trim() || !f.location.trim() || isNaN(price) || price < 0 || isNaN(stock) || stock < 0) {
      return setMsg({ ok: false, text: 'Please fill in name, unit, location, price and stock correctly.' })
    }
    setBusy(true)
    try {
      const image_url = await resolveImage(f.image.trim(), user.id)
      const { error } = await supabase.from('products').insert({
        seller_id: user.id,
        name: f.name.trim(),
        price,
        stock,
        unit: f.unit.trim(),
        location: f.location.trim(),
        category: f.category,
        description: f.description.trim(),
        image_url,
        is_service: f.isService,
      })
      if (error) throw error
      setMsg({ ok: true, text: "Product listed! It's now visible on Browse Products." })
      showToast('Product listed successfully')
      setF(emptyProduct)
      onDone()
    } catch (err) {
      console.error('Create product failed:', err)
      setMsg({ ok: false, text: err.message || 'Could not list this product.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="shadow-sm"><Card.Body>
      <Form onSubmit={submit} noValidate>
        <h2 className="h5">Product or service details</h2>
        <p className="text-muted">Fresh produce, farm goods, inputs — or a service like tractor hire or a farm tour.</p>
        <Row className="g-3">
          <Col xs={12}><Field label="Product / service name"><Form.Control value={f.name} onChange={set('name')} required placeholder="e.g. Fresh Tomatoes" /></Field></Col>
          <Col md={6}><Field label="Category"><Form.Select value={f.category} onChange={set('category')}>
            {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c === 'Farm Goods' ? 'Farm Goods (other)' : c}</option>)}
          </Form.Select></Field></Col>
          <Col md={6}><Field label="Unit" hint="how it's sold"><Form.Control value={f.unit} onChange={set('unit')} required placeholder="kg, crate, tray, hour, person..." /></Field></Col>
          <Col md={6}><Field label="Price (R)"><Form.Control type="number" min="0" step="0.01" value={f.price} onChange={set('price')} required placeholder="0.00" /></Field></Col>
          <Col md={6}><Field label="Stock / quantity available"><Form.Control type="number" min="0" step="1" value={f.stock} onChange={set('stock')} required placeholder="e.g. 50" /></Field></Col>
          <Col md={6}><Field label="Location"><Form.Control value={f.location} onChange={set('location')} required placeholder="Town, Province" /></Field></Col>
          <Col md={6}><ImageField id="pImage" label="Image" value={f.image} onChange={(v) => setF((s) => ({ ...s, image: v }))} /></Col>
          <Col xs={12}><Field label="Description" hint="optional"><Form.Control as="textarea" rows={3} value={f.description} onChange={set('description')} placeholder="Freshness, harvest date, quality, delivery/pickup notes..." /></Field></Col>
          <Col xs={12}><Form.Check id="pIsService" type="checkbox" checked={f.isService} onChange={set('isService')} label="This is a service or experience, not a physical product (e.g. tractor hire, farm tour)" /></Col>
        </Row>
        <div className="d-flex align-items-center gap-3 mt-4 flex-wrap">
          <Button type="submit" className="btn-fl" disabled={busy || disabled} title={disabled ? disabledLabel : ''}>{busy ? 'Listing…' : 'List product'}</Button>
          {msg && <span className={msg.ok ? 'text-success' : 'text-danger'}>{msg.text}</span>}
        </div>
      </Form>
    </Card.Body></Card>
  )
}

function LivestockForm({ user, disabled, disabledLabel, onDone }) {
  const showToast = useToast()
  const [f, setF] = useState(emptyLivestock)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setMsg(null)
    const price = parseFloat(f.price)
    const quantity = parseInt(f.quantity, 10)
    if (!f.title.trim() || !f.location.trim() || isNaN(price) || price < 0 || isNaN(quantity) || quantity < 1) {
      return setMsg({ ok: false, text: 'Please fill in title, location, price and quantity correctly.' })
    }
    setBusy(true)
    try {
      const image_url = await resolveImage(f.image.trim(), user.id)
      const { error } = await supabase.from('livestock').insert({
        seller_id: user.id,
        listing_title: f.title.trim(),
        price,
        quantity,
        location: f.location.trim(),
        species: f.species,
        breed: f.breed.trim() || null,
        sex: f.sex,
        age_months: f.age ? parseInt(f.age, 10) : null,
        weight_kg: f.weight ? parseFloat(f.weight) : null,
        price_type: f.priceType,
        description: f.description.trim(),
        health_status: f.health.trim() || null,
        vaccination_status: f.vaccination.trim() || null,
        identification_reference: f.idRef.trim() || null,
        transport_available: f.transport,
        image_url,
      })
      if (error) throw error
      setMsg({ ok: true, text: "Livestock listed! It's now visible in the Livestock section." })
      showToast('Livestock listed successfully')
      setF(emptyLivestock)
      onDone()
    } catch (err) {
      console.error('Create livestock failed:', err)
      setMsg({ ok: false, text: err.message || 'Could not list this animal.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="shadow-sm"><Card.Body>
      <Form onSubmit={submit} noValidate>
        <h2 className="h5">Livestock listing details</h2>
        <p className="text-muted">For live animals. Buyers rely on accurate health, identification and transport details.</p>
        <Row className="g-3">
          <Col xs={12}><Field label="Listing title"><Form.Control value={f.title} onChange={set('title')} required placeholder="e.g. Bonsmara breeding cow" /></Field></Col>
          <Col md={6}><Field label="Species"><Form.Select value={f.species} onChange={set('species')}>
            {SPECIES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
          </Form.Select></Field></Col>
          <Col md={6}><Field label="Breed" hint="optional"><Form.Control value={f.breed} onChange={set('breed')} placeholder="e.g. Nguni, Boer Goat, Merino" /></Field></Col>
          <Col md={6}><Field label="Sex"><Form.Select value={f.sex} onChange={set('sex')}>
            <option value="unknown">Unknown</option><option value="male">Male</option><option value="female">Female</option><option value="mixed">Mixed</option>
          </Form.Select></Field></Col>
          <Col md={6}><Field label="Age (months)" hint="optional"><Form.Control type="number" min="0" step="1" value={f.age} onChange={set('age')} placeholder="e.g. 24" /></Field></Col>
          <Col md={6}><Field label="Quantity"><Form.Control type="number" min="1" step="1" value={f.quantity} onChange={set('quantity')} required /></Field></Col>
          <Col md={6}><Field label="Weight (kg)" hint="optional"><Form.Control type="number" min="0" step="0.1" value={f.weight} onChange={set('weight')} placeholder="e.g. 320" /></Field></Col>
          <Col md={6}><Field label="Price (R)"><Form.Control type="number" min="0" step="0.01" value={f.price} onChange={set('price')} required placeholder="0.00" /></Field></Col>
          <Col md={6}><Field label="Price type"><Form.Select value={f.priceType} onChange={set('priceType')}>
            <option value="per_animal">Per animal</option><option value="per_kg">Per kg</option><option value="lot">Whole lot</option><option value="contact_seller">Contact seller</option>
          </Form.Select></Field></Col>
          <Col md={6}><Field label="Location"><Form.Control value={f.location} onChange={set('location')} required placeholder="Town, Province" /></Field></Col>
          <Col md={6}><ImageField id="lImage" label="Image" value={f.image} onChange={(v) => setF((s) => ({ ...s, image: v }))} /></Col>
          <Col md={6}><Field label="Health status" hint="optional"><Form.Control value={f.health} onChange={set('health')} placeholder="e.g. Healthy, vet-checked" /></Field></Col>
          <Col md={6}><Field label="Vaccination status" hint="optional"><Form.Control value={f.vaccination} onChange={set('vaccination')} placeholder="e.g. Up to date" /></Field></Col>
          <Col xs={12}><Field label="Identification reference" hint="optional"><Form.Control value={f.idRef} onChange={set('idRef')} placeholder="Tag / brand / microchip number" /></Field></Col>
          <Col xs={12}><Field label="Description" hint="optional"><Form.Control as="textarea" rows={3} value={f.description} onChange={set('description')} placeholder="Temperament, lineage, collection/transport notes..." /></Field></Col>
          <Col xs={12}><Form.Check id="lTransport" type="checkbox" checked={f.transport} onChange={set('transport')} label="Transport can be arranged for this listing" /></Col>
        </Row>
        <div className="d-flex align-items-center gap-3 mt-4 flex-wrap">
          <Button type="submit" className="btn-fl" disabled={busy || disabled} title={disabled ? disabledLabel : ''}>{busy ? 'Listing…' : 'List livestock'}</Button>
          {msg && <span className={msg.ok ? 'text-success' : 'text-danger'}>{msg.text}</span>}
        </div>
      </Form>
    </Card.Body></Card>
  )
}

function MyListings({ user, reloadKey }) {
  const [state, setState] = useState({ loading: true, products: [], livestock: [], error: '' })

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: '' }))
    try {
      const [p, l] = await Promise.all([
        supabase.from('products').select('*').eq('seller_id', user.id).order('created_at', { ascending: false }),
        supabase.from('livestock').select('*').eq('seller_id', user.id).order('created_at', { ascending: false }),
      ])
      if (p.error) throw p.error
      if (l.error) throw l.error
      setState({ loading: false, products: p.data || [], livestock: l.data || [], error: '' })
    } catch (err) {
      console.error('Load listings failed:', err)
      setState({ loading: false, products: [], livestock: [], error: err.message || 'unknown error' })
    }
  }, [user.id])

  useEffect(() => { load() }, [load, reloadKey])

  const cards = [
    ...state.products.map((p) => ({ key: 'p' + p.id, kind: p.is_service ? 'Service' : 'Product', img: p.image_url, title: p.name, price: `${money(p.price)} / ${p.unit}`, meta: [`📍 ${p.location || '-'}`, `${p.category} · ${p.stock} in stock`, `Status: ${p.status || 'live'}`] })),
    ...state.livestock.map((l) => ({ key: 'l' + l.id, kind: 'Livestock', img: l.image_url, title: l.listing_title, price: `${money(l.price)} (${String(l.price_type || '').replace('_', ' ')})`, meta: [`📍 ${l.location}`, `${l.species} · qty ${l.quantity}`, `Status: ${l.status || 'live'}`] })),
  ]

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 mb-0">My listings</h2>
        <Button variant="outline-secondary" size="sm" onClick={load}>↻ Refresh</Button>
      </div>
      {state.loading ? (
        <Row xs={1} sm={2} lg={3} xl={4} className="g-3">
          {[0, 1, 2, 3].map((i) => (
            <Col key={i}><Card><Card.Body>
              <Placeholder animation="glow"><Placeholder xs={4} /><Placeholder xs={9} /><Placeholder xs={6} /><Placeholder xs={10} /></Placeholder>
            </Card.Body></Card></Col>
          ))}
        </Row>
      ) : state.error ? (
        <Alert variant="danger">Could not load your listings: {state.error}</Alert>
      ) : !cards.length ? (
        <p className="text-center text-muted py-5">You haven't listed anything yet - use the tabs above to add a product or a livestock listing.</p>
      ) : (
        <Row xs={1} sm={2} lg={3} xl={4} className="g-3">
          {cards.map((c) => (
            <Col key={c.key}>
              <Card className="h-100 shadow-sm">
                {c.img && <Card.Img variant="top" src={c.img} alt="" style={{ height: 120, objectFit: 'cover' }} />}
                <Card.Body>
                  <Badge bg="success-subtle" text="success-emphasis" className="mb-2">{c.kind}</Badge>
                  <Card.Title className="h6">{c.title}</Card.Title>
                  <div className="fw-bold text-success mb-1">{c.price}</div>
                  <div className="small text-muted">{c.meta.map((m) => <div key={m}>{m}</div>)}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </>
  )
}

export default function SellProduct() {
  const { user, loading, offline, refresh } = useAuth()
  const [tab, setTab] = useState('product')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (!loading && !user && !offline) window.location.replace('/login_register.html')
  }, [loading, user, offline])

  // The seller page needs the profile row (verification status), so it waits for it.
  if (loading || !user || user._baseOnly) {
    return <AuthLoading offline={offline} onRetry={refresh} />
  }

  const isSeller = user.role === 'seller'
  const status = isSeller ? normaliseStatus(user) : null
  const canSubmit = status === 'approved'
  const disabledLabel = status === 'rejected' ? 'Verification rejected - contact support' : 'Awaiting verification approval'

  return (
    <div className="d-flex flex-column min-vh-100">
      <SiteNavbar
        brandHref="/dashboard.html"
        menuLinks={[
          { href: '/dashboard.html', label: 'Home' },
          { href: '/browse-Product.html', label: 'Browse Products' },
          { href: '/categories.html', label: 'Categories' },
        ]}
      />
      <Container className="py-4 flex-grow-1" style={{ maxWidth: 1000 }}>
        <div className="mb-4">
          <h1 className="h2">Sell on FarmLink</h1>
          <p className="text-muted">List physical produce, farm goods and services, or live animals for sale. Buyers see everything you list once it's approved.</p>
        </div>

        {!isSeller ? (
          <Card className="text-center shadow-sm"><Card.Body className="py-5">
            <div className="display-4">🌾</div>
            <h2 className="h4">Only seller accounts can list on FarmLink</h2>
            <p className="text-muted">You're signed in as a {user.role}. Register a seller account to start listing products or livestock.</p>
            <a href="/login_register.html">Create a seller account →</a>
          </Card.Body></Card>
        ) : (
          <>
            {status === 'approved' && <Alert variant="success"><strong>✅ You're a verified seller</strong> — your listings go live immediately once submitted.</Alert>}
            {status === 'rejected' && <Alert variant="danger"><strong>⚠️ Seller verification was rejected</strong> — contact FarmLink support to resolve this before listing.</Alert>}
            {status === 'pending' && <Alert variant="warning"><strong>⏳ Seller verification pending</strong> — you can prepare your listings below, but submitting is disabled until an admin approves your account.</Alert>}

            <Nav variant="pills" className="mb-4 gap-2 align-items-center flex-wrap">
              <Nav.Item><Nav.Link active={tab === 'product'} onClick={() => setTab('product')}>🌾 Sell a Product</Nav.Link></Nav.Item>
              <Nav.Item><Nav.Link active={tab === 'livestock'} onClick={() => setTab('livestock')}>🐄 List Livestock</Nav.Link></Nav.Item>
              <Nav.Item><Nav.Link active={tab === 'mine'} onClick={() => setTab('mine')}>📋 My Listings</Nav.Link></Nav.Item>
              <Button variant="success" className="ms-auto rounded-circle" title="Message on WhatsApp" aria-label="Message on WhatsApp" onClick={() => openWhatsApp('Hi FarmLink, I have a question about my listings.')}>💬</Button>
            </Nav>

            {tab === 'product' && <ProductForm user={user} disabled={!canSubmit} disabledLabel={disabledLabel} onDone={() => setReloadKey((k) => k + 1)} />}
            {tab === 'livestock' && <LivestockForm user={user} disabled={!canSubmit} disabledLabel={disabledLabel} onDone={() => setReloadKey((k) => k + 1)} />}
            {tab === 'mine' && <MyListings user={user} reloadKey={reloadKey} />}
          </>
        )}
      </Container>
      <Footer />
    </div>
  )
}
