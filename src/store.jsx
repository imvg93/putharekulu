import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS, COUPONS, SHOP, ORDER_STATUSES, buildSeed, priceFor } from './config/shop'
import { translate } from './i18n'

const KEY = 'naidu-putharekulu-demo-v1'

function freshState(lang = 'en') {
  const { orders, enquiries } = buildSeed()
  return {
    lang,
    products: PRODUCTS.map((p) => ({ ...p, image: null })),
    coupons: COUPONS.map((c) => ({ ...c })),
    orders,
    enquiries,
    cart: [],
    myOrders: [],
    nextOrder: 1001 + orders.length,
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return freshState()
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState(null)
  const fromOtherTab = useRef(false)
  const toastTimer = useRef()

  const notify = useCallback((msg, tone = 'ok') => {
    clearTimeout(toastTimer.current)
    setToast({ msg, tone, id: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  // Persist every change, and keep other open tabs (e.g. /admin) in sync.
  useEffect(() => {
    if (fromOtherTab.current) { fromOtherTab.current = false; return }
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { notify('Browser storage is full. Remove a photo or reset the demo.', 'err') }
  }, [state, notify])

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== KEY || !e.newValue) return
      try { fromOtherTab.current = true; setState(JSON.parse(e.newValue)) } catch {}
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    document.documentElement.lang = state.lang === 'te' ? 'te' : 'en'
    document.documentElement.classList.toggle('lang-te', state.lang === 'te')
  }, [state.lang])


  const api = useMemo(() => {
    const update = (fn) => setState((s) => ({ ...s, ...fn(s) }))
    return {
      setLang: (lang) => update(() => ({ lang })),
      toggleLang: () => update((s) => ({ lang: s.lang === 'en' ? 'te' : 'en' })),

      addToCart: (productId, size, sweetness, qty) =>
        update((s) => {
          const p = s.products.find((x) => x.id === productId)
          const key = [productId, size, sweetness].join('|')
          const price = priceFor(p, size)
          const existing = s.cart.find((l) => l.key === key)
          const cart = existing
            ? s.cart.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty), price } : l))
            : [...s.cart, { key, productId, size, sweetness, qty, price }]
          return { cart }
        }),
      setQty: (key, qty) =>
        update((s) => ({ cart: qty <= 0 ? s.cart.filter((l) => l.key !== key) : s.cart.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)) })),
      clearCart: () => update(() => ({ cart: [] })),

      // `order.id` is taken from state.nextOrder by the caller.
      placeOrder: (order) =>
        update((s) => {
          const now = Date.now()
          const created = { ...order, createdAt: now, status: 'placed', history: [{ status: 'placed', at: now }] }
          return { orders: [...s.orders, created], myOrders: [order.id, ...s.myOrders], cart: [], nextOrder: s.nextOrder + 1 }
        }),
      setOrderStatus: (id, status) =>
        update((s) => ({
          orders: s.orders.map((o) => {
            if (o.id !== id) return o
            const idx = ORDER_STATUSES.indexOf(status)
            const history = ORDER_STATUSES.slice(0, idx + 1).map(
              (st) => o.history.find((h) => h.status === st) || { status: st, at: Date.now() },
            )
            return { ...o, status, history, paid: o.paid || (status === 'delivered') }
          }),
        })),

      saveProduct: (product) =>
        update((s) => {
          const exists = s.products.some((p) => p.id === product.id)
          return { products: exists ? s.products.map((p) => (p.id === product.id ? product : p)) : [...s.products, product] }
        }),
      deleteProduct: (id) => update((s) => ({ products: s.products.filter((p) => p.id !== id), cart: s.cart.filter((l) => l.productId !== id) })),
      toggleStock: (id) => update((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p)) })),

      addEnquiry: (e) => update((s) => ({ enquiries: [{ id: 'EQ' + (302 + s.enquiries.length), createdAt: Date.now(), status: 'new', ...e }, ...s.enquiries] })),
      setEnquiryStatus: (id, status) => update((s) => ({ enquiries: s.enquiries.map((e) => (e.id === id ? { ...e, status } : e)) })),

      saveCoupon: (c) =>
        update((s) => {
          const exists = s.coupons.some((x) => x.code === c.code)
          return { coupons: exists ? s.coupons.map((x) => (x.code === c.code ? c : x)) : [...s.coupons, c] }
        }),
      toggleCoupon: (code) => update((s) => ({ coupons: s.coupons.map((c) => (c.code === code ? { ...c, active: !c.active } : c)) })),
      deleteCoupon: (code) => update((s) => ({ coupons: s.coupons.filter((c) => c.code !== code) })),

      reset: () => setState((s) => freshState(s.lang)),
    }
  }, [])

  const t = useCallback((key, vars) => translate(state.lang, key, vars), [state.lang])
  const L = useCallback((obj) => (obj ? obj[state.lang] || obj.en : ''), [state.lang])

  const value = useMemo(() => ({ ...state, ...api, t, L, notify, toast }), [state, api, t, L, notify, toast])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)

/* Cart / coupon maths shared by cart, checkout and admin. */
export function computeTotals(cart, coupon) {
  const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0)
  let discount = 0
  let freeShip = subtotal >= SHOP.freeDeliveryAbove
  if (coupon) {
    if (coupon.type === 'percent') discount = Math.round((subtotal * coupon.value) / 100)
    if (coupon.type === 'flat') discount = Math.min(coupon.value, subtotal)
    if (coupon.type === 'freeship') freeShip = true
  }
  const delivery = subtotal === 0 || freeShip ? 0 : SHOP.deliveryFee
  return { subtotal, discount, delivery, total: subtotal - discount + delivery }
}

export function checkCoupon(coupons, code, subtotal) {
  const c = coupons.find((x) => x.code === code.trim().toUpperCase())
  if (!c || !c.active) return { error: 'couponInvalid' }
  if (subtotal < c.min) return { error: 'couponMin', min: c.min }
  return { coupon: c }
}
