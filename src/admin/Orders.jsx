import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Search, Phone, ChevronLeft, MapPin, Gift, CalendarDays, CreditCard, ExternalLink, Check } from 'lucide-react'
import { useStore } from '../store'
import { ORDER_STATUSES } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'
import { StatusBadge, lineLabel, WhatsAppIcon, StatusTimeline } from '../components/ui'
import { nextStatus, timeAgo } from './Dashboard'

export function AdminOrders() {
  const { orders, t, setOrderStatus, notify } = useStore()
  const [params, setParams] = useSearchParams()
  const status = params.get('status') || 'active'
  const [q, setQ] = useState('')

  const counts = useMemo(() => {
    const c = { all: orders.length, active: 0 }
    ORDER_STATUSES.forEach((s) => (c[s] = 0))
    orders.forEach((o) => { c[o.status]++; if (o.status !== 'delivered') c.active++ })
    return c
  }, [orders])

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    return orders
      .filter((o) => status === 'all' || (status === 'active' ? o.status !== 'delivered' : o.status === status))
      .filter((o) => !query || [o.id, o.customer.name, o.customer.phone, o.customer.city].join(' ').toLowerCase().includes(query))
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [orders, status, q])

  const tabs = ['active', 'placed', 'preparing', 'packed', 'shipped', 'delivered', 'all']

  return (
    <div>
      <h1 className="font-serif text-[34px] font-bold text-maroon-800">Orders</h1>
      <p className="text-sm text-ink/55">Status changes show up instantly on the customer's tracking page.</p>
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-800/50" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order ID, name, phone, city" className="field !rounded-full pl-12" />
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
        {tabs.map((s) => (
          <button key={s} onClick={() => setParams(s === 'active' ? {} : { status: s }, { replace: true })} className={`chip ${status === s ? 'chip-on' : 'chip-off'}`}>
            {s === 'active' ? 'Active' : s === 'all' ? 'All' : t(s)} <span className={`rounded-full px-1.5 text-[11px] ${status === s ? 'bg-white/20' : 'bg-cream-200'}`}>{counts[s]}</span>
          </button>
        ))}
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {list.map((o) => {
          const nx = nextStatus(o.status)
          return (
            <li key={o.id} className="card animate-fade-up p-4">
              <Link to={`/admin/orders/${o.id}`} className="block">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-maroon-800">#{o.id}</span>
                  <StatusBadge status={o.status} />
                  {!o.sample && <span className="rounded-full bg-turmeric-500 px-2 py-0.5 text-[10px] font-extrabold uppercase text-maroon-900">Live</span>}
                  <span className="ml-auto text-xs text-ink/45">{timeAgo(o.createdAt)}</span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-ink/80">{o.customer.name} <span className="font-normal text-ink/50">· {o.customer.city}</span></div>
                <div className="text-xs text-ink/55">{o.lines.reduce((s, l) => s + l.qty, 0)} boxes · {o.payment === 'cod' ? 'COD' : o.payment.toUpperCase()} · <b className="text-maroon-800">{inr(o.total)}</b></div>
              </Link>
              <div className="mt-3 flex items-center gap-1">
                {ORDER_STATUSES.map((s, k) => <span key={s} className={`h-1.5 flex-1 rounded-full ${k <= ORDER_STATUSES.indexOf(o.status) ? 'bg-maroon-700' : 'bg-cream-300'}`} />)}
              </div>
              {nx && (
                <button onClick={() => { setOrderStatus(o.id, nx); notify(`#${o.id} → ${t(nx)}`) }} className="btn-primary mt-3 !h-11 w-full !text-sm">
                  Mark as {t(nx)}
                </button>
              )}
            </li>
          )
        })}
      </ul>
      {!list.length && <p className="mt-10 text-center text-ink/50">No orders here.</p>}
    </div>
  )
}

export function AdminOrderDetail() {
  const { id } = useParams()
  const { orders, products, t, L, setOrderStatus, notify } = useStore()
  const o = orders.find((x) => x.id === id)
  if (!o) return <div className="py-10 text-center"><p className="text-ink/60">Order not found.</p><Link to="/admin/orders" className="btn-primary mt-4">Back to orders</Link></div>
  const nx = nextStatus(o.status)
  const msg = `Hello ${o.customer.name.split(' ')[0]} garu, your Naidu Putharekulu order #${o.id} is now: ${t(o.status)}. Thank you! 🙏`

  return (
    <div>
      <Link to="/admin/orders" className="tap inline-flex h-10 items-center gap-1 text-sm font-bold text-maroon-800"><ChevronLeft className="h-5 w-5" /> Orders</Link>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <h1 className="font-serif text-[34px] font-bold text-maroon-800">#{o.id}</h1>
        <StatusBadge status={o.status} />
        <Link to={`/order/${o.id}`} target="_blank" className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-sindoor-600">Customer view <ExternalLink className="h-3.5 w-3.5" /></Link>
      </div>
      <p className="text-sm text-ink/55">Placed {new Date(o.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="mb-3 font-serif text-xl font-bold text-maroon-800">Update status</h2>
            <div className="grid grid-cols-3 gap-1.5 min-[400px]:grid-cols-5">
              {ORDER_STATUSES.map((s, i) => {
                const done = i <= ORDER_STATUSES.indexOf(o.status)
                return (
                  <button key={s} onClick={() => { setOrderStatus(o.id, s); notify(`#${o.id} → ${t(s)}`) }} className={`tap flex flex-col items-center gap-1 rounded-2xl border-2 px-1 py-2.5 text-[10px] font-bold leading-tight ${o.status === s ? 'border-maroon-800 bg-maroon-800 text-turmeric-300' : done ? 'border-maroon-700/30 bg-turmeric-100 text-maroon-800' : 'border-cream-300 text-ink/50'}`}>
                    <span className={`grid h-6 w-6 place-items-center rounded-full ${done ? 'bg-maroon-700 text-cream-50' : 'bg-cream-200'}`}>{done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}</span>
                    {t(s)}
                  </button>
                )
              })}
            </div>
            {nx && <button onClick={() => { setOrderStatus(o.id, nx); notify(`#${o.id} → ${t(nx)}`) }} className="btn-primary mt-4 w-full">Mark as {t(nx)} →</button>}
            <div className="mt-5"><StatusTimeline order={o} compact /></div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card space-y-3 p-5 text-sm">
            <div className="font-serif text-xl font-bold text-maroon-800">{o.customer.name}</div>
            <div className="flex gap-2.5"><MapPin className="h-4 w-4 shrink-0 text-gold-600" />{o.customer.address}, {o.customer.city} {o.customer.pincode}</div>
            <div className="flex gap-2.5"><CalendarDays className="h-4 w-4 shrink-0 text-gold-600" />Deliver by {new Date(o.deliveryDate + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
            <div className="flex gap-2.5"><CreditCard className="h-4 w-4 shrink-0 text-gold-600" />{o.payment === 'cod' ? 'Cash on delivery' : o.payment.toUpperCase()} · <b className={o.paid ? 'text-leaf' : 'text-sindoor-600'}>{o.paid ? 'Paid' : 'To collect'}</b></div>
            {o.giftMessage && <div className="flex gap-2.5"><Gift className="h-4 w-4 shrink-0 text-gold-600" /><i className="font-serif text-base text-maroon-800">“{o.giftMessage}”</i></div>}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a href={`tel:+91${o.customer.phone}`} className="btn-ghost !h-11 !text-sm"><Phone className="h-4 w-4" /> Call</a>
              <a href={`https://wa.me/91${o.customer.phone}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer" className="tap inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-bold text-white"><WhatsAppIcon className="h-4 w-4" /> Update</a>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="mb-3 font-serif text-xl font-bold text-maroon-800">Items</h2>
            <ul className="space-y-3">
              {o.lines.map((l, i) => {
                const p = products.find((x) => x.id === l.productId)
                return (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl"><SweetArt variant={p?.art || 'gift'} image={p?.image} /></div>
                    <div className="min-w-0 flex-1 leading-tight"><div className="truncate text-sm font-bold text-maroon-800">{p ? L(p.name) : l.productId}</div><div className="text-xs text-ink/50">{l.qty} × {lineLabel(l, p, L) || inr(l.price)} @ {inr(l.price)}</div></div>
                    <b className="text-sm">{inr(l.qty * l.price)}</b>
                  </li>
                )
              })}
            </ul>
            <div className="gold-rule my-3" />
            <div className="space-y-1 text-sm text-ink/70">
              <div className="flex justify-between"><span>Subtotal</span><span>{inr(o.subtotal)}</span></div>
              {o.discount > 0 && <div className="flex justify-between"><span>Coupon {o.coupon}</span><span className="text-leaf">−{inr(o.discount)}</span></div>}
              <div className="flex justify-between"><span>Delivery</span><span>{o.delivery ? inr(o.delivery) : 'Free'}</span></div>
              <div className="flex justify-between text-base font-extrabold text-maroon-800"><span>Total</span><span>{inr(o.total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
