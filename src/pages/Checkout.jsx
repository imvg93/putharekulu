import { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { CreditCard, Smartphone, Banknote, Tag, Gift, CalendarDays, Lock, Check, Wand2, X } from 'lucide-react'
import { useStore, computeTotals, checkCoupon } from '../store'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'
import { BackBar, lineLabel } from '../components/ui'

const dayISO = (offset) => {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', color: '#1a73e8' },
  { id: 'phonepe', name: 'PhonePe', color: '#5f259f' },
  { id: 'paytm', name: 'Paytm', color: '#00baf2' },
]

export default function Checkout() {
  const { cart, products, coupons, t, L, lang, placeOrder, nextOrder, notify } = useStore()
  const nav = useNavigate()
  const [f, setF] = useState({ name: '', phone: '', address: '', city: '', pincode: '', date: dayISO(2), gift: '' })
  const [errors, setErrors] = useState({})
  const [code, setCode] = useState('')
  const [coupon, setCoupon] = useState(null)
  const [pay, setPay] = useState('upi')
  const [upiApp, setUpiApp] = useState('gpay')
  const [cardNo, setCardNo] = useState('')
  const [processing, setProcessing] = useState(false)

  const totals = useMemo(() => computeTotals(cart, coupon), [cart, coupon])

  // Drop a coupon that no longer qualifies (cart changed in another tab etc.)
  useEffect(() => {
    if (coupon && totals.subtotal < coupon.min) setCoupon(null)
  }, [coupon, totals.subtotal])

  if (!cart.length && !processing) return <Navigate to="/cart" replace />

  const set = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })) }

  const applyCoupon = (c = code) => {
    if (!c.trim()) return
    const r = checkCoupon(coupons, c, totals.subtotal)
    if (r.error) { notify(t(r.error, { x: inr(r.min || 0) }), 'err'); return }
    setCoupon(r.coupon); setCode(r.coupon.code); notify(`${t('couponApplied')}: ${r.coupon.code}`)
  }

  const fillSample = () => {
    setF({ name: 'Sai Krishna', phone: '9876543210', address: 'Flat 302, Sri Sai Residency, Madhapur', city: 'Hyderabad', pincode: '500081', date: dayISO(2), gift: lang === 'te' ? 'సంక్రాంతి శుభాకాంక్షలు! ప్రేమతో, కృష్ణ' : 'Happy Sankranti, Amma! With love, Krishna' })
    setErrors({})
    if (pay === 'card') setCardNo('4111 1111 1111 1111')
  }

  const validate = () => {
    const e = {}
    if (!f.name.trim()) e.name = t('required')
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10)) || f.phone.replace(/\D/g, '').length < 10) e.phone = t('invalidPhone')
    if (!f.address.trim()) e.address = t('required')
    if (!f.city.trim()) e.city = t('required')
    if (!/^\d{6}$/.test(f.pincode.trim())) e.pincode = t('invalidPin')
    if (!f.date) e.date = t('required')
    if (pay === 'card' && cardNo.replace(/\D/g, '').length < 12) e.card = t('required')
    setErrors(e)
    if (Object.keys(e).length) {
      notify(lang === 'te' ? 'దయచేసి వివరాలు పూర్తి చేయండి' : 'Please complete the highlighted fields', 'err')
      document.getElementById('f-' + Object.keys(e)[0])?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return false
    }
    return true
  }

  const submit = () => {
    if (!validate()) return
    setProcessing(true)
    const id = 'NP' + nextOrder
    setTimeout(() => {
      placeOrder({
        id,
        customer: { name: f.name.trim(), phone: f.phone.replace(/\D/g, '').slice(-10), address: f.address.trim(), city: f.city.trim(), pincode: f.pincode.trim() },
        lines: cart.map(({ productId, size, sweetness, qty, price }) => ({ productId, size, sweetness, qty, price })),
        ...totals,
        coupon: coupon?.code || null,
        payment: pay,
        paid: pay !== 'cod',
        deliveryDate: f.date,
        giftMessage: f.gift.trim(),
      })
      nav(`/order/${id}?new=1`, { replace: true })
    }, pay === 'cod' ? 900 : 1800)
  }

  const err = (k) => errors[k] && <p className="mt-1 text-xs font-semibold text-sindoor-600">{errors[k]}</p>
  const dateChips = [1, 2, 3, 4, 5].map((o) => dayISO(o))
  const part = (iso, o) => new Date(iso + 'T00:00').toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', o)
  const fmtChip = (iso) => new Date(iso + 'T00:00').toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

  return (
    <div className="pb-32">
      <BackBar title={t('checkout')} right={
        <button onClick={fillSample} className="tap inline-flex h-10 items-center gap-1.5 rounded-full bg-turmeric-100 px-3 text-xs font-bold text-maroon-800">
          <Wand2 className="h-4 w-4" /> Demo fill
        </button>
      } />

      <div className="space-y-4 px-4 md:grid md:grid-cols-[minmax(0,1fr)_320px] md:gap-6 md:space-y-0 md:px-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          {/* Address */}
          <Section icon={<span className="font-serif font-bold">1</span>} title={t('deliveryDetails')}>
            <div className="grid gap-3">
              <div id="f-name"><label className="label">{t('name')}</label><input className={`field ${errors.name ? '!border-sindoor-500' : ''}`} value={f.name} onChange={set('name')} autoComplete="name" />{err('name')}</div>
              <div id="f-phone"><label className="label">{t('phone')}</label>
                <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-ink/50">+91</span>
                  <input className={`field pl-14 ${errors.phone ? '!border-sindoor-500' : ''}`} value={f.phone} onChange={set('phone')} inputMode="numeric" maxLength={10} autoComplete="tel-national" />
                </div>{err('phone')}
              </div>
              <div id="f-address"><label className="label">{t('address')}</label><textarea rows={2} className={`field !h-auto py-3 ${errors.address ? '!border-sindoor-500' : ''}`} value={f.address} onChange={set('address')} autoComplete="street-address" />{err('address')}</div>
              <div className="grid grid-cols-2 gap-3">
                <div id="f-city"><label className="label">{t('city')}</label><input className={`field ${errors.city ? '!border-sindoor-500' : ''}`} value={f.city} onChange={set('city')} autoComplete="address-level2" />{err('city')}</div>
                <div id="f-pincode"><label className="label">{t('pincode')}</label><input className={`field ${errors.pincode ? '!border-sindoor-500' : ''}`} value={f.pincode} onChange={set('pincode')} inputMode="numeric" maxLength={6} autoComplete="postal-code" />{err('pincode')}</div>
              </div>
            </div>
          </Section>

          {/* Date */}
          <Section icon={<CalendarDays className="h-4 w-4" />} title={t('deliveryDate')}>
            <div id="f-date" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {dateChips.map((d) => (
                <button key={d} onClick={() => setF((s) => ({ ...s, date: d }))} className={`tap flex h-16 w-[72px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 text-center ${f.date === d ? 'border-maroon-800 bg-maroon-800 text-cream-50' : 'border-cream-300 bg-white text-maroon-800'}`}>
                  <span className="text-[10px] font-semibold uppercase">{part(d, { weekday: 'short' })}</span>
                  <span className="text-lg font-extrabold leading-none">{new Date(d + 'T00:00').getDate()}</span>
                  <span className="text-[10px] font-semibold uppercase">{part(d, { month: 'short' })}</span>
                </button>
              ))}
              <label className={`tap relative flex h-16 w-[86px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 text-[11px] font-bold ${!dateChips.includes(f.date) ? 'border-maroon-800 bg-maroon-800 text-cream-50' : 'border-dashed border-cream-300 text-maroon-800'}`}>
                <CalendarDays className="mb-0.5 h-4 w-4" />{!dateChips.includes(f.date) ? fmtChip(f.date) : 'Pick date'}
                <input type="date" min={dayISO(1)} value={f.date} onChange={set('date')} className="absolute inset-0 opacity-0" aria-label={t('deliveryDate')} />
              </label>
            </div>
          </Section>

          {/* Gift */}
          <Section icon={<Gift className="h-4 w-4" />} title={t('giftMessage')}>
            <textarea rows={2} maxLength={160} placeholder={t('giftPlaceholder')} className="field !h-auto py-3 font-serif !text-lg italic" value={f.gift} onChange={set('gift')} />
            <div className="mt-1 text-right text-xs text-ink/40">{f.gift.length}/160</div>
          </Section>

          {/* Coupon */}
          <Section icon={<Tag className="h-4 w-4" />} title={t('coupon')}>
            {coupon ? (
              <div className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-leaf/50 bg-leaf/5 p-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-white"><Check className="h-5 w-5" /></span>
                <div className="flex-1 leading-tight"><div className="font-extrabold tracking-wider text-leaf">{coupon.code}</div><div className="text-xs text-ink/60">{coupon.desc}</div></div>
                <button onClick={() => { setCoupon(null); setCode('') }} className="tap grid h-9 w-9 place-items-center rounded-full bg-cream-200 text-maroon-800" aria-label={t('remove')}><X className="h-4 w-4" /></button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input className="field flex-1 uppercase tracking-wider" placeholder="WELCOME10" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === 'Enter' && applyCoupon()} />
                  <button onClick={() => applyCoupon()} className="btn-primary !px-5">{t('apply')}</button>
                </div>
                <div className="mt-3 text-xs font-bold uppercase tracking-wider text-ink/45">{t('availableCoupons')}</div>
                <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
                  {coupons.filter((c) => c.active).map((c) => (
                    <button key={c.code} onClick={() => applyCoupon(c.code)} className={`tap shrink-0 rounded-2xl border border-dashed px-3 py-2 text-left ${totals.subtotal >= c.min ? 'border-maroon-700/50 bg-turmeric-100' : 'border-cream-300 opacity-60'}`}>
                      <div className="text-sm font-extrabold tracking-wider text-maroon-800">{c.code}</div>
                      <div className="text-[11px] text-ink/60">{c.desc}</div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </Section>

          {/* Payment */}
          <Section icon={<Lock className="h-4 w-4" />} title={t('payment')}>
            <div className="grid grid-cols-3 gap-2">
              {[['upi', Smartphone, t('upi')], ['card', CreditCard, t('card')], ['cod', Banknote, 'COD']].map(([id, Icon, label]) => (
                <button key={id} onClick={() => setPay(id)} className={`tap flex h-[74px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 font-bold ${pay === id ? 'border-maroon-800 bg-maroon-800 text-cream-50 shadow-lg' : 'border-cream-300 bg-white text-maroon-800'}`}>
                  <Icon className="h-5 w-5" /> <span className="text-sm">{label}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 animate-fade-in" key={pay}>
              {pay === 'upi' && (
                <div className="grid gap-2">
                  {UPI_APPS.map((a) => (
                    <button key={a.id} onClick={() => setUpiApp(a.id)} className={`tap flex h-14 items-center gap-3 rounded-2xl border-2 px-4 text-left font-semibold ${upiApp === a.id ? 'border-maroon-700 bg-turmeric-100' : 'border-cream-300 bg-white'}`}>
                      <span className="grid h-8 w-8 place-items-center rounded-lg text-xs font-extrabold text-white" style={{ background: a.color }}>{a.name[0]}</span>
                      <span className="flex-1 text-maroon-800">{a.name}</span>
                      <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${upiApp === a.id ? 'border-maroon-800 bg-maroon-800' : 'border-cream-300'}`}>{upiApp === a.id && <span className="h-2 w-2 rounded-full bg-turmeric-400" />}</span>
                    </button>
                  ))}
                </div>
              )}
              {pay === 'card' && (
                <div id="f-card" className="grid gap-3">
                  <input className={`field tracking-widest ${errors.card ? '!border-sindoor-500' : ''}`} placeholder={t('cardNumber')} inputMode="numeric" value={cardNo} onChange={(e) => { setCardNo(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()); setErrors((x) => ({ ...x, card: undefined })) }} />
                  <div className="grid grid-cols-2 gap-3"><input className="field" placeholder={t('expiry')} inputMode="numeric" maxLength={5} /><input className="field" placeholder={t('cvv')} inputMode="numeric" maxLength={3} type="password" /></div>
                  {err('card')}
                </div>
              )}
              {pay === 'cod' && <p className="rounded-2xl bg-cream-200 p-3 text-sm text-ink/70">{t('cod')}: {t('payOnDelivery')}. Please keep {inr(totals.total)} ready.</p>}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-ink/50"><Lock className="h-3.5 w-3.5" /> {t('simulated')}</p>
          </Section>
        </div>

        {/* Summary */}
        <aside>
          <div className="card p-5 md:sticky md:top-[140px]">
            <h3 className="mb-3 font-serif text-xl font-bold text-maroon-800">{t('orderSummary')}</h3>
            <ul className="space-y-2.5">
              {cart.map((l) => {
                const p = products.find((x) => x.id === l.productId)
                return (
                  <li key={l.key} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl"><SweetArt variant={p?.art} image={p?.image} /></div>
                    <div className="min-w-0 flex-1 leading-tight"><div className="truncate text-sm font-bold text-maroon-800">{L(p?.name)}</div><div className="text-xs text-ink/50">{l.qty} × {lineLabel(l, p, L) || inr(l.price)}</div></div>
                    <div className="text-sm font-bold">{inr(l.price * l.qty)}</div>
                  </li>
                )
              })}
            </ul>
            <div className="gold-rule my-4" />
            <Row k={t('subtotal')} v={inr(totals.subtotal)} />
            {totals.discount > 0 && <Row k={`${t('discount')} (${coupon.code})`} v={<span className="font-bold text-leaf">−{inr(totals.discount)}</span>} />}
            <Row k={t('delivery')} v={totals.delivery ? inr(totals.delivery) : <span className="font-bold text-leaf">{t('free')}</span>} />
            <div className="mt-2 flex items-center justify-between border-t border-cream-200 pt-3"><b className="text-maroon-800">{t('total')}</b><b className="text-2xl text-maroon-800">{inr(totals.total)}</b></div>
            <button onClick={submit} className="btn-primary mt-4 hidden h-14 w-full text-base md:flex">{pay === 'cod' ? t('placeOrder') : `${t('pay')} ${inr(totals.total)}`}</button>
          </div>
        </aside>
      </div>

      {/* Sticky pay bar (mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold-300/40 bg-cream-50/95 backdrop-blur-lg safe-bottom md:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="leading-tight"><div className="text-xs text-ink/50">{t('total')}</div><div className="text-xl font-extrabold text-maroon-800">{inr(totals.total)}</div></div>
          <button onClick={submit} className="btn-primary h-14 flex-1 text-base">{pay === 'cod' ? t('placeOrder') : `${t('pay')} ${inr(totals.total)}`}</button>
        </div>
      </div>

      {processing && (
        <div className="fixed inset-0 z-[90] grid animate-fade-in place-items-center bg-maroon-950/80 px-8 backdrop-blur-sm">
          <div className="w-full max-w-xs animate-pop rounded-[28px] bg-cream-50 p-7 text-center">
            <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-cream-300 border-t-maroon-800" />
            <p className="mt-5 font-serif text-2xl font-bold text-maroon-800">{pay === 'cod' ? t('placeOrder') + '…' : t('processing')}</p>
            {pay === 'upi' && <p className="mt-1 text-sm text-ink/60">{UPI_APPS.find((a) => a.id === upiApp).name} · {inr(totals.total)}</p>}
            <p className="mt-3 text-xs text-ink/45">{t('simulated')}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ icon, title, children }) {
  return (
    <section className="card p-4 md:p-5">
      <h2 className="mb-3 flex items-center gap-2.5 font-serif text-xl font-bold text-maroon-800">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-maroon-800 text-sm text-turmeric-400">{icon}</span>{title}
      </h2>
      {children}
    </section>
  )
}

function Row({ k, v }) {
  return <div className="flex items-center justify-between py-1 text-sm text-ink/70"><span>{k}</span><span>{v}</span></div>
}
