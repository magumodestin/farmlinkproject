import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { supabase } from '../supabaseClient.js'

const AuthContext = createContext(null)

// On a slow / dropped connection we keep trying for 5 minutes, then tell the user they are offline.
export const OFFLINE_AFTER_MS = 5 * 60 * 1000
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const isNetworkError = (err) =>
  (typeof navigator !== 'undefined' && navigator.onLine === false) ||
  err?.name === 'AuthRetryableFetchError' ||
  /fetch|network|timeout|timed out|load failed|offline/i.test(err?.message || '')

// DEV ONLY (npm run dev, never on the live site): lets you keep working on the UI with the internet off.
//   turn on : open  http://localhost:5173/dashboard.html?devoffline=1
//   turn off: open  http://localhost:5173/dashboard.html?devoffline=0
function devOffline() {
  if (!import.meta.env.DEV) return false
  try {
    const q = new URLSearchParams(window.location.search).get('devoffline')
    if (q === '1') localStorage.setItem('flDevOffline', '1')
    if (q === '0') localStorage.removeItem('flDevOffline')
    return localStorage.getItem('flDevOffline') === '1'
  } catch {
    return false
  }
}

// Runs fn(); on a network error calls onNetworkError (so the UI can say "offline" right away),
// then waits and tries again until `deadline`.
async function withRetry(fn, deadline, onNetworkError) {
  let delay = 1500
  for (;;) {
    try {
      return await Promise.race([
        fn(),
        sleep(Math.max(deadline - Date.now(), 0)).then(() => {
          throw new Error('timeout')
        }),
      ])
    } catch (err) {
      if (!isNetworkError(err) || Date.now() + delay >= deadline) throw err
      if (onNetworkError) onNetworkError(err)
      await sleep(delay)
      delay = Math.min(delay * 1.6, 15000)
    }
  }
}

// getSession can throw briefly (e.g. a browser lock timeout) - try a few times before giving up.
async function getSessionSafe() {
  let lastErr
  for (let i = 0; i < 3; i++) {
    try {
      return await supabase.auth.getSession()
    } catch (e) {
      lastErr = e
      await sleep(700)
    }
  }
  throw lastErr
}

// The saved login lives in localStorage, so this is fast and needs no internet (unless the token must be renewed).
async function readSession() {
  let res = await getSessionSafe()
  if (res.error && isNetworkError(res.error)) throw res.error
  if (!res.data.session) {
    await sleep(1200) // one quick re-check before deciding the user is logged out
    res = await getSessionSafe()
    if (res.error && isNetworkError(res.error)) throw res.error
  }
  if (!res.data.session) {
    // Visible in the browser console (F12): explains why you were sent to the login page.
    console.warn(
      '[FarmLink] No saved login found on ' + window.location.origin +
        (res.error ? ' (' + res.error.message + ')' : '') +
        '. Log in on this same address first.',
    )
  }
  return res.data.session
}

// Built from the session alone, so the page can show immediately.
function baseUser(session) {
  const meta = session.user.user_metadata || {}
  const isAdmin = session.user.app_metadata?.role === 'admin'
  return {
    id: session.user.id,
    email: session.user.email,
    created_at: session.user.created_at,
    full_name: meta.full_name || '',
    phone: meta.phone || '',
    role: isAdmin ? 'admin' : meta.role || 'buyer',
    _baseOnly: true, // profile row not loaded yet
  }
}

async function fetchProfile(userId) {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single()
  if (error && isNetworkError(error)) throw error
  return data || null
}

function mergeUser(base, profile) {
  return {
    ...(profile || {}),
    id: base.id,
    email: base.email,
    created_at: profile?.created_at || base.created_at,
    full_name: profile?.full_name || base.full_name,
    phone: profile?.phone || base.phone,
    role: base.role === 'admin' ? 'admin' : profile?.role || base.role,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [offline, setOffline] = useState(false)
  const run = useRef(0) // ignore results of older, superseded refresh calls
  const everSignedIn = useRef(false) // once signed in, only an explicit sign-out may clear the user
  const loggingOut = useRef(false)

  const refresh = useCallback(async (event) => {
    if (loggingOut.current) return
    const id = ++run.current
    const deadline = Date.now() + OFFLINE_AFTER_MS
    // Browser says there is no connection: show the offline screen straight away (keeps retrying in the background).
    if (typeof navigator !== 'undefined' && navigator.onLine === false) setOffline(true)

    // Step 1: the saved login (fast) -> show the page right away.
    let session
    try {
      session = await withRetry(readSession, deadline, () => id === run.current && setOffline(true))
    } catch (err) {
      if (id !== run.current) return
      console.error('FarmLink auth error:', err)
      if (isNetworkError(err)) setOffline(true)
      else if (!everSignedIn.current) setUser(null)
      setLoading(false)
      return
    }
    if (id !== run.current) return
    if (!session) {
      // A temporary "no session" while using the app must NOT log the user out.
      if (everSignedIn.current && event !== 'SIGNED_OUT') {
        setLoading(false)
        return
      }
      everSignedIn.current = false
      setUser(null)
      setOffline(false)
      setLoading(false)
      return
    }
    const base = baseUser(session)
    everSignedIn.current = true
    if (devOffline()) {
      // developer mode: show the page from the saved login, skip the server check
      setUser((prev) => (prev && prev.id === base.id ? prev : { ...base, _baseOnly: false }))
      setOffline(false)
      setLoading(false)
      return
    }
    try { localStorage.setItem('farmlinkLastRole', base.role) } catch { /* ignore */ }
    setUser((prev) => (prev && prev.id === base.id ? prev : base))
    setOffline(typeof navigator !== 'undefined' && navigator.onLine === false)
    setLoading(false)

    // Step 2: the profile row (needs internet) loads in the background.
    try {
      const profile = await withRetry(() => fetchProfile(session.user.id), deadline, () => id === run.current && setOffline(true))
      if (id !== run.current) return
      const merged = mergeUser(base, profile)
      try { localStorage.setItem('farmlinkLastRole', merged.role) } catch { /* ignore */ }
      setUser(merged)
      setOffline(false)
    } catch (err) {
      if (id !== run.current) return
      console.warn('FarmLink: could not load profile:', err)
      if (isNetworkError(err)) setOffline(true)
    }
  }, [])

  useEffect(() => {
    refresh()
    // Never await Supabase calls inside this callback (it can deadlock the auth lock) - defer instead.
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') return
      if (event === 'SIGNED_IN' && everSignedIn.current) return // tab regained focus etc.
      setTimeout(() => refresh(event), 0)
    })
    const back = () => refresh('online') // connection came back
    const lost = () => { if (!devOffline()) setOffline(true) } // connection dropped while using the site
    window.addEventListener('online', back)
    window.addEventListener('offline', lost)
    return () => {
      data.subscription.unsubscribe()
      window.removeEventListener('online', back)
      window.removeEventListener('offline', lost)
    }
  }, [refresh])

  const logout = useCallback(async ({ to = '/home.html', notice = true } = {}) => {
    loggingOut.current = true
    try {
      await supabase.auth.signOut()
    } catch {
      /* ignore */
    }
    try {
      localStorage.removeItem('farmlinkUser')
      localStorage.removeItem('farmlinkLastRole')
      if (notice) sessionStorage.setItem('farmlinkLoggedOut', '1')
    } catch {
      /* ignore */
    }
    window.location.replace(to)
  }, [])

  return <AuthContext.Provider value={{ user, setUser, loading, offline, refresh, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

export const homeForRole = (role) =>
  role === 'admin'
    ? '/admin.html'
    : role === 'seller'
      ? '/sell-products.html'
      : role === 'driver'
        ? '/driver-dashboard.html'
        : '/dashboard.html'
