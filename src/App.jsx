import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import SellProduct from './pages/SellProduct.jsx'

// The React app answers the same URLs as the original pages.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home.html" element={<Home />} />
      <Route path="/dashboard.html" element={<Dashboard />} />
      <Route path="/sell-Product.html" element={<SellProduct />} />
      <Route path="/sell-product.html" element={<SellProduct />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
