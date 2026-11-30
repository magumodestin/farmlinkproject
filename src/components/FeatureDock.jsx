import { useEffect, useRef, useState } from 'react'
import { useCart } from '../lib/cart.jsx'
import { FARMLINK_CONTACT } from '../data/catalog.js'
import { Icon } from './Icons.jsx'

export function openWhatsApp(message) {
  window.open(`https://wa.me/${FARMLINK_CONTACT.whatsapp}?text=${encodeURIComponent(message)}`, '_blank')
}

export default function FeatureDock() {
  const { count, setModal } = useCart()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const outside = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('click', outside)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', outside); document.removeEventListener('keydown', esc) }
  }, [])

  const act = (fn) => () => { fn(); setOpen(false) }

  return (
    <div className={'feature-dock' + (open ? ' open' : '')} ref={ref}>
      <div className="dock-menu" id="dockMenu">
        <div className="dock-item" style={{ animationDelay: '0.15s' }}>
          <button className="dock-icon-btn" title="Cart" aria-label="Cart" onClick={act(() => setModal('cart'))}>
            <Icon.DockCart size={22} />
            <span className="dock-badge">{count}</span>
          </button>
        </div>
        <div className="dock-item" style={{ animationDelay: '0.3s' }}>
          <button className="dock-icon-btn" title="Track Order" aria-label="Track Order" onClick={act(() => setModal('tracker'))}>
            <Icon.DockPin size={22} />
          </button>
        </div>
        <div className="dock-item" style={{ animationDelay: '0s' }}>
          <button className="whatsapp-btn" title="Message on WhatsApp" aria-label="Message on WhatsApp" onClick={act(() => openWhatsApp('Hi FarmLink, I have a question about my order.'))}>
            <Icon.WhatsApp size={26} color="currentColor" />
          </button>
        </div>
        <div className="dock-item" style={{ animationDelay: '0.45s' }}>
          <button className="dock-icon-btn" title="Hire Driver" aria-label="Hire Driver" onClick={act(() => setModal('driver'))}>
            <Icon.DockCar size={22} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="dock-toggle"
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        aria-expanded={open}
        aria-controls="dockMenu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="dock-bars" aria-hidden="true"><i /><i /><i /></span>
        {count > 0 && <span className="dock-badge">{count}</span>}
      </button>
    </div>
  )
}
