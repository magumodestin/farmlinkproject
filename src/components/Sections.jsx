import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { FARMLINK_CONTACT } from '../data/catalog.js'
import { Icon } from './Icons.jsx'

function Steps({ items }) {
  return (
    <Row xs={1} md={2} lg={items.length > 3 ? 4 : 3} className="g-3">
      {items.map(([icon, title, text]) => (
        <Col key={title}>
          <Card className="h-100 text-center shadow-sm">
            <Card.Body>
              {icon && <div className="fl-step-icon">{icon}</div>}
              <Card.Title className="h5">{title}</Card.Title>
              <Card.Text className="text-muted">{text}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  )
}

// `icon` is an optional SVG shown in green before the heading (like the original home.html).
const Section = ({ id, icon, title, lead, children }) => (
  <section id={id} className="py-5">
    <Container>
      <h2 className="text-center mb-2 fl-section-title">
        {icon && <span className="fl-title-icon">{icon}</span>}
        {title}
      </h2>
      {lead && <p className="text-center text-muted mb-4">{lead}</p>}
      {children}
    </Container>
  </section>
)

// The `icons` prop is kept so existing calls (<HowItWorks icons />) still work,
// but the SVG icons are now always shown, like the original design.
export const HowItWorks = () => (
  <Section id="how" title="How It Works">
    <Steps items={[
      [<Icon.Plough size={32} />, '1. Farmers list', 'Farmers upload their products'],
      [<Icon.Search size={32} />, '2. Buyers browse', 'Buyers find fresh products near them'],
      [<Icon.Card size={32} />, '3. Order & pay', 'Pay securely through the platform'],
      [<Icon.Truck size={32} />, '4. Deliver & enjoy', 'Pick up or get delivery straight from the farmer'],
    ]} />
  </Section>
)

export const ForFarmers = ({ cta }) => (
  <Section id="farmers" icon={<Icon.Tractor size={30} />} title="For Farmers" lead="Sell products, livestock products, farm inputs and services through FarmLink.">
    <Steps items={[
      [<Icon.Sprout size={32} />, 'Sell harvests', 'Vegetables, fruit, grains, herbs, flowers and more.'],
      [<Icon.Animal size={32} />, 'Sell farm products', 'Eggs, dairy, meat, honey, nuts, seeds and animal feed.'],
      [<Icon.Tractor size={32} />, 'Offer services', 'Equipment hire, ploughing, storage, delivery and other local services.'],
    ]} />
    {cta && <div className="text-center mt-4"><Button as="a" href="/login_register.html" className="btn-fl">Register as a Seller →</Button></div>}
  </Section>
)

export const ForBuyers = () => (
  <Section id="buyers" icon={<Icon.Bag size={30} />} title="For Buyers" lead="Shop farm-direct products, hire verified local drivers, or book farm experiences.">
    <Steps items={[
      [<Icon.Cart size={32} />, 'Farm-direct shopping', 'Fresh products and farm goods with transparent pricing.'],
      [<Icon.Car size={32} />, 'Hire local drivers', 'Choose verified drivers and track your order.'],
      [<Icon.Sprout size={32} />, 'Experiences', 'Discover farm tours, stays and educational visits.'],
    ]} />
  </Section>
)

export const About = () => (
  <Section id="about" title="About FarmLink" lead="We connect farmers directly with buyers — cutting out middlemen so farmers earn fairer prices and buyers get fresher produce for less." />
)

export const Contact = ({ cta }) => (
  <Section id="contact" icon={<Icon.Mail size={28} />} title="Contact FarmLink" lead="Questions about orders, sellers, drivers or verification? We are here to help.">
    <p className="text-center text-muted mb-4">Reach out and we'll get back to you as soon as we can.</p>
    <div className="fl-contact-grid mb-4">
      <a href={`mailto:${FARMLINK_CONTACT.email}`} className="fl-contact-card">
        <div className="fl-contact-icon"><Icon.Mail size={28} /></div>
        <h3>Email Us</h3>
        <p>{FARMLINK_CONTACT.email}</p>
      </a>
      <a href={`tel:${FARMLINK_CONTACT.phone}`} className="fl-contact-card">
        <div className="fl-contact-icon"><Icon.Phone size={28} /></div>
        <h3>Call Us</h3>
        <p>071 884 6311</p>
      </a>
      <a
        href={`https://wa.me/${FARMLINK_CONTACT.whatsapp}?text=${encodeURIComponent('Hi FarmLink, I need help')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fl-contact-card"
      >
        <div className="fl-contact-icon"><Icon.WhatsApp size={28} /></div>
        <h3>WhatsApp Us</h3>
        <p>071 884 6311</p>
        <p className="fl-wa-link">Chat on WhatsApp →</p>
      </a>
    </div>
    {cta && (
      <div className="text-center">
        <h3 className="h4">Ready to get started?</h3>
        <p className="text-muted">Join FarmLink as a buyer or a seller — it only takes a minute.</p>
        <Button as="a" href="/login_register.html" className="btn-fl me-2">Sign Up Free</Button>
        <Button as="a" href="/login_register.html" variant="outline-success">Log In</Button>
      </div>
    )}
  </Section>
)
