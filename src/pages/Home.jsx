import { useEffect, useState } from 'react'
import { Button, Modal, Alert } from 'react-bootstrap'
import { GuestNavbar } from '../components/SiteNavbar.jsx'
import Footer from '../components/Footer.jsx'
import { HowItWorks, ForFarmers, ForBuyers, About, Contact } from '../components/Sections.jsx'
import { useAuth, homeForRole } from '../lib/auth.jsx'
import { privacyHTML, termsHTML } from '../data/policies.js'

export default function Home() {
  const { user, loading } = useAuth()
  const [popup, setPopup] = useState(null) // 'app' | 'privacy' | 'terms'
  const [loggedOut, setLoggedOut] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('farmlinkLoggedOut')) {
      sessionStorage.removeItem('farmlinkLoggedOut')
      setLoggedOut(true)
      const t = setTimeout(() => setLoggedOut(false), 6000)
      return () => clearTimeout(t)
    }
  }, [])

  // Signed-in users go straight to their own area, like the original home.html.
  useEffect(() => {
    if (!loading && user && !user._baseOnly) window.location.replace(homeForRole(user.role))
  }, [loading, user])

  return (
    <>
      {loggedOut && (
        <Alert variant="success" className="fl-notice shadow" onClose={() => setLoggedOut(false)} dismissible>
          You've been logged out. <a href="/login_register.html" className="alert-link">Log in again</a>
        </Alert>
      )}
      <GuestNavbar />

      <section id="hero" className="fl-cover">
        <div className="fl-cover-inner">
          <h1>Fresh from the farm,<br />direct to you</h1>
          <p>
            FarmLink connects farmers directly with buyers — no middlemen, fair prices for growers, fresher products for everyone.
            Create an account to start browsing, selling or arranging delivery.
          </p>
          <div className="fl-cover-btns">
            <a href="/login_register.html" className="fl-btn-green">Sign Up Free</a>
            <a href="/login_register.html" className="fl-btn-white">Log In</a>
            <a
              href="#download-app"
              className="fl-btn-android"
              onClick={(e) => { e.preventDefault(); setPopup('app') }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
              Download App for Android
            </a>
          </div>
          <a href="/browse-Product.html" className="fl-guest-link">Just want to look around? Browse products as a guest →</a>
        </div>
        <div className="fl-cover-img">
          <img src="/imgs/project.png" alt="Fresh farm produce" />
        </div>
      </section>

      <HowItWorks />
      <ForFarmers cta />
      <ForBuyers />
      <About />
      <Contact cta />
      <Footer onPolicy={setPopup} />

      <Modal show={popup === 'app'} onHide={() => setPopup(null)} centered>
        <Modal.Header closeButton />
        <Modal.Body className="text-center">
          <div className="fs-1">📱</div>
          <h2 className="h4">FarmLink App Coming Soon!</h2>
          <p>Our Android app is not yet created.<br />It will work <b>offline</b> — see products + images even with no data, like Opera Mini.</p>
          <p className="small text-muted">We will let you know as soon as it's ready to download.</p>
          <Button className="btn-fl w-100" onClick={() => setPopup(null)}>Okay, Notify Me Later</Button>
        </Modal.Body>
      </Modal>

      <Modal show={popup === 'privacy' || popup === 'terms'} onHide={() => setPopup(null)} centered scrollable>
        <Modal.Header closeButton />
        <Modal.Body dangerouslySetInnerHTML={{ __html: popup === 'privacy' ? privacyHTML : termsHTML }} />
        <Modal.Footer><Button className="btn-fl w-100" onClick={() => setPopup(null)}>Okay, I Understand</Button></Modal.Footer>
      </Modal>
    </>
  )
}
