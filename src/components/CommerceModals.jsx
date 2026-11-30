import { Icon } from './Icons.jsx'
import { useEffect, useRef, useState } from 'react'
import { Modal, Button, Form, Row, Col, Alert, Badge } from 'react-bootstrap'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { useCart } from '../lib/cart.jsx'
import { money, asset } from '../lib/format.js'
import { DRIVERS } from '../data/catalog.js'

L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

async function createOrder(payload) {
  const res = await fetch('/api/marketplace.php?action=create-order', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || 'Request failed')
    err.data = data
    throw err
  }
  return data
}

export function CartModal() {
  const { cart, total, changeQty, modal, setModal } = useCart()
  return (
    <Modal show={modal === 'cart'} onHide={() => setModal(null)} centered scrollable>
      <Modal.Header closeButton><Modal.Title className="h5">🛒 Your Cart</Modal.Title></Modal.Header>
      <Modal.Body>
        {!cart.length ? (
          <div className="text-center text-muted py-4">Your cart is empty.<br />Add some fresh produce to get started 🌱</div>
        ) : (
          cart.map((i) => (
            <div key={i.id} className="d-flex align-items-center gap-3 py-2 border-bottom">
              <img src={asset(i.image)} alt={i.name} className="fl-cart-img" />
              <div className="flex-grow-1">
                <strong>{i.name}</strong>
                <div className="small text-muted">{money(i.price)} / {i.unit}</div>
                <div className="btn-group btn-group-sm mt-1">
                  <Button variant="outline-secondary" onClick={() => changeQty(i.id, -1)}>−</Button>
                  <span className="btn btn-light disabled">{i.qty}</span>
                  <Button variant="outline-secondary" onClick={() => changeQty(i.id, 1)}>+</Button>
                </div>
              </div>
              <strong>{money(i.price * i.qty)}</strong>
            </div>
          ))
        )}
      </Modal.Body>
      <Modal.Footer className="d-block">
        <div className="d-flex justify-content-between mb-2"><strong>Total</strong><strong>{money(total)}</strong></div>
        <Button className="btn-fl w-100" onClick={() => (cart.length ? setModal('payment') : alert('Your cart is empty.'))}>
          Proceed to Checkout
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export function PaymentModal() {
  const { cart, removeItems, modal, setModal } = useCart()
  const [address, setAddress] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null) // {ok, html}

  async function pay() {
    if (!cart.length) return setStatus({ ok: false, text: 'Your cart is empty.' })
    const isLive = (i) => typeof i.id === 'string' && i.id.startsWith('db-p-')
    const liveItems = cart.filter(isLive)
    const demoItems = cart.filter((i) => !isLive(i))
    if (!liveItems.length) {
      return setStatus({
        ok: false,
        text: demoItems.length
          ? "These are catalogue example items (not real seller listings), so there's nothing to actually check out. List a real product as a seller to test checkout."
          : 'Your cart is empty.',
      })
    }
    setBusy(true)
    setStatus(null)
    try {
      const { order_id, total } = await createOrder({
        items: liveItems.map((i) => ({ product_id: Number(i.id.replace('db-p-', '')), quantity: i.qty })),
        delivery_address: address.trim(),
      })
      let msg = `✅ Order #${order_id} placed — ${money(total)}. Payment demo successful; in production this button would create a server-side payment session.`
      if (demoItems.length) msg += ` (${demoItems.length} catalogue example item${demoItems.length === 1 ? '' : 's'} in your cart ${demoItems.length === 1 ? 'was' : 'were'} skipped.)`
      setStatus({ ok: true, text: msg })
      localStorage.setItem('farmlinkLastOrder', JSON.stringify({ orderId: order_id, items: liveItems, total, paidAt: new Date().toISOString(), paymentStatus: 'demo-paid' }))
      removeItems(liveItems)
    } catch (err) {
      setStatus({ ok: false, text: err.data?.error || err.message || 'Could not place your order. Please try again.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal show={modal === 'payment'} onHide={() => setModal(null)} centered>
      <Modal.Header closeButton><Modal.Title className="h5">💳 Secure card payment</Modal.Title></Modal.Header>
      <Modal.Body>
        <p className="text-muted small">Demo checkout. Never enter real card details into this frontend-only demo.</p>
        <Form.Group className="mb-3"><Form.Label>Name on card</Form.Label><Form.Control placeholder="Demo User" /></Form.Group>
        <Form.Group className="mb-3"><Form.Label>Card number</Form.Label><Form.Control inputMode="numeric" maxLength={19} placeholder="4242 4242 4242 4242" /></Form.Group>
        <Row className="mb-3">
          <Col><Form.Label>Expiry</Form.Label><Form.Control placeholder="MM/YY" /></Col>
          <Col><Form.Label>CVV</Form.Label><Form.Control maxLength={4} placeholder="123" /></Col>
        </Row>
        <Form.Group className="mb-3"><Form.Label>Delivery address</Form.Label><Form.Control value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, suburb, city" /></Form.Group>
        <Button className="btn-fl w-100" onClick={pay} disabled={busy}>{busy ? 'Processing…' : 'Pay securely'}</Button>
        {status && <Alert variant={status.ok ? 'success' : 'danger'} className="mt-3 mb-0 small">{status.text}</Alert>}
      </Modal.Body>
    </Modal>
  )
}

export function DriverModal() {
  const { modal, setModal } = useCart()
  const [confirmed, setConfirmed] = useState(null)

  function hire(d) {
    localStorage.setItem('farmlinkDriverJob', JSON.stringify({ driverId: d.id, driver: d.name, vehicle: d.vehicle, status: 'Requested', requestedAt: new Date().toISOString() }))
    setConfirmed(d.id)
    setTimeout(() => { setConfirmed(null); setModal(null) }, 1200)
  }

  return (
    <Modal show={modal === 'driver'} onHide={() => setModal(null)} centered size="lg" scrollable>
      <Modal.Header closeButton><Modal.Title className="h5">🚗 Hire a local delivery driver</Modal.Title></Modal.Header>
      <Modal.Body>
        <p className="text-muted small">Drivers are separated from farmers and buyers and must have a verified vehicle profile.</p>
        {DRIVERS.map((d) => (
          <div key={d.id} className="d-flex align-items-center gap-3 border rounded p-3 mb-2">
            <div className="fs-2">🚗</div>
            <div className="flex-grow-1">
              <h3 className="h6 mb-1">{d.name} <Badge bg="success">✓ Verified</Badge></h3>
              <div className="small">⭐ {d.rating} · {d.trips} deliveries · <Icon.Pin /> {d.area}</div>
              <div className="small"><strong>{d.vehicle}</strong> ({d.year}) · {d.capacity}</div>
            </div>
            <div className="text-end">
              <strong>{money(d.price)}</strong><br />
              <small className="text-muted">starting fee</small><br />
              <Button size="sm" className="btn-fl mt-1" onClick={() => hire(d)}>
                {confirmed === d.id ? '✓ Driver Confirmed' : 'Request driver'}
              </Button>
            </div>
          </div>
        ))}
      </Modal.Body>
    </Modal>
  )
}

const ROUTE = [
  [-25.7479, 28.2293], [-25.755, 28.215], [-25.765, 28.205], [-25.775, 28.195], [-25.785, 28.185],
]

export function TrackerModal() {
  const { modal, setModal } = useCart()
  const mapEl = useRef(null)
  const ref = useRef({})
  const [status, setStatus] = useState('Driver assigned')
  const [eta, setEta] = useState('ETA: 18 min')

  function init() {
    if (!mapEl.current || ref.current.map) return
    const map = L.map(mapEl.current).setView(ROUTE[0], 12)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(map)
    L.polyline(ROUTE, { weight: 5 }).addTo(map)
    const marker = L.marker(ROUTE[0]).addTo(map).bindPopup('🚚 FarmLink driver').openPopup()
    let step = 0
    const timer = setInterval(() => {
      step++
      if (step >= ROUTE.length) {
        clearInterval(timer)
        setStatus('Arriving now')
        setEta('ETA: 2 min')
        return
      }
      marker.setLatLng(ROUTE[step])
      map.panTo(ROUTE[step], { animate: true, duration: 0.5 })
      setEta(`ETA: ${Math.max(2, 18 - step * 4)} min`)
      setStatus(step > 2 ? 'Driver nearby' : 'On the way')
    }, 3000)
    ref.current = { map, timer }
    setTimeout(() => map.invalidateSize(), 200)
  }

  function destroy() {
    clearInterval(ref.current.timer)
    ref.current.map?.remove()
    ref.current = {}
    setStatus('Driver assigned')
    setEta('ETA: 18 min')
  }

  useEffect(() => () => destroy(), [])

  return (
    <Modal show={modal === 'tracker'} onHide={() => setModal(null)} centered size="lg" onEntered={init} onExited={destroy}>
      <Modal.Header closeButton><Modal.Title className="h5"><Icon.Pin size={18} /> Live Delivery Tracking</Modal.Title></Modal.Header>
      <Modal.Body>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Badge bg="success">{status}</Badge>
          <span>{eta}</span>
        </div>
        <div ref={mapEl} className="fl-map" />
        <p className="small text-muted mt-3 mb-0">
          The marker moves automatically to simulate a live delivery. In a production version, connect this to your driver's GPS/location API.
        </p>
      </Modal.Body>
    </Modal>
  )
}
