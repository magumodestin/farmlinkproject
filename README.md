# FarmLink (RuralMarket Connector)

A marketplace that connects farmers, buyers and drivers in rural areas.
Live site: https://farmlinkproject.vercel.app

Built with **React 19**, **Vite**, **Bootstrap 5 / React-Bootstrap** and **Supabase** (login and database).

## Pages

React pages (served at the same URLs as the original site):

| URL | What it is |
| --- | --- |
| `/` and `/home.html` | Landing page: how it works, for farmers, for buyers, about, contact |
| `/dashboard.html` | Buyer dashboard: categories, filters, browse, saved items, livestock, cart, drivers, order tracker |
| `/sell-Product.html` | Seller page: product form, livestock form, my listings |

The other pages are still the original plain HTML/CSS/JS files in `public/`:
`login_register.html`, `browse-Product.html`, `categories.html`, `sell-products.html`,
`driver-dashboard.html`, `admin.html`, `forgotpass.html`, `newpassword.html`, `verification.html` and others.

The old versions of the three React pages are kept in `legacy-backup/` (not deployed).

## User roles

Accounts are stored in the Supabase `profiles` table. After login each role goes to its own page:

| Role | Lands on |
| --- | --- |
| buyer | `/dashboard.html` |
| seller | `/sell-products.html` |
| driver | `/driver-dashboard.html` |
| admin | `/admin.html` |

The login session is shared between the React pages and the original pages, and the user stays signed in until they press **Log Out**.

## Run on your computer

Requires Node.js.

```
npm install
npm run dev
```

Then open http://localhost:5173/home.html.

Other commands:

```
npm run build      build the site into dist/
npm run preview    preview the built site locally
```

### Working without internet (development only)

The dashboard shows an "You're offline" screen when the server can't be reached, like on the live site.
To keep editing the dashboard with the Wi-Fi off, open:

```
http://localhost:5173/dashboard.html?devoffline=1
```

Turn it off again with `?devoffline=0`. This only works under `npm run dev` and does nothing on the live site.
You must have logged in once while online.

## Settings (environment variables)

`src/supabaseClient.js` already contains the project's public Supabase URL and anon key, so the site works without any settings.
To use a different Supabase project, set these in a `.env.local` file (locally) or in Vercel under Settings → Environment Variables:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Never commit `.env` or `.env.local` (they are listed in `.gitignore`).

## Deploy to Vercel

**With the command line** (from this folder):

```
vercel link        (once, choose the existing project: farmlinkproject)
vercel --prod
```

**With GitHub:** import the repository in Vercel. It detects Vite, runs `npm run build` and serves `dist`.
Connect it once (`vercel git connect`, or Settings → Git) to deploy on every push.

`vercel.json` points `/`, `/home.html`, `/dashboard.html` and `/sell-Product.html` at the React app (`app/index.html`).

## Update the code on GitHub

```
git add .
git commit -m "describe the change"
git push
```

## Folder structure

```
app/             entry HTML of the React app
src/pages/       Home.jsx, Dashboard.jsx, SellProduct.jsx
src/components/  navbars, product cards, filters, feature dock, cart / payment / driver / tracker modals, account modal
src/lib/         auth, cart, wishlist, theme, toast, live catalogue (Supabase)
src/data/        product and livestock catalogue
src/styles.css   all styles
public/          original pages, CSS, JS, SQL files and images
legacy-backup/   old versions of the three converted pages
vercel.json      Vercel build and URL settings
```

## Notes

- The SQL files in `public/` (`create_profiles_table.sql`, `admin_setup.sql` and others) set up the Supabase tables.
