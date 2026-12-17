import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Heart, Building2, Sparkles, PartyPopper, Wand2 } from 'lucide-react'
import { useStore } from '../store'
import SweetArt from '../components/SweetArt'
import { WhatsAppIcon, waLink } from '../components/ui'

const TYPES = [
  { id: 'wedding', icon: Heart },
  { id: 'corporate', icon: Building2 },
  { id: 'festival', icon: Sparkles },
  { id: 'other', icon: PartyPopper },
]

const empty = { type: 'wedding', name: '', phone: '', city: '', date: '', qty: 100, budget: '', message: '' }

export default function Bulk() {
  const { t, addEnquiry, notify, lang } = useStore()
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const set = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })) }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = t('required')
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) er.phone = t('invalidPhone')
    if (!f.date) er.date = t('required')
    if (!(+f.qty >= 10)) er.qty = 'Min. 10'
    setErrors(er)
    if (Object.keys(er).length) { notify(lang === 'te' ? 'దయచేసి వివరాలు పూర్తి చేయండి' : 'Please complete the highlighted fields', 'err'); return }
    addEnquiry({ ...f, qty: +f.qty, name: f.name.trim(), city: f.city.trim() || '—', budget: f.budget.trim() || '—', message: f.message.trim() })
    setSent(f)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center px-6 pt-12 text-center">
        <div className="grid h-24 w-24 animate-pop place-items-center rounded-full bg-maroon-800 text-turmeric-400 shadow-xl"><Check className="h-12 w-12" strokeWidth={2.5} /></div>
        <h1 className="mt-6 font-serif text-4xl font-bold text-maroon-800">{t('enquirySent')}</h1>
        <p className="mt-2 max-w-sm text-ink/65">{t('enquirySentSub')}</p>
        <div className="card mt-6 w-full max-w-sm p-4 text-left text-sm">
          <div className="flex justify-between py-1"><span className="text-ink/55">{t('eventType')}</span><b className="text-maroon-800">{t(sent.type)}</b></div>
          <div className="flex justify-between py-1"><span className="text-ink/55">{t('eventDate')}</span><b className="text-maroon-800">{sent.date}</b></div>
          <div className="flex justify-between py-1"><span className="text-ink/55">{t('approxQty')}</span><b className="text-maroon-800">{sent.qty}</b></div>
        </div>
        <a href={waLink(`Hi! I just sent a ${sent.type} bulk enquiry for ~${sent.qty} boxes on ${sent.date}. Name: ${sent.name}.`)} target="_blank" rel="noreferrer" className="tap mt-5 flex h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[#25D366] font-bold text-white"><WhatsAppIcon /> {t('whatsappUs')}</a>
        <div className="mt-3 flex w-full max-w-sm gap-2.5">
          <button onClick={() => { setSent(null); setF(empty) }} className="btn-ghost flex-1">New enquiry</button>
          <Link to="/" className="btn-primary flex-1">{t('home')}</Link>
        </div>
      </div>
    )
  }

  const err = (k) => errors[k] && <p className="mt-1 text-xs font-semibold text-sindoor-600">{errors[k]}</p>
  const minDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10)

  return (
    <div className="md:grid md:grid-cols-2 md:gap-8 md:px-5 md:pt-6">
      <div className="kolam-bg relative overflow-hidden bg-maroon-900 px-5 pb-8 pt-6 text-cream-50 md:self-start md:rounded-[32px] md:p-8">
        <div className="absolute -right-10 -top-6 h-40 w-40 rotate-12 overflow-hidden rounded-[32px] opacity-90 shadow-2xl ring-4 ring-gold-500/40"><SweetArt variant="gift" /></div>
        <p className="relative text-[11px] font-bold uppercase tracking-[0.28em] text-turmeric-400">{t('wedding')} · {t('corporate')} · {t('festival').split(' ')[0]}</p>
        <h1 className="relative mt-2 max-w-[70%] font-serif text-[38px] font-bold leading-none">{t('bulkTitle')}</h1>
        <p className="relative mt-3 max-w-sm text-sm text-cream-50/75">{t('bulkSub')}</p>
        <ul className="relative mt-5 grid gap-2">
          {['bulkPerks1', 'bulkPerks2', 'bulkPerks3'].map((k) => (
            <li key={k} className="flex items-center gap-2.5 text-sm font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-turmeric-500 text-maroon-900"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{t(k)}</li>
          ))}
        </ul>
      </div>

      <form onSubmit={submit} noValidate className="space-y-4 px-5 pt-5 md:px-0 md:pt-0">
        <div className="flex items-center justify-between">
          <div className="label !mb-0">{t('eventType')}</div>
          <button type="button" onClick={() => { setF({ type: 'wedding', name: 'Harsha & Pallavi', phone: '9849012345', city: 'Vijayawada', date: new Date(Date.now() + 45 * 86400000).toISOString().slice(0, 10), qty: 350, budget: '₹60,000', message: 'Return gifts with our names printed in Telugu. Would like a tasting box first.' }); setErrors({}) }} className="tap inline-flex h-9 items-center gap-1.5 rounded-full bg-turmeric-100 px-3 text-xs font-bold text-maroon-800"><Wand2 className="h-3.5 w-3.5" /> Demo fill</button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {TYPES.map(({ id, icon: Icon }) => (
            <button type="button" key={id} onClick={() => setF((s) => ({ ...s, type: id }))} className={`tap flex h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-1 text-center text-[11px] font-bold leading-tight ${f.type === id ? 'border-maroon-800 bg-maroon-800 text-cream-50' : 'border-cream-300 bg-cream-50 text-maroon-800'}`}>
              <Icon className="h-5 w-5" />{t(id)}
            </button>
          ))}
        </div>
        <div><label className="label">{t('name')}</label><input className={`field ${errors.name ? '!border-sindoor-500' : ''}`} value={f.name} onChange={set('name')} />{err('name')}</div>
        <div><label className="label">{t('phone')}</label><input className={`field ${errors.phone ? '!border-sindoor-500' : ''}`} value={f.phone} onChange={set('phone')} inputMode="numeric" maxLength={10} />{err('phone')}</div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">{t('eventDate')}</label><input type="date" min={minDate} className={`field ${errors.date ? '!border-sindoor-500' : ''}`} value={f.date} onChange={set('date')} />{err('date')}</div>
          <div><label className="label">{t('city')}</label><input className="field" value={f.city} onChange={set('city')} /></div>
        </div>
        <div>
          <label className="label flex justify-between"><span>{t('approxQty')}</span><b className="text-maroon-800">{f.qty}</b></label>
          <input type="range" min={10} max={2000} step={10} value={f.qty} onChange={set('qty')} className="w-full accent-maroon-800" />
          <div className="mt-1 flex gap-2">{[50, 100, 250, 500, 1000].map((n) => <button type="button" key={n} onClick={() => setF((s) => ({ ...s, qty: n }))} className={`chip !h-8 !px-3 !text-xs ${+f.qty === n ? 'chip-on' : 'chip-off'}`}>{n}</button>)}</div>
          {err('qty')}
        </div>
        <div><label className="label">{t('budget')}</label><input className="field" value={f.budget} onChange={set('budget')} placeholder="₹" /></div>
        <div><label className="label">{t('message')}</label><textarea rows={3} className="field !h-auto py-3" value={f.message} onChange={set('message')} /></div>
        <button className="btn-primary h-14 w-full text-base">{t('sendEnquiry')}</button>
        <a href={waLink('Hi! I would like to enquire about a bulk / wedding order.')} target="_blank" rel="noreferrer" className="tap flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#25D366] font-bold text-[#128C7E]"><WhatsAppIcon /> {t('whatsappUs')}</a>
      </form>
    </div>
  )
}
