import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, Minus, Plus, Star, X, ChevronLeft } from 'lucide-react'
import { useStore } from '../store'
import { SHOP, ORDER_STATUSES, BOX_SIZES, SWEETNESS, SWEETNESS_SUGARFREE } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from './SweetArt'

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.17-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export const waLink = (text) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`

export function Stars({ value, size = 'h-3.5 w-3.5' }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-turmeric-500">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${size} ${i <= Math.round(value) ? 'fill-turmeric-500' : 'fill-none opacity-40'}`} />
      ))}
    </span>
  )
}

export function Qty({ value, onChange, small }) {
  const s = small ? 'h-8 w-8' : 'h-11 w-11'
  return (
    <div className="inline-flex items-center rounded-full bg-cream-200 p-1">
      <button aria-label="Decrease" onClick={() => onChange(value - 1)} className={`tap ${s} grid place-items-center rounded-full bg-cream-50 text-maroon-800 shadow-sm`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className={`${small ? 'w-7 text-sm' : 'w-10'} text-center font-bold tabular-nums text-maroon-800`}>{value}</span>
      <button aria-label="Increase" onClick={() => onChange(value + 1)} className={`tap ${s} grid place-items-center rounded-full bg-maroon-800 text-cream-50 shadow-sm`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}

export function BackBar({ title, right }) {
  const nav = useNavigate()
  return (
    <div className="sticky top-0 z-30 flex h-14 items-center gap-2 bg-cream-100/90 px-3 backdrop-blur-md md:top-[68px]">
      <button onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))} aria-label="Back" className="tap grid h-11 w-11 place-items-center rounded-full bg-cream-50 text-maroon-800 shadow-sm ring-1 ring-cream-300">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <h1 className="flex-1 truncate font-serif text-2xl font-bold text-maroon-800">{title}</h1>
      {right}
    </div>
  )
}

export function Sheet({ open, onClose, children, title }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center">
      <div className="absolute inset-0 animate-fade-in bg-maroon-950/55 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative max-h-[88vh] w-full max-w-lg animate-sheet overflow-y-auto rounded-t-[28px] bg-cream-50 p-5 pb-8 safe-bottom md:animate-pop md:rounded-[28px]">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-cream-300 md:hidden" />
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-2xl font-bold text-maroon-800">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="tap grid h-10 w-10 place-items-center rounded-full bg-cream-200 text-maroon-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return (
    <div key={toast.id} className="pointer-events-none fixed inset-x-0 top-3 z-[80] flex justify-center px-4">
      <div className={`flex animate-fade-up items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-xl ${toast.tone === 'err' ? 'bg-sindoor-600 text-white' : 'bg-maroon-900 text-cream-50'}`}>
        {toast.tone !== 'err' && <span className="grid h-5 w-5 place-items-center rounded-full bg-turmeric-500 text-maroon-900"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>}
        {toast.msg}
      </div>
    </div>
  )
}

export function ProductCard({ p, i = 0 }) {
  const { L, t, addToCart, notify } = useStore()
  const defaultSweet = p.category === 'sugarfree' ? 'nosugar' : 'regular'
  const off = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0
  return (
    <div className="card group flex animate-fade-up flex-col overflow-hidden" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
      <Link to={`/product/${p.id}`} className="relative block aspect-square overflow-hidden">
        <div className="h-full w-full transition duration-500 group-hover:scale-105">
          <SweetArt variant={p.art} image={p.image} label={L(p.name)} />
        </div>
        {p.bestseller && <span className="absolute left-2.5 top-2.5 rounded-full bg-maroon-800/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-turmeric-300 backdrop-blur">★ {t('bestseller')}</span>}
        {!p.inStock && (
          <div className="absolute inset-0 grid place-items-center bg-cream-50/60 backdrop-blur-[1px]">
            <span className="rounded-full bg-ink/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cream-50">{t('soldOut')}</span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-3.5">
        <Link to={`/product/${p.id}`} className="line-clamp-2 font-serif text-[19px] font-bold leading-[1.15] text-maroon-800">{L(p.name)}</Link>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-ink/55">
          <Stars value={p.rating} size="h-3 w-3" /> <span className="font-semibold text-ink/70">{p.rating}</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-1 pt-2.5">
          <div className="leading-tight">
            <div className="text-[17px] font-extrabold text-maroon-800">{inr(p.price)}</div>
            {off > 0 && <div className="text-[11px] text-ink/45"><s>{inr(p.mrp)}</s> <span className="font-bold text-leaf">{off}% {t('off')}</span></div>}
          </div>
          <button
            disabled={!p.inStock}
            onClick={() => { addToCart(p.id, p.fixedBox ? null : 'b10', defaultSweet, 1); notify(t('added')) }}
            className="tap grid h-10 w-10 shrink-0 place-items-center rounded-full bg-turmeric-500 text-maroon-900 shadow-md disabled:bg-cream-300 disabled:text-ink/40"
            aria-label={t('addToCart')}
          >
            <Plus className="h-5 w-5" strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </div>
  )
}

export function lineLabel(line, product, L) {
  const parts = []
  if (line.size) parts.push(L(BOX_SIZES.find((b) => b.id === line.size)?.label))
  const sw = [...SWEETNESS, ...SWEETNESS_SUGARFREE].find((s) => s.id === line.sweetness)
  if (sw && product?.category !== 'gift') parts.push(L(sw.label))
  return parts.join(' · ')
}

export function StatusTimeline({ order, compact }) {
  const { t } = useStore()
  const idx = ORDER_STATUSES.indexOf(order.status)
  const fmt = (ts) => new Date(ts).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
  return (
    <ol className="relative">
      {ORDER_STATUSES.map((s, i) => {
        const done = i <= idx
        const current = i === idx
        const h = order.history.find((x) => x.status === s)
        return (
          <li key={s} className={`relative flex gap-3.5 ${compact ? 'pb-4' : 'pb-6'} last:pb-0`}>
            {i < ORDER_STATUSES.length - 1 && (
              <span className={`absolute left-[15px] top-8 h-[calc(100%-28px)] w-0.5 rounded ${i < idx ? 'bg-maroon-700' : 'bg-cream-300'}`} />
            )}
            <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${done ? 'bg-maroon-800 text-turmeric-400' : 'border-2 border-cream-300 bg-cream-50 text-cream-300'} ${current ? 'ring-4 ring-turmeric-300/60' : ''}`}>
              {done ? <Check className="h-4 w-4" strokeWidth={3} /> : <span className="h-2 w-2 rounded-full bg-cream-300" />}
              {current && s !== 'delivered' && <span className="absolute inset-0 animate-ping rounded-full bg-turmeric-400/40" />}
            </span>
            <div className="pt-1">
              <div className={`font-bold ${done ? 'text-maroon-800' : 'text-ink/40'}`}>{t(s)}</div>
              {h && <div className="text-xs text-ink/50">{fmt(h.at)}</div>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function StatusBadge({ status }) {
  const { t } = useStore()
  const tone = {
    placed: 'bg-sindoor-500/10 text-sindoor-600',
    preparing: 'bg-turmeric-500/20 text-turmeric-600',
    packed: 'bg-gold-500/20 text-gold-600',
    shipped: 'bg-sky-600/10 text-sky-700',
    delivered: 'bg-leaf/10 text-leaf',
  }[status]
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${tone}`}>{t(status)}</span>
}

export function SectionHead({ title, sub, to, cta }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3 px-5">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="mt-0.5 text-sm text-ink/60">{sub}</p>}
      </div>
      {to && <Link to={to} className="tap shrink-0 pb-1 text-sm font-bold text-sindoor-600">{cta} →</Link>}
    </div>
  )
}
