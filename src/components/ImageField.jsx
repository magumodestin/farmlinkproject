import { useRef, useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { resizeImageToDataUrl } from '../lib/format.js'

// Paste an image URL OR upload a photo (resized in the browser, like the original sell-image.js).
export default function ImageField({ id, label, value, onChange }) {
  const fileRef = useRef(null)
  const [error, setError] = useState('')
  const hasPreview = !!value && (value.startsWith('data:') || /^https?:\/\//i.test(value))

  async function pick(e) {
    setError('')
    const file = e.target.files?.[0]
    if (!file) return
    try {
      onChange(await resizeImageToDataUrl(file))
    } catch (err) {
      setError(err.message)
      e.target.value = ''
    }
  }

  return (
    <Form.Group>
      <Form.Label htmlFor={id}>{label} <small className="text-muted">optional</small></Form.Label>
      {hasPreview ? (
        <div className="d-flex align-items-center gap-3">
          <img src={value} alt="Preview" className="fl-preview" />
          <Button variant="outline-danger" size="sm" onClick={() => { onChange(''); if (fileRef.current) fileRef.current.value = '' }}>Remove</Button>
        </div>
      ) : (
        <div className="d-flex gap-2 align-items-center flex-wrap">
          <Form.Control id={id} className="flex-grow-1" style={{ minWidth: 180 }} placeholder="https://... (leave blank for a default image)" value={value} onChange={(e) => onChange(e.target.value)} />
          <span className="text-muted small">or</span>
          <Button variant="outline-secondary" onClick={() => fileRef.current?.click()}>📷 Upload photo</Button>
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={pick} />
      {error && <div className="text-danger small mt-1">{error}</div>}
    </Form.Group>
  )
}
