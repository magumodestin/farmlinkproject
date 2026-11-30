import { Container } from 'react-bootstrap'
import { FARMLINK_CONTACT } from '../data/catalog.js'

export default function Footer({ onPolicy }) {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container className="text-center small">
        © {new Date().getFullYear()} FarmLink. Farmers. Buyers. Connected. ·{' '}
        <a className="link-light" href={`mailto:${FARMLINK_CONTACT.email}`}>{FARMLINK_CONTACT.email}</a>
        {onPolicy && (
          <>
            {' · '}
            <a className="link-light" href="#privacy" onClick={(e) => { e.preventDefault(); onPolicy('privacy') }}>Privacy Policy</a>
            {' · '}
            <a className="link-light" href="#terms" onClick={(e) => { e.preventDefault(); onPolicy('terms') }}>Terms of Use</a>
          </>
        )}
      </Container>
    </footer>
  )
}
