import { money, asset } from '../lib/format.js'
import { productThumb } from '../data/catalog.js'
import { useCart } from '../lib/cart.jsx'
import { useWishlist } from '../lib/wishlist.jsx'
import { Icon } from './Icons.jsx'

// Original FarmLink product card (same markup/classes as the old home.js productCard()).
const tagClass = { 'Best Seller': 'tag-bestseller', New: 'tag-new', Organic: 'tag-organic' }

export function ProductCard({ p, showHeart = true }) {
  const { addToCart } = useCart()
  const { isSaved, toggle } = useWishlist()
  const saved = isSaved(p.id)
  const low = p.stock <= 15

  return (
    <div className="product-card">
      <div className="product-img">
        {p.onSale ? (
          <span className="product-tag tag-sale">Sale</span>
        ) : (
          p.badge && <span className={'product-tag ' + (tagClass[p.badge] || 'tag-organic')}>{p.badge}</span>
        )}
        {showHeart && (
          <button
            type="button"
            className={'heart' + (saved ? ' liked' : '')}
            aria-pressed={saved}
            aria-label={saved ? 'Remove from saved' : 'Save product'}
            onClick={() => toggle(p.id)}
          >
            {saved ? '♥' : '♡'}
          </button>
        )}
        <img
          src={asset(p.image)}
          alt={p.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = productThumb(p) }}
        />
      </div>
      <div className="product-info">
        <span className="product-category-chip">{p.category}</span>
        <h3>{p.name}</h3>
        <div className="price">
          {p.onSale ? (
            <>
              <span className="price-was">{money(p.price)}</span> {money(p.salePrice)}
            </>
          ) : (
            money(p.price)
          )}{' '}
          <span className="price-unit">/ {p.unit}</span>
        </div>
        {p.service && <span className="service-badge">Service</span>}
        <div className="product-meta">
          <span><Icon.Pin /> {p.location}</span>
          <span className={'stock-pill' + (low ? ' low' : '')}>{p.stock} {p.service ? 'slots' : 'available'}</span>
        </div>
        <button type="button" className="add-cart" onClick={() => addToCart(p)}>
          {p.service ? 'Book now' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export function LivestockCard({ a, onEnquire }) {
  return (
    <div className="product-card livestock-card">
      <div className="product-img">
        <span className="verified-badge">✓ Live listing</span>
        <img
          src={asset(a.image)}
          alt={a.title}
          loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `/imgs/animals/${(a.species || '').toLowerCase()}.svg` }}
        />
      </div>
      <div className="product-info">
        <h3>{a.title}</h3>
        <div className="price">{money(a.price)} / {a.unit}</div>
        <p><strong>{a.species}</strong> · {a.breed}</p>
        <div className="product-meta">
          <span><Icon.Pin /> {a.location}</span>
          <span>{a.qty} available</span>
        </div>
        <p className="muted">{a.age} · {a.weight}</p>
        <button type="button" className="add-cart" onClick={() => onEnquire(a)}>Request / enquire</button>
      </div>
    </div>
  )
}
