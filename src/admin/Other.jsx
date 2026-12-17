import { useMemo, useState } from 'react'
import { Phone, Search, Plus, Trash2, CalendarDays, Package, MapPin, X } from 'lucide-react'
import { useStore } from '../store'
import { inr } from '../i18n'
import { WhatsAppIcon, Sheet } from '../components/ui'
import { timeAgo } from './Dashboard'

const ENQ_STATUS = [
  ['new', 'New', 'bg-sindoor-500/10 text-sindoor-600'],
  ['contacted', 'Contacted', 'bg-turmeric-500/20 text-turmeric-600'],
  ['quoted', 'Quoted', 'bg-sky-600/10 text-sky-700'],
  ['confirmed', 'Confirmed', 'bg-leaf/10 text-leaf'],
  ['closed', 'Closed', 'bg-cream-200 text-ink/50'],
]

export function Enquiries() {
  const { enquiries, setEnquiryStatus, notify, t } = useStore()
  const [filter, setFilter] = useState('all')
  const list = enquiries.filter((e) => filter === 'all' || e.status === filter)
  return (
    <div>
      <h1 className="font-serif text-[34px] font-bold text-maroon-800">Bulk enquiries</h1>
      <p className="text-sm text-ink/55">Wedding, corporate and festival orders from the enquiry form.</p>
      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
        <button onClick={() => setFilter('all')} className={`chip ${filter === 'all' ? 'chip-on' : 'chip-off'}`}>All {enquiries.length}</button>
        {ENQ_STATUS.map(([id, label]) => <button key={id} onClick={() => setFilter(id)} className={`chip ${filter === id ? 'chip-on' : 'chip-off'}`}>{label} {enquiries.filter((e) => e.status === id).length}</button>)}
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {list.map((e) => {
          const st = ENQ_STATUS.find((s) => s[0] === e.status) || ENQ_STATUS[0]
          return (
            <li key={e.id} className="card animate-fade-up p-4">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2"><span className="truncate font-bold text-maroon-800">{e.name}</span>{!e.sample && <span className="rounded-full bg-turmeric-500 px-2 py-0.5 text-[10px] font-extrabold uppercase text-maroon-900">Live</span>}</div>
                  <div className="text-xs text-ink/50">#{e.id} · {timeAgo(e.createdAt)} · {t(e.type)}</div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${st[2]}`}>{st[1]}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl bg-cream-200/70 p-2"><Package className="mx-auto mb-0.5 h-4 w-4 text-gold-600" /><b className="text-maroon-800">{e.qty}</b> boxes</div>
                <div className="rounded-xl bg-cream-200/70 p-2"><CalendarDays className="mx-auto mb-0.5 h-4 w-4 text-gold-600" /><b className="text-maroon-800">{new Date(e.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</b></div>
                <div className="rounded-xl bg-cream-200/70 p-2"><MapPin className="mx-auto mb-0.5 h-4 w-4 text-gold-600" /><b className="text-maroon-800">{e.city}</b></div>
              </div>
              {e.message && <p className="mt-3 text-sm text-ink/75">“{e.message}”</p>}
              {e.budget && e.budget !== '—' && <p className="mt-1 text-xs text-ink/50">Budget: {e.budget}</p>}
              <div className="mt-3 flex gap-2">
                <select value={e.status} onChange={(ev) => { setEnquiryStatus(e.id, ev.target.value); notify(`${e.name}: ${ENQ_STATUS.find((s) => s[0] === ev.target.value)[1]}`) }} className="field !h-11 flex-1 !rounded-full !text-sm font-semibold">
                  {ENQ_STATUS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                </select>
                <a href={`tel:+91${e.phone}`} aria-label="Call" className="tap grid h-11 w-11 place-items-center rounded-full bg-cream-200 text-maroon-800"><Phone className="h-4 w-4" /></a>
                <a href={`https://wa.me/91${e.phone}?text=${encodeURIComponent(`Namaskaram ${e.name}! Thank you for your ${e.type} enquiry with Naidu Putharekulu for ~${e.qty} boxes.`)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="tap grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-5 w-5" /></a>
              </div>
            </li>
          )
        })}
      </ul>
      {!list.length && <p className="mt-10 text-center text-ink/50">No enquiries here.</p>}
    </div>
  )
}

export function Customers() {
  const { orders } = useStore()
  const [q, setQ] = useState('')
  const customers = useMemo(() => {
    const m = {}
    orders.forEach((o) => {
      const k = o.customer.phone
      m[k] ??= { ...o.customer, orders: 0, spent: 0, last: 0 }
      m[k].orders++
      m[k].spent += o.total
      if (o.createdAt > m[k].last) { m[k].last = o.createdAt; m[k].name = o.customer.name; m[k].city = o.customer.city }
    })
    return Object.values(m).sort((a, b) => b.spent - a.spent)
  }, [orders])
  const list = customers.filter((c) => !q || [c.name, c.phone, c.city].join(' ').toLowerCase().includes(q.toLowerCase()))
  const repeat = customers.filter((c) => c.orders > 1).length

  return (
    <div>
      <h1 className="font-serif text-[34px] font-bold text-maroon-800">Customers</h1>
      <p className="text-sm text-ink/55">{customers.length} customers · {repeat} repeat buyers</p>
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-800/50" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, city" className="field !rounded-full pl-12" />
      </div>
      <ul className="card mt-4 divide-y divide-cream-200 overflow-hidden">
        {list.map((c) => (
          <li key={c.phone} className="flex items-center gap-3 p-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-maroon-800 font-serif text-lg font-bold text-turmeric-400">{c.name[0]}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5"><span className="truncate font-bold text-maroon-800">{c.name}</span>{c.orders > 2 && <span className="rounded-full bg-turmeric-100 px-1.5 text-[10px] font-bold text-gold-600">LOYAL</span>}</div>
              <div className="truncate text-xs text-ink/50">{c.city} · {c.orders} orders · last {timeAgo(c.last)}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-extrabold text-maroon-800">{inr(c.spent)}</div>
              <a href={`https://wa.me/91${c.phone}`} target="_blank" rel="noreferrer" className="text-xs font-bold text-[#128C7E]">WhatsApp</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const TYPE_LABEL = { percent: '% off', flat: '₹ off', freeship: 'Free delivery' }

export function Coupons() {
  const { coupons, toggleCoupon, deleteCoupon, saveCoupon, notify, orders } = useStore()
  const [open, setOpen] = useState(false)
  const [f, setF] = useState({ code: '', type: 'percent', value: 10, min: 0, desc: '' })
  const [err, setErr] = useState('')
  const used = (code) => orders.filter((o) => o.coupon === code).length

  const add = () => {
    const code = f.code.trim().toUpperCase().replace(/\s/g, '')
    if (!/^[A-Z0-9]{3,15}$/.test(code)) return setErr('Use 3–15 letters or numbers')
    if (coupons.some((c) => c.code === code)) return setErr('That code already exists')
    if (f.type !== 'freeship' && !(+f.value > 0)) return setErr('Enter a discount value')
    if (f.type === 'percent' && +f.value > 90) return setErr('Max 90%')
    const desc = f.desc.trim() || (f.type === 'percent' ? `${f.value}% off` : f.type === 'flat' ? `₹${f.value} off` : 'Free delivery') + (+f.min ? ` on orders above ₹${(+f.min).toLocaleString('en-IN')}` : '')
    saveCoupon({ code, type: f.type, value: +f.value || 0, min: +f.min || 0, active: true, desc })
    notify(`Coupon ${code} created`)
    setOpen(false); setF({ code: '', type: 'percent', value: 10, min: 0, desc: '' }); setErr('')
  }

  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-serif text-[34px] font-bold text-maroon-800">Coupons</h1>
          <p className="text-sm text-ink/55">Active coupons appear at checkout.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-gold !h-11 !px-4 !text-sm"><Plus className="h-4 w-4" /> New</button>
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {coupons.map((c) => (
          <li key={c.code} className={`card flex items-center gap-3 p-4 ${c.active ? '' : 'opacity-60'}`}>
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-dashed border-maroon-700/40 bg-turmeric-100 text-center text-xs font-extrabold leading-tight text-maroon-800">
              {c.type === 'percent' ? `${c.value}%` : c.type === 'flat' ? `₹${c.value}` : 'FREE'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold tracking-wider text-maroon-800">{c.code}</div>
              <div className="truncate text-xs text-ink/55">{c.desc}</div>
              <div className="text-[11px] text-ink/40">{TYPE_LABEL[c.type]} · min {inr(c.min)} · used {used(c.code)}×</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button role="switch" aria-checked={c.active} aria-label="Active" onClick={() => { toggleCoupon(c.code); notify(`${c.code} ${c.active ? 'paused' : 'activated'}`) }} className={`tap relative h-7 w-12 rounded-full ${c.active ? 'bg-leaf' : 'bg-cream-300'}`}>
                <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${c.active ? 'left-6' : 'left-1'}`} />
              </button>
              <button onClick={() => { if (confirm(`Delete coupon ${c.code}?`)) { deleteCoupon(c.code); notify(`${c.code} deleted`) } }} aria-label="Delete coupon" className="tap text-ink/35 hover:text-sindoor-600"><Trash2 className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
      </ul>

      <Sheet open={open} onClose={() => setOpen(false)} title="New coupon">
        <div className="space-y-3">
          <div><label className="label">Code</label><input className="field uppercase tracking-wider" value={f.code} onChange={(e) => { setF({ ...f, code: e.target.value.toUpperCase() }); setErr('') }} placeholder="UGADI20" /></div>
          <div>
            <label className="label">Type</label>
            <div className="grid grid-cols-3 gap-2">{Object.entries(TYPE_LABEL).map(([k, v]) => <button key={k} onClick={() => setF({ ...f, type: k })} className={`chip justify-center ${f.type === k ? 'chip-on' : 'chip-off'}`}>{v}</button>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {f.type !== 'freeship' && <div><label className="label">{f.type === 'percent' ? 'Percent' : 'Amount ₹'}</label><input className="field" inputMode="numeric" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value.replace(/\D/g, '') })} /></div>}
            <div><label className="label">Min. order ₹</label><input className="field" inputMode="numeric" value={f.min} onChange={(e) => setF({ ...f, min: e.target.value.replace(/\D/g, '') })} /></div>
          </div>
          <div><label className="label">Description (optional)</label><input className="field" value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} /></div>
          {err && <p className="text-sm font-semibold text-sindoor-600">{err}</p>}
          <button onClick={add} className="btn-primary w-full">Create coupon</button>
        </div>
      </Sheet>
    </div>
  )
}
