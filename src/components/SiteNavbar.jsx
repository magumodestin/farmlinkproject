import { useEffect, useRef, useState } from 'react'
import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { Icon } from './Icons.jsx'
import { useAuth } from '../lib/auth.jsx'
import { Avatar } from './AccountModal.jsx'
import AccountModal from './AccountModal.jsx'

export function Brand({ href = '/home.html' }) {
  return (
    <Navbar.Brand href={href} className="d-flex align-items-center gap-2 fl-brand">
      <img src="/imgs/logo.png" alt="FarmLink logo" className="fl-logo" />
      FarmLink
    </Navbar.Brand>
  )
}

/**
 * Guest navbar for the landing page.
 */
export function GuestNavbar({ onMenuAnchor }) {
  // Scroll-spy: underline the nav link of the section currently on screen.
  const [active, setActive] = useState('#hero')
  useEffect(() => {
    const ids = ['hero', 'how', 'farmers', 'buyers', 'about', 'contact']
    const onScroll = () => {
      let current = 'hero'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      // At the very bottom the short Contact section may never reach the top.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive('#' + current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const links = [
    ['#hero', 'Home'],
    ['/browse-Product.html', 'Browse Products'],
    ['#farmers', 'For Farmers'],
    ['#buyers', 'For Buyers'],
    ['#how', 'How It Works'],
    ['#about', 'About Us'],
    ['#contact', 'Contact Us'],
  ]
  return (
    <Navbar expand="xl" className="bg-body shadow-sm sticky-top">
      <Container>
        <Brand href="#hero" />
        <Navbar.Toggle aria-controls="guest-nav" />
        <Navbar.Collapse id="guest-nav">
          <Nav className="ms-auto align-items-xl-center gap-xl-1">
            {links.map(([href, label]) => (
              <Nav.Link key={label} href={href} onClick={onMenuAnchor} className={href === active ? 'fl-nav-active' : ''}>{label}</Nav.Link>
            ))}
            <Button as="a" href="/login_register.html" variant="outline-success" size="sm" className="ms-xl-2 my-1 fl-nav-login">Log In</Button>
            <Button as="a" href="/login_register.html" size="sm" className="btn-fl my-1 fl-nav-signup">Sign Up</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

/**
 * Signed-in navbar (dashboard + seller page) in the ORIGINAL FarmLink style:
 * logo, text links with a green underline, search icon, profile chip.
 * The "Menu" button only shows on small screens (or on pages without in-page links).
 * pages: [{key,label,badge}] in-page navigation (dashboard). menuLinks: extra links for the menu.
 */
export default function SiteNavbar({ brandHref = '/dashboard.html', pages, activePage, onPage, search, menuLinks = [] }) {
  const { user, logout } = useAuth()
  const [showAccount, setShowAccount] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const menuRef = useRef(null)
  const searchInput = useRef(null)
  const name = user?.full_name || user?.name || user?.email || 'Account'
  const links = [...menuLinks]
  if (user?.role === 'seller' && !links.some((l) => l.href.includes('sell-products'))) {
    links.push({ href: '/sell-products.html', label: 'Sell / My Listings' })
  }

  useEffect(() => {
    const outside = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('click', outside)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', outside); document.removeEventListener('keydown', esc) }
  }, [])

  const goPage = (e, key) => { e.preventDefault(); setMenuOpen(false); onPage(key) }
  const toggleSearch = () => {
    setSearchOpen((o) => !o)
    setTimeout(() => searchInput.current?.focus(), 50)
  }

  return (
    <>
      <header className="ol-nav">
        <a className="ol-logo" href={brandHref}>
          <img src="/imgs/logo.png" alt="FarmLink logo" />
          <span className="ol-brand">FarmLink</span>
        </a>

        <div className="ol-right">
          {pages && (
            <nav className="ol-links" aria-label="Main navigation">
              {pages.map((p) => (
                <a key={p.key} href={'#' + p.key} className={activePage === p.key ? 'active' : ''} onClick={(e) => goPage(e, p.key)}>
                  {p.label}
                  {p.badge > 0 && <span className="ol-badge">{p.badge > 99 ? '99+' : p.badge}</span>}
                </a>
              ))}
            </nav>
          )}

          {search && (
            <div className="ol-search">
              <button type="button" className="ol-search-btn" aria-label="Search products" onClick={toggleSearch}>
                <Icon.Search size={20} color="currentColor" />
              </button>
              <input
                ref={searchInput}
                type="search"
                className={'ol-search-input' + (searchOpen ? ' active' : '')}
                placeholder="Search products..."
                value={search.value}
                onChange={(e) => search.onChange(e.target.value)}
                aria-label="Search products"
              />
            </div>
          )}

          {user && (
            <button type="button" className="ol-chip" onClick={() => setShowAccount(true)} aria-label="Open account">
              <Avatar user={user} size={34} />
              <span className="ol-chip-info">
                <span className="ol-chip-name">{name}</span>
                <span className="ol-chip-role">{user.role}</span>
              </span>
            </button>
          )}

          <div ref={menuRef} className={'ol-menu' + (pages ? ' ol-menu--small' : '') + (menuOpen ? ' open' : '')}>
            <button type="button" className="ol-menu-btn" aria-haspopup="true" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
              <span className="ol-bars"><span /><span /><span /></span>
              <span className="ol-menu-label">Menu</span>
              <span className="ol-caret">▾</span>
            </button>
            <div className="ol-menu-panel" role="menu">
              {pages && pages.map((p) => (
                <a key={p.key} href={'#' + p.key} className={'ol-item' + (activePage === p.key ? ' active' : '')} onClick={(e) => goPage(e, p.key)}>
                  {p.label}
                  {p.badge > 0 && <span className="ol-badge">{p.badge > 99 ? '99+' : p.badge}</span>}
                </a>
              ))}
              {links.map((l) => (
                <a key={l.href + l.label} href={l.href} className="ol-item">{l.label}</a>
              ))}
              {user && <div className="ol-divider" />}
              {user && <button type="button" className="ol-item ol-logout" onClick={() => logout()}>Log Out</button>}
            </div>
          </div>
        </div>
      </header>
      <AccountModal show={showAccount} onHide={() => setShowAccount(false)} />
    </>
  )
}
