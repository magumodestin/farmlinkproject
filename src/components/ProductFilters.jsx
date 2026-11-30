import { useState } from 'react'
import { Offcanvas, Button, Form, ButtonGroup, Badge, Row, Col } from 'react-bootstrap'
import { defaultFilters, activeFilterCount, BROWSE_CATEGORIES, LOCATIONS } from '../lib/filters.js'

function Checks({ label, options, values, onChange }) {
  const toggle = (o) => onChange(values.includes(o) ? values.filter((v) => v !== o) : [...values, o])
  return (
    <Form.Group className="mb-3">
      <Form.Label className="fw-semibold">{label}</Form.Label>
      <div className="d-flex flex-wrap gap-3">
        {options.map((o) => (
          <Form.Check key={o} type="checkbox" id={`${label}-${o}`} label={o} checked={values.includes(o)} onChange={() => toggle(o)} />
        ))}
      </div>
    </Form.Group>
  )
}

function Sel({ label, value, onChange, options, any = 'Any' }) {
  return (
    <Form.Group className="mb-3">
      <Form.Label className="fw-semibold">{label}</Form.Label>
      <Form.Select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{any}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </Form.Select>
    </Form.Group>
  )
}

export default function ProductFilters({ state, setState }) {
  const [show, setShow] = useState(false)
  const set = (patch) => setState((s) => ({ ...s, ...patch }))
  const count = activeFilterCount(state)
  const num = (v) => (v === '' ? null : Number(v))

  return (
    <>
      <Button variant="outline-success" onClick={() => setShow(true)}>
        ⚙️ Filter {count > 0 && <Badge bg="success" pill>{count}</Badge>}
      </Button>
      <Offcanvas show={show} onHide={() => setShow(false)} placement="end">
        <Offcanvas.Header closeButton><Offcanvas.Title>Filter &amp; sort</Offcanvas.Title></Offcanvas.Header>
        <Offcanvas.Body>
          <Form.Label className="fw-semibold">Sort by</Form.Label>
          <ButtonGroup className="mb-3 d-flex flex-wrap">
            {[['all', 'All'], ['cheapest', 'Cheapest'], ['closest', 'Closest'], ['freshest', 'Freshest']].map(([k, l]) => (
              <Button key={k} variant={state.sort === k ? 'success' : 'outline-success'} onClick={() => set({ sort: k })}>{l}</Button>
            ))}
          </ButtonGroup>
          <Sel label="Category" value={state.category} onChange={(v) => set({ category: v })} options={BROWSE_CATEGORIES} any="All categories" />
          <Form.Label className="fw-semibold">Price range (R)</Form.Label>
          <Row className="mb-3 g-2">
            <Col><Form.Control type="number" min="0" placeholder="Min" value={state.priceMin ?? ''} onChange={(e) => set({ priceMin: num(e.target.value) })} /></Col>
            <Col><Form.Control type="number" min="0" placeholder="Max" value={state.priceMax ?? ''} onChange={(e) => set({ priceMax: num(e.target.value) })} /></Col>
          </Row>
          <Form.Check className="mb-2" type="checkbox" id="f-stock" label="In stock only" checked={state.inStockOnly} onChange={(e) => set({ inStockOnly: e.target.checked })} />
          <Form.Check className="mb-3" type="checkbox" id="f-sale" label="On sale only" checked={state.discountsOnly} onChange={(e) => set({ discountsOnly: e.target.checked })} />
          <Checks label="Dietary needs" options={['Vegan', 'Vegetarian', 'Gluten-Free', 'Organic']} values={state.dietary} onChange={(v) => set({ dietary: v })} />
          <Sel label="Freshness / Type" value={state.freshnessType} onChange={(v) => set({ freshnessType: v })} options={['Fresh', 'Shelf-stable', 'Live / Fresh-cut', 'Dried / Processed', 'Service']} />
          <Sel label="Weight / Quantity" value={state.weightTier} onChange={(v) => set({ weightTier: v })} options={['Small', 'Standard', 'Bulk']} />
          <Checks label="Delivery options" options={['Farm pickup', 'Local delivery', 'Same-day delivery', 'On-site / call-out']} values={state.delivery} onChange={(v) => set({ delivery: v })} />
          <Sel label="Location / Store" value={state.location} onChange={(v) => set({ location: v })} options={LOCATIONS} any="All locations" />
          <Sel label="Packaging type" value={state.packaging} onChange={(v) => set({ packaging: v })} options={['Loose', 'Bagged', 'Boxed / Crated', 'Bottled / Jarred', 'Packaged', 'N/A (service)']} />
          <Checks label="Allergens — free from" options={['Dairy', 'Nuts', 'Gluten', 'Eggs']} values={state.allergensExclude} onChange={(v) => set({ allergensExclude: v })} />
          <Form.Check className="mb-4" type="checkbox" id="f-offers" label="Special offers: badges & promos only" checked={state.specialOffersOnly} onChange={(e) => set({ specialOffersOnly: e.target.checked })} />
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" className="flex-fill" onClick={() => setState(defaultFilters())}>Clear all</Button>
            <Button className="btn-fl flex-fill" onClick={() => setShow(false)}>Apply filters</Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}
