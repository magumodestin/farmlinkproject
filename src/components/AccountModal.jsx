import { useState } from 'react'
import { Modal, Button, Form, Alert, Badge } from 'react-bootstrap'
import { supabase } from '../supabaseClient.js'
import { useAuth } from '../lib/auth.jsx'
import { useTheme } from '../lib/theme.jsx'
import { initials, roleLabel, resizeImageToDataUrl } from '../lib/format.js'

function statusMeta(user) {
  if (user.role !== 'seller' && user.role !== 'driver')
    return { label: '✅ No verification needed', bg: 'success', note: null }
  const s = user.verification_status
  if (s === 'approved' || s === 'verified')
    return {
      label: '✅ Approved',
      bg: 'success',
      note: user.role === 'seller' ? 'You can list products and livestock.' : 'You can accept delivery jobs.',
    }
  if (s === 'rejected') return { label: '⚠️ Rejected', bg: 'danger', note: 'Contact FarmLink support to resolve this.' }
  return {
    label: '⏳ Pending review',
    bg: 'warning',
    note:
      user.role === 'seller'
        ? 'Listing is disabled until an admin approves your account.'
        : 'Accepting jobs is disabled until an admin approves your account.',
  }
}

export function Avatar({ user, size = 40 }) {
  const name = user?.full_name || user?.name || user?.email || ''
  const style = { width: size, height: size, fontSize: size * 0.4 }
  return user?.avatar_url ? (
    <img src={user.avatar_url} alt="Profile" className="fl-avatar" style={style} />
  ) : (
    <span className="fl-avatar fl-avatar-text" style={style}>
      {initials(name)}
    </span>
  )
}

export default function AccountModal({ show, onHide }) {
  const { user, setUser, logout } = useAuth()
  const { dark, setDark } = useTheme()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [photo, setPhoto] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  if (!user) {
    return (
      <Modal show={show} onHide={onHide} centered>
        <Modal.Body className="text-center p-4">
          <p className="text-muted">You're browsing as a guest.</p>
          <Button as="a" href="/login_register.html" className="btn-fl">Log In / Sign Up</Button>
        </Modal.Body>
      </Modal>
    )
  }

  const displayName = user.full_name || user.name || user.email || 'FarmLink user'
  const status = statusMeta(user)
  const since = user.created_at && !isNaN(new Date(user.created_at)) ? new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : null

  const startEdit = () => {
    setName(user.full_name || user.name || '')
    setPhone(user.phone || '')
    setPhoto(null)
    setError('')
    setEditing(true)
  }

  async function pickPhoto(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      setPhoto(await resizeImageToDataUrl(file, { maxSide: 480, quality: 0.85, maxMb: 20 }))
      setError('')
    } catch (err) {
      setError(err.message || "Couldn't read that image, please try another file.")
    }
  }

  async function save(e) {
    e.preventDefault()
    if (!name.trim()) return setError('Please enter your name.')
    const payload = { full_name: name.trim(), phone: phone.trim() }
    if (photo) payload.avatar_url = photo
    setSaving(true)
    try {
      const { error: err } = await supabase.from('profiles').upsert({ id: user.id, ...payload })
      if (err) throw new Error(err.message)
      setUser({ ...user, ...payload })
      setEditing(false)
    } catch (err) {
      setError(err.message || 'Could not save your changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal show={show} onHide={() => { setEditing(false); onHide() }} centered>
      <Modal.Header closeButton>
        <Modal.Title className="h5">{editing ? 'Edit profile' : 'My account'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!editing ? (
          <div className="text-center">
            <Avatar user={user} size={84} />
            <h2 className="h5 mt-3 mb-0">{displayName}</h2>
            <div className="text-muted small mb-2">{user.email}</div>
            <div className="d-flex gap-2 justify-content-center flex-wrap mb-3">
              <Badge bg="secondary">{roleLabel(user.role)}</Badge>
              <Badge bg={status.bg}>{status.label}</Badge>
            </div>
            <ul className="list-group text-start mb-3">
              {user.phone && <li className="list-group-item d-flex justify-content-between"><span>Phone</span><span>{user.phone}</span></li>}
              <li className="list-group-item d-flex justify-content-between"><span>Role</span><span>{roleLabel(user.role)}</span></li>
              {since && <li className="list-group-item d-flex justify-content-between"><span>Member since</span><span>{since}</span></li>}
            </ul>
            {status.note && <Alert variant="info" className="small text-start">{status.note}</Alert>}
            <div className="d-grid gap-2">
              <Button className="btn-fl" onClick={startEdit}>✏️ Edit profile</Button>
              {user.role === 'seller' && <Button as="a" href="/sell-products.html" variant="outline-success">Manage listings</Button>}
              {user.role === 'driver' && <Button as="a" href="/driver-dashboard.html" variant="outline-success">Driver dashboard</Button>}
              <Button variant="outline-danger" onClick={() => logout()}>Log Out</Button>
            </div>
            <hr />
            <div className="d-flex justify-content-between align-items-center text-start">
              <div>
                <div>🌓 Appearance</div>
                <small className="text-muted">{dark ? 'Dark mode' : 'Light mode'}</small>
              </div>
              <Form.Check type="switch" id="themeSwitch" checked={dark} onChange={(e) => setDark(e.target.checked)} />
            </div>
          </div>
        ) : (
          <Form onSubmit={save}>
            {error && <Alert variant="danger">{error}</Alert>}
            <div className="text-center mb-3">
              <Avatar user={photo ? { ...user, avatar_url: photo } : user} size={84} />
              <div className="mt-2">
                <Form.Label className="btn btn-outline-secondary btn-sm mb-0">
                  📷 Change photo
                  <input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={pickPhoto} />
                </Form.Label>
              </div>
            </div>
            <Form.Group className="mb-3">
              <Form.Label>Full name</Form.Label>
              <Form.Control value={name} onChange={(e) => setName(e.target.value)} required maxLength={150} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={40} placeholder="Optional" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" value={user.email || ''} disabled />
            </Form.Group>
            <div className="d-flex gap-2 justify-content-end">
              <Button variant="outline-secondary" onClick={() => setEditing(false)}>Cancel</Button>
              <Button type="submit" className="btn-fl" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
            </div>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  )
}
