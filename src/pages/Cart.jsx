import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, Trash2, Truck } from 'lucide-react'
import { useStore, computeTotals } from '../store'
import { SHOP } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'
import { Qty, lineLabel, WhatsAppIcon, waLink } from '../components/ui'

export default function Cart() {
  const { cart, products, t, L, setQty, clearCart } = useStore()
  const nav = useNavigate()
  const totals = computeTotals(cart, null)
  const left = SHOP.freeDeliveryAbove - totals.subtotal
  const progress = Math.min(100, (totals.subtotal / SHOP.freeDeliveryAbove) * 100)

  if (!cart.length) {
    return (
      <div className="flex flex-col items-center px-8 pt-16 text-center">
        <div className="grid h-28 w-28 animate-pop place-items-center rounded-full bg-cream-200 text-maroon-800">
          <ShoppingBag className="h-12 w-12" strokeWidth={1.5} />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-bold text-maroon-800">{t('emptyCart')}</h1>
        <p className="mt-2 text-ink/60">{t('emptyCartSub')}</p>
        <Link to="/menu" className="btn-primary mt-6 h-14 px-8">{t('browseMenu')}</Link>
      </div>
    )
  }

  const waText = 'Hi Naidu Putharekulu! I would like to order:\n' +
    cart.map((l) => { const p = products.find((x) => x.id === l.productId); return `• ${l.qty} × ${p?.name.en}${l.size ? ` (${lineLabel(l, p, (o) => o?.en)})` : ''} = ${inr(l.price * l.qty)}` }).join('\n') +
    `\nTotal: ${inr(totals.total)}`

  return (
    <div className="pt-2 md:grid md:grid-cols-[minmax(0,1fr)_320px] md:gap-6 md:px-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
      <div className="min-w-0">
        <div className="flex items-end justify-between px-5 md:px-0">
          <h1 className="section-title !text-[34px]">{t('yourCart')}</h1>
          <button onClick={() => { if (confirm('Remove all items from the cart?')) clearCart() }} className="tap pb-1 text-sm font-semibold text-sindoor-600">{t('remove')} {t('all').toLowerCase()}</button>
        </div>

        <div className="mx-5 mt-4 rounded-2xl bg-turmeric-100 p-3.5 md:mx-0">
          <div className="flex items-center gap-2 text-sm font-semibold text-maroon-800">
            <Truck className="h-4 w-4" />
            {left > 0 ? t('freeDeliveryMsg', { x: inr(left) }) : t('freeDeliveryOk')}
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream-50">
            <div className="h-full rounded-full bg-gradient-to-r from-turmeric-500 to-maroon-700 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <ul className="mt-4 space-y-3 px-5 md:px-0">
          {cart.map((l, i) => {
            const p = products.find((x) => x.id === l.productId)
            if (!p) return null
            return (
              <li key={l.key} className="card flex animate-fade-up gap-3 p-3" style={{ animationDelay: `${i * 40}ms` }}>
                <Link to={`/product/${p.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
                  <SweetArt variant={p.art} image={p.image} />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start gap-2">
                    <Link to={`/product/${p.id}`} className="line-clamp-2 flex-1 font-serif text-lg font-bold leading-tight text-maroon-800">{L(p.name)}</Link>
                    <button onClick={() => setQty(l.key, 0)} aria-label={t('remove')} className="tap -mr-1 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/40 hover:text-sindoor-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <div className="text-xs text-ink/55">{lineLabel(l, p, L)}</div>
                  {!p.inStock && <div className="text-xs font-bold text-sindoor-600">{t('soldOut')}</div>}
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="font-extrabold text-maroon-800">{inr(l.price * l.qty)}</span>
                    <Qty small value={l.qty} onChange={(v) => setQty(l.key, v)} />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <aside className="mx-5 mt-5 md:mx-0 md:mt-14">
        <div className="card p-5 md:sticky md:top-[90px]">
          <Row k={t('subtotal')} v={inr(totals.subtotal)} />
          <Row k={t('delivery')} v={totals.delivery ? inr(totals.delivery) : <span className="font-bold text-leaf">{t('free')}</span>} />
          <div className="gold-rule my-3" />
          <Row k={<b className="text-maroon-800">{t('total')}</b>} v={<b className="text-xl text-maroon-800">{inr(totals.total)}</b>} />
          <p className="mt-1 text-xs text-ink/45">Coupons can be applied at checkout.</p>
          <button disabled={cart.some((l) => !products.find((p) => p.id === l.productId)?.inStock)} onClick={() => nav('/checkout')} className="btn-primary mt-4 h-14 w-full text-base">
            {t('checkout')} · {inr(totals.total)}
          </button>
          <a href={waLink(waText)} target="_blank" rel="noreferrer" className="tap mt-2.5 flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#25D366] font-bold text-[#128C7E]">
            <WhatsAppIcon /> {t('orderOnWhatsApp')}
          </a>
        </div>
      </aside>
    </div>
  )
}

function Row({ k, v }) {
  return <div className="flex items-center justify-between py-1.5 text-[15px] text-ink/75"><span>{k}</span><span>{v}</span></div>
}
