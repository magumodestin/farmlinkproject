// SVG icons copied from the original home.html (Feather-style outline icons + the WhatsApp logo).
// Use like: <Icon.Mail size={28} />  — colour comes from `color` (default FarmLink green).

const GREEN = '#16a34a'

function Outline({ size = 24, color = GREEN, style, className, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const Icon = {
  Mail: (p) => (
    <Outline {...p}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </Outline>
  ),
  Phone: (p) => (
    <Outline {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </Outline>
  ),
  // Filled WhatsApp brand logo (official green)
  WhatsApp: ({ size = 24, color = '#25D366', style, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style} className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  ),
  // Filled red map-pin (the original PIN_SVG that replaced the 📍 emoji)
  Pin: ({ size = 14, style, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} style={{ flexShrink: 0, verticalAlign: '-2px', ...style }}>
      <path fill="#e53935" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle fill="#fff" cx="12" cy="9" r="3" />
    </svg>
  ),
  // Floating-dock icons (from the original dashboard.html)
  DockCart: (p) => (
    <Outline color="currentColor" {...p}>
      <circle cx="9" cy="20" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1.5" fill="currentColor" stroke="none" />
      <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6" />
    </Outline>
  ),
  DockPin: (p) => (
    <Outline color="currentColor" {...p}>
      <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </Outline>
  ),
  DockCar: (p) => (
    <Outline color="currentColor" {...p}>
      <path d="M4 16v-3.2c0-.4.15-.78.42-1.06L6.2 9.9A2 2 0 0 1 7.7 9.2h8.6a2 2 0 0 1 1.5.68l1.78 1.86c.28.28.42.66.42 1.06V16" />
      <path d="M4 16h16v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2z" />
      <circle cx="7.5" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </Outline>
  ),
  Sprout: (p) => (
    <Outline {...p}>
      <path d="M12 22v-8" />
      <path d="M12 14c-5 0-8-3-8-8 5 0 8 3 8 8z" />
      <path d="M12 14c5 0 8-3 8-8-5 0-8 3-8 8z" />
    </Outline>
  ),
  Plough: (p) => (
    <Outline {...p}>
      <path d="M2 22v-5l10-10 5 5-10 10H2z" />
      <path d="M12 12l5-5" />
      <path d="M9 9l1-5 4 1" />
    </Outline>
  ),
  Search: (p) => (
    <Outline {...p}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Outline>
  ),
  Card: (p) => (
    <Outline {...p}>
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </Outline>
  ),
  Truck: (p) => (
    <Outline {...p}>
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </Outline>
  ),
  Tractor: (p) => (
    <Outline {...p}>
      <path d="M3 21h13a2 2 0 0 0 2-2v-2H3v4z" />
      <path d="M3 17h4l2-9h9l3 4v5h-3" />
      <circle cx="8" cy="17" r="2" />
      <circle cx="18" cy="17" r="2" />
    </Outline>
  ),
  Animal: ({ color = GREEN, ...p }) => (
    <Outline color={color} {...p}>
      <path d="M12 3c-4 0-7 3-7 7 0 4 3 6 3 6h8s3-2 3-6c0-4-3-7-7-7z" />
      <path d="M9 16v6" />
      <path d="M15 16v6" />
      <circle cx="10" cy="9" r="1" fill={color} />
      <circle cx="14" cy="9" r="1" fill={color} />
    </Outline>
  ),
  Bag: (p) => (
    <Outline {...p}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </Outline>
  ),
  Cart: (p) => (
    <Outline {...p}>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </Outline>
  ),
  Car: (p) => (
    <Outline {...p}>
      <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" />
      <path d="M4 11h16a1 1 0 0 1 1 1v5h-2" />
      <path d="M3 16v3h2" />
      <circle cx="7" cy="16" r="2" />
      <circle cx="17" cy="16" r="2" />
    </Outline>
  ),
}

export default Icon
