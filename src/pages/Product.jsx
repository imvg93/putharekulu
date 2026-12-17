import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ShoppingBag, Clock, Leaf, Share2, Truck, ShieldCheck } from 'lucide-react'
import { useStore } from '../store'
import { BOX_SIZES, SWEETNESS, SWEETNESS_SUGARFREE, CATEGORIES, priceFor, SHOP } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'
import { BackBar, Qty, Stars, ProductCard, WhatsAppIcon, waLink } from '../components/ui'

export default function Product() {
  const { id } = useParams()
  const { products, t, L, addToCart, notify, cart } = useStore()
  const nav = useNavigate()
  const p = products.find((x) => x.id === id)
  const [size, setSize] = useState('b10')
  const sweetOpts = p?.category === 'sugarfree' ? SWEETNESS_SUGARFREE : SWEETNESS
  const [sweet, setSweet] = useState(sweetOpts[0].id)
  const [qty, setQty] = useState(1)

  if (!p) {
    return (
      <div>
        <BackBar title={t('menu')} />
        <div className="p-10 text-center">
          <p className="font-serif text-2xl font-bold text-maroon-800">This sweet is no longer on the menu.</p>
          <Link to="/menu" className="btn-primary mt-5">{t('browseMenu')}</Link>
        </div>
      </div>
    )
  }

  const unit = priceFor(p, p.fixedBox ? null : size)
  const total = unit * qty
  const cat = CATEGORIES.find((c) => c.id === p.category)
  const related = products.filter((x) => x.id !== p.id && x.category === p.category).concat(products.filter((x) => x.bestseller && x.category !== p.category)).slice(0, 4)
  const count = cart.reduce((s, l) => s + l.qty, 0)

  const add = (go) => {
    addToCart(p.id, p.fixedBox ? null : size, sweet, qty)
    notify(t('added'))
    if (go) nav('/cart')
  }

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: L(p.name), text: L(p.short), url })
      else { await navigator.clipboard.writeText(url); notify('Link copied') }
    } catch {}
  }

  return (
    <div className="pb-24">
      <BackBar
        title=""
        right={
          <div className="flex gap-2">
            <button onClick={share} aria-label="Share" className="tap grid h-11 w-11 place-items-center rounded-full bg-cream-50 text-maroon-800 shadow-sm ring-1 ring-cream-300"><Share2 className="h-5 w-5" /></button>
            <Link to="/cart" aria-label={t('cart')} className="tap relative grid h-11 w-11 place-items-center rounded-full bg-maroon-800 text-cream-50 shadow-sm">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span key={count} className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-sindoor-500 px-1 text-[11px] font-bold">{count}</span>}
            </Link>
          </div>
        }
      />

      <div className="md:grid md:grid-cols-2 md:gap-10 md:px-5">
        <div className="px-5 md:sticky md:top-[140px] md:self-start md:px-0">
          <div className="relative aspect-square animate-fade-in overflow-hidden rounded-[32px] shadow-xl ring-1 ring-gold-300/50">
            <SweetArt variant={p.art} image={p.image} label={L(p.name)} />
            {!p.inStock && <div className="absolute inset-0 grid place-items-center bg-cream-50/60"><span className="rounded-full bg-ink/85 px-4 py-2 text-sm font-bold uppercase text-cream-50">{t('soldOut')}</span></div>}
            <span className="absolute left-4 top-4 rounded-full bg-cream-50/90 px-3 py-1.5 text-xs font-bold text-maroon-800 backdrop-blur">{L(cat?.name)}</span>
          </div>
        </div>

        <div className="px-5 pt-5 md:px-0 md:pt-0">
          <h1 className="animate-fade-up font-serif text-[34px] font-bold leading-[1.05] text-maroon-800">{L(p.name)}</h1>
          <p className="mt-1.5 text-[15px] text-ink/65">{L(p.short)}</p>
          <div className="mt-2.5 flex items-center gap-2 text-sm">
            <Stars value={p.rating} /> <b className="text-maroon-800">{p.rating}</b> <span className="text-ink/50">({p.reviews.toLocaleString('en-IN')})</span>
            <span className={`ml-auto rounded-full px-2.5 py-1 text-xs font-bold ${p.inStock ? 'bg-leaf/10 text-leaf' : 'bg-sindoor-500/10 text-sindoor-600'}`}>{p.inStock ? t('inStock') : t('soldOut')}</span>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-maroon-800">{inr(unit)}</span>
            {p.mrp > p.price && <s className="text-ink/40">{inr(Math.round((unit * p.mrp) / p.price / 10) * 10)}</s>}
            <span className="text-xs font-semibold text-ink/45">Sample price</span>
          </div>

          <div className="gold-rule my-5" />

          {!p.fixedBox && (
            <div className="mb-5">
              <div className="label">{t('boxSize')}</div>
              <div className="grid grid-cols-3 gap-2">
                {BOX_SIZES.map((b) => (
                  <button key={b.id} onClick={() => setSize(b.id)} className={`tap rounded-2xl border-2 px-2 py-3 text-center transition ${size === b.id ? 'border-maroon-800 bg-maroon-800 text-cream-50 shadow-lg' : 'border-cream-300 bg-cream-50 text-maroon-800'}`}>
                    <div className="text-sm font-bold">{L(b.label)}</div>
                    <div className={`text-xs ${size === b.id ? 'text-turmeric-300' : 'text-ink/50'}`}>{inr(priceFor(p, b.id))}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {p.category !== 'gift' && (
            <div className="mb-5">
              <div className="label">{t('sweetness')}</div>
              <div className="flex flex-wrap gap-2">
                {sweetOpts.map((s) => (
                  <button key={s.id} onClick={() => setSweet(s.id)} className={`chip ${sweet === s.id ? 'chip-on' : 'chip-off'}`}>{L(s.label)}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6 flex items-center justify-between">
            <div className="label !mb-0">{t('quantity')}</div>
            <Qty value={qty} onChange={(v) => setQty(Math.max(1, Math.min(99, v)))} />
          </div>

          <div className="card divide-y divide-cream-200 overflow-hidden">
            <div className="p-4">
              <div className="mb-1 font-serif text-lg font-bold text-maroon-800">{t('about')}</div>
              <p className="text-sm leading-relaxed text-ink/75">{L(p.desc)}</p>
            </div>
            <div className="flex gap-3 p-4">
              <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
              <div><div className="text-sm font-bold text-maroon-800">{t('ingredients')}</div><p className="text-sm text-ink/70">{L(p.ingredients)}</p></div>
            </div>
            <div className="flex gap-3 p-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div><div className="text-sm font-bold text-maroon-800">{t('shelfLife')}</div><p className="text-sm text-ink/70">{L(p.shelf)}</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3 p-4 text-xs font-semibold text-ink/70">
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-maroon-700" /> {t('panIndia')}</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-maroon-700" /> {t('pureGhee')}</span>
            </div>
          </div>

          <a href={waLink(`Hi! I'd like to order ${qty} × ${p.name.en}${p.fixedBox ? '' : ` (${BOX_SIZES.find((b) => b.id === size).label.en})`}.`)} target="_blank" rel="noreferrer" className="tap mt-4 flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#25D366] font-bold text-[#128C7E]">
            <WhatsAppIcon /> {t('orderOnWhatsApp')}
          </a>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="section-title mb-4 px-5">{t('youMayLike')}</h2>
        <div className="no-scrollbar flex gap-3.5 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-4">
          {related.map((r, i) => <div key={r.id} className="w-[46%] min-w-[168px] shrink-0 md:w-auto"><ProductCard p={r} i={i} /></div>)}
        </div>
      </section>

      {/* Sticky add bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold-300/40 bg-cream-50/95 backdrop-blur-lg safe-bottom">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="leading-tight">
            <div className="text-xs text-ink/50">{t('total')}</div>
            <div className="text-xl font-extrabold text-maroon-800">{inr(total)}</div>
          </div>
          <button disabled={!p.inStock} onClick={() => add(false)} className="btn-ghost ml-auto !h-[52px] !px-4 disabled:opacity-40">
            <ShoppingBag className="h-5 w-5" /><span className="max-[360px]:hidden">{t('add')}</span>
          </button>
          <button disabled={!p.inStock} onClick={() => add(true)} className="btn-primary !h-[52px] flex-1 md:max-w-xs">
            {p.inStock ? t('orderNow') : t('soldOut')}
          </button>
        </div>
      </div>
    </div>
  )
}
