# FarmLink: React + Bootstrap

Converted to React + Bootstrap (served at the SAME URLs as before):
- /home.html          (landing page, also opens at /)
- /dashboard.html     (buyer dashboard: categories, filters, browse, saved, livestock, cart, drivers, tracker)
- /sell-Product.html  (seller page: product form, livestock form, my listings)

All other pages (browse-Product.html, categories.html, login_register.html, sell-products.html,
driver-dashboard.html, admin.html ...) are still the original files in `public/`.
The old versions of the three converted pages are kept in `legacy-backup/` (not deployed).

## Run on your computer
    npm install
    npm run dev          (opens http://localhost:5173/home.html)

## Deploy to Vercel (recommended: GitHub import)
Push this folder to GitHub and import it in Vercel. It detects Vite, runs `npm run build`,
serves `dist`, and `vercel.json` maps the three URLs above to the React app.

Drag and drop instead: run `npm run build`, copy `vercel.json` into `dist`, drag the `dist` folder
to Vercel and set Framework Preset to "Other".

## Structure
    src/pages      Home.jsx, Dashboard.jsx, SellProduct.jsx
    src/components navbars, product cards, filters, cart/payment/driver/tracker modals, account modal
    src/lib        auth, cart, wishlist, theme, toast, live catalogue (Supabase)
    src/data       product/livestock catalogue ported from home.js
    public/        the other original pages, css, js and images
