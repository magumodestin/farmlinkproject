export const money = (n) => `R ${Number(n || 0).toFixed(2)}`

// Local image paths in the data are absolute already; this guards live rows and legacy paths.
export const asset = (src) => {
  if (!src) return src
  if (/^(https?:|data:|blob:|\/)/i.test(src)) return src
  return '/' + src
}

export const initials = (name) => {
  if (!name) return '?'
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')
}

export const roleLabel = (role) =>
  ({
    seller: '🌾 Seller / Farmer',
    buyer: '🛒 Buyer',
    driver: '🚚 Driver',
    admin: '🛠️ Admin',
  })[role] ||
  role ||
  'Member'

export function resizeImageToDataUrl(file, { maxSide = 900, quality = 0.8, maxMb = 8 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file.'))
    if (file.size > maxMb * 1024 * 1024) return reject(new Error(`Image is too large (max ${maxMb} MB).`))
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read that file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('That file is not a valid image.'))
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        const w = Math.max(1, Math.round(img.width * scale))
        const h = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#fff'
        ctx.fillRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
