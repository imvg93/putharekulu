import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Package, Search, ChevronRight, MapPin, CalendarDays, Gift, Radio, CreditCard } from 'lucide-react'
import { useStore } from '../store'
import { ORDER_STATUSES } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'
import { BackBar, StatusTimeline, StatusBadge, lineLabel, WhatsAppIcon, waLink } from '../components/ui'

export function OrdersPage() {
  const { orders, myOrders, products, t, L, notify } = useStore()
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const mine = myOrders.map((id) => orders.find((o) => o.id === id)).filter(Boolean)

  const find = (e) => {
    e.preventDefault()
    const id = q.trim().toUpperCase().replace(/^#/, '')
    const hit = orders.find((o) => o.id === id || o.id === 'NP' + id)
    if (hit) nav(`/order/${hit.id}`)
    else notify(t('notFound'), 'err')
  }

  return (
    <div className="px-5 pt-2">
      <h1 className="section-title !text-[34px]">{t('myOrders')}</h1>

      <form onSubmit={find} className="card mt-4 p-4">
        <div className="label">{t('findOrder')}</div>
        <div className="flex gap-2">
          <input className="field flex-1 uppercase" placeholder={t('findOrderPh')} value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn-primary !w-12 !px-0" aria-label={t('trackOrder')}><Search className="h-5 w-5" /></button>
        </div>
      </form>

      {mine.length ? (
        <ul className="mt-5 space-y-3">
          {mine.map((o, i) => {
            const idx = ORDER_STATUSES.indexOf(o.status)
            const first = products.find((p) => p.id === o.lines[0]?.productId)
            return (
              <li key={o.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                <Link to={`/order/${o.id}`} className="card tap flex items-center gap-3 p-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl"><SweetArt variant={first?.art} image={first?.image} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2"><span className="font-bold text-maroon-800">#{o.id}</span><StatusBadge status={o.status} /></div>
                    <div className="mt-0.5 truncate text-xs text-ink/55">{o.lines.length} {t('items')} · {inr(o.total)} · {new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
                    <div className="mt-2 flex gap-1">
                      {ORDER_STATUSES.map((s, k) => <span key={s} className={`h-1.5 flex-1 rounded-full ${k <= idx ? 'bg-maroon-700' : 'bg-cream-300'}`} />)}
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-ink/30" />
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="mt-10 flex flex-col items-center text-center">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-cream-200 text-maroon-800"><Package className="h-10 w-10" strokeWidth={1.5} /></div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-maroon-800">{t('noOrders')}</h2>
          <p className="mt-1 text-sm text-ink/60">{t('noOrdersSub')}</p>
          <Link to="/menu" className="btn-primary mt-5">{t('browseMenu')}</Link>
          <p className="mt-6 text-xs text-ink/45">Tip: try tracking sample order <button onClick={() => nav(`/order/${orders[orders.length - 1]?.id}`)} className="font-bold text-sindoor-600 underline">#{orders[orders.length - 1]?.id}</button></p>
        </div>
      )}
    </div>
  )
}

/* Confetti made of tiny putharekulu-coloured pieces. */
function Celebrate() {
  const colors = ['#f6ac1c', '#e3232b', '#c9a14a', '#4a1310', '#fad27f']
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      <style>{`@keyframes fall{0%{transform:translateY(-20px) rotate(0)}100%{transform:translateY(105vh) rotate(720deg);opacity:.2}}`}</style>
      {Array.from({ length: 46 }).map((_, i) => (
        <span key={i} className="absolute top-0 block rounded-sm" style={{
          left: `${(i * 37) % 100}%`, width: 6 + (i % 4) * 2, height: 10 + (i % 3) * 3, background: colors[i % colors.length],
          animation: `fall ${2.2 + (i % 5) * 0.4}s ${(i % 10) * 0.08}s cubic-bezier(.3,.6,.5,1) forwards`,
        }} />
      ))}
    </div>
  )
}

export function OrderPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const isNew = params.get('new') === '1'
  const { orders, products, t, L, lang } = useStore()
  const o = orders.find((x) => x.id === id)

  if (!o) {
    return (
      <div>
        <BackBar title={t('trackOrder')} />
        <div className="p-10 text-center"><p className="font-serif text-2xl font-bold text-maroon-800">{t('notFound')}</p><Link to="/orders" className="btn-primary mt-5">{t('myOrders')}</Link></div>
      </div>
    )
  }

  const dateStr = new Date(o.deliveryDate + 'T00:00').toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
  const shareText = `My Naidu Putharekulu order #${o.id} (${inr(o.total)}) is ${o.status}! 🍯`

  return (
    <div className="pb-10">
      {isNew && <Celebrate />}
      <BackBar title={`#${o.id}`} right={<StatusBadge status={o.status} />} />

      <div className="space-y-4 px-4 md:grid md:grid-cols-2 md:gap-6 md:space-y-0 md:px-5">
        <div className="space-y-4">
          {isNew && (
            <div className="relative animate-pop overflow-hidden rounded-[28px] bg-maroon-800 p-6 text-center text-cream-50">
              <div className="kolam-bg absolute inset-0 opacity-60" />
              <div className="relative">
                <img src="./logo.jpg" alt="" className="mx-auto h-20 w-20 rounded-2xl object-cover ring-4 ring-turmeric-500/60" />
                <h1 className="mt-4 font-serif text-4xl font-bold text-turmeric-300">{t('orderPlaced')}</h1>
                <p className="mx-auto mt-2 max-w-xs text-sm text-cream-50/80">{t('thankYou', { name: o.customer.name.split(' ')[0] })}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">{t('orderId')}: <b className="tracking-wider text-turmeric-300">#{o.id}</b></div>
              </div>
            </div>
          )}

          <div className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-maroon-800">{t('trackOrder')}</h2>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-leaf"><Radio className="h-3.5 w-3.5 animate-pulse" /> {t('statusLive')}</span>
            </div>
            <StatusTimeline order={o} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Info icon={<CalendarDays className="h-4 w-4" />} k={t('expected')} v={dateStr} />
            <Info icon={<CreditCard className="h-4 w-4" />} k={t('payment')} v={`${o.payment === 'cod' ? 'COD' : o.payment.toUpperCase()} · ${o.paid ? t('paid') : t('payOnDelivery')}`} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="mb-3 font-serif text-xl font-bold text-maroon-800">{t('orderSummary')}</h3>
            <ul className="space-y-3">
              {o.lines.map((l, i) => {
                const p = products.find((x) => x.id === l.productId)
                return (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl"><SweetArt variant={p?.art || 'gift'} image={p?.image} /></div>
                    <div className="min-w-0 flex-1 leading-tight"><div className="truncate text-sm font-bold text-maroon-800">{p ? L(p.name) : l.productId}</div><div className="text-xs text-ink/50">{l.qty} × {lineLabel(l, p, L) || inr(l.price)}</div></div>
                    <div className="text-sm font-bold">{inr(l.price * l.qty)}</div>
                  </li>
                )
              })}
            </ul>
            <div className="gold-rule my-3" />
            <div className="space-y-1 text-sm text-ink/70">
              <div className="flex justify-between"><span>{t('subtotal')}</span><span>{inr(o.subtotal)}</span></div>
              {o.discount > 0 && <div className="flex justify-between"><span>{t('discount')} ({o.coupon})</span><span className="font-bold text-leaf">−{inr(o.discount)}</span></div>}
              <div className="flex justify-between"><span>{t('delivery')}</span><span>{o.delivery ? inr(o.delivery) : t('free')}</span></div>
              <div className="flex justify-between pt-1 text-base font-extrabold text-maroon-800"><span>{t('total')}</span><span>{inr(o.total)}</span></div>
            </div>
          </div>

          <div className="card space-y-3 p-5 text-sm">
            <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" /><div><div className="font-bold text-maroon-800">{t('deliverTo')}</div><div className="text-ink/70">{o.customer.name} · +91 {o.customer.phone}<br />{o.customer.address}, {o.customer.city} {o.customer.pincode}</div></div></div>
            {o.giftMessage && <div className="flex gap-3"><Gift className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" /><p className="rounded-2xl bg-turmeric-100 px-4 py-3 font-serif text-lg italic text-maroon-800">“{o.giftMessage}”</p></div>}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <a href={waLink(shareText)} target="_blank" rel="noreferrer" className="tap flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] font-bold text-white"><WhatsAppIcon /> {t('shareWhatsApp')}</a>
            <Link to="/menu" className="btn-ghost">{t('continueShopping')}</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function Info({ icon, k, v }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink/50">{icon} {k}</div>
      <div className="mt-1 text-sm font-bold leading-snug text-maroon-800">{v}</div>
    </div>
  )
}
