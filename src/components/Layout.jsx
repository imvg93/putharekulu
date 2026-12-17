import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Home, LayoutGrid, ShoppingBag, Package, Gift, RotateCcw, LayoutDashboard, Info, Phone, MapPin, Clock } from 'lucide-react'
import { useStore } from '../store'
import { SHOP } from '../config/shop'
import { Sheet, WhatsAppIcon, InstagramIcon, waLink } from './ui'

export function DemoMenu({ open, onClose }) {
  const { t, reset, notify } = useStore()
  const nav = useNavigate()
  return (
    <Sheet open={open} onClose={onClose} title={t('demo')}>
      <div className="mb-4 flex gap-3 rounded-2xl bg-turmeric-100 p-4 text-sm text-maroon-800">
        <Info className="mt-0.5 h-5 w-5 shrink-0" />
        <p>This is a working demo. Nothing is sent to a server and no payments are taken. Orders, products and enquiries are saved in this browser, so you can place an order here and manage it in the owner dashboard. {t('sampleData')}.</p>
      </div>
      <div className="grid gap-2.5">
        <button className="btn-primary w-full" onClick={() => { onClose(); nav('/admin') }}>
          <LayoutDashboard className="h-5 w-5" /> {t('ownerDashboard')}
        </button>
        <button className="btn-ghost w-full" onClick={() => { onClose(); nav('/') }}>
          <Home className="h-5 w-5" /> Customer app
        </button>
        <button
          className="btn-ghost w-full !text-sindoor-600"
          onClick={() => { if (confirm('Reset all demo orders, products and settings to the original sample data?')) { reset(); onClose(); nav('/'); notify('Demo data reset') } }}
        >
          <RotateCcw className="h-5 w-5" /> {t('resetDemo')}
        </button>
      </div>
    </Sheet>
  )
}

export function LangToggle({ dark }) {
  const { lang, toggleLang } = useStore()
  return (
    <button
      onClick={toggleLang}
      aria-label="Switch language"
      className={`tap relative flex h-9 shrink-0 items-center rounded-full p-0.5 text-xs font-bold ${dark ? 'bg-white/10 text-cream-50' : 'bg-cream-200 text-maroon-800'}`}
    >
      <span className={`absolute top-0.5 h-8 w-9 rounded-full transition-all duration-300 ${dark ? 'bg-turmeric-500' : 'bg-maroon-800'} ${lang === 'en' ? 'left-0.5' : 'left-[38px]'}`} />
      <span className={`relative z-10 grid h-8 w-9 place-items-center transition-colors ${lang === 'en' ? (dark ? 'text-maroon-900' : 'text-cream-50') : ''}`}>EN</span>
      <span className={`relative z-10 grid h-8 w-9 place-items-center font-telugu text-[13px] transition-colors ${lang === 'te' ? (dark ? 'text-maroon-900' : 'text-cream-50') : ''}`}>తె</span>
    </button>
  )
}

export function DemoPill({ onClick }) {
  return (
    <button onClick={onClick} className="tap inline-flex h-6 shrink-0 items-center gap-1 rounded-full border border-sindoor-500/40 bg-sindoor-500/10 px-2 text-[10px] font-extrabold uppercase tracking-wider text-sindoor-600">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sindoor-500 max-[400px]:hidden" /> Demo
    </button>
  )
}

export function Brand({ light }) {
  const { L } = useStore()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <img src="./logo.jpg" alt="Naidu Putharekulu logo" className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-md ring-2 ring-turmeric-500/70" />
      <div className="min-w-0 leading-none">
        <div className={`truncate font-serif text-[18px] font-bold ${light ? 'text-cream-50' : 'text-maroon-800'}`}>{L(SHOP.name)}</div>
        <div className={`mt-1 truncate text-[10px] font-bold uppercase tracking-[0.2em] ${light ? 'text-turmeric-400' : 'text-gold-600'}`}>{L(SHOP.town)}</div>
      </div>
    </Link>
  )
}

const NAV = [
  { to: '/', key: 'home', icon: Home, end: true },
  { to: '/menu', key: 'menu', icon: LayoutGrid },
  { to: '/cart', key: 'cart', icon: ShoppingBag, badge: true },
  { to: '/orders', key: 'orders', icon: Package },
  { to: '/bulk', key: 'bulk', icon: Gift },
]

export default function Layout() {
  const { t, cart, L } = useStore()
  const [demoOpen, setDemoOpen] = useState(false)
  const loc = useLocation()
  const count = cart.reduce((s, l) => s + l.qty, 0)
  const isHome = loc.pathname === '/'
  const hideFab = /^\/(product|cart|checkout|order\/)/.test(loc.pathname)
  const hideChrome = /^\/(checkout|product)/.test(loc.pathname)
  const ownBar = /^\/(product|checkout|order\/)/.test(loc.pathname)

  return (
    <div className="min-h-dvh">
      {/* Top bar */}
      <header className={`sticky top-0 z-40 ${isHome ? 'bg-maroon-900' : 'bg-cream-100/90 backdrop-blur-md'} ${ownBar ? 'max-md:hidden' : ''} md:border-b md:border-gold-300/30`}>
        <div className="mx-auto flex h-[68px] max-w-6xl items-center gap-2 px-4">
          <div className="min-w-0 flex-1"><Brand light={isHome} /></div>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `tap relative rounded-full px-4 py-2 text-sm font-semibold ${isActive ? (isHome ? 'bg-turmeric-500 text-maroon-900' : 'bg-maroon-800 text-cream-50') : isHome ? 'text-cream-50/80 hover:text-cream-50' : 'text-maroon-800 hover:bg-cream-200'}`}>
                {t(n.key)}
                {n.badge && count > 0 && <span className="ml-1.5 rounded-full bg-sindoor-500 px-1.5 text-[11px] text-white">{count}</span>}
              </NavLink>
            ))}
          </nav>
          <DemoPill onClick={() => setDemoOpen(true)} />
          <LangToggle dark={isHome} />
        </div>
      </header>

      <main key={loc.pathname} className="mx-auto max-w-6xl animate-fade-in pb-28 md:pb-12">
        <Outlet context={{ openDemo: () => setDemoOpen(true) }} />
        <Footer />
      </main>

      {/* WhatsApp floating button */}
      {!hideFab && (
        <a
          href={waLink(`Hi Naidu Putharekulu! I'd like to place an order.`)}
          target="_blank" rel="noreferrer"
          className="tap fixed bottom-[88px] right-4 z-40 flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-[#25D366] font-bold md:w-auto md:pl-4 md:pr-5 text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] md:bottom-6"
          aria-label={t('orderOnWhatsApp')}
        >
          <WhatsAppIcon className="h-7 w-7" />
          <span className="hidden text-sm md:inline">{t('orderOnWhatsApp')}</span>
        </a>
      )}

      {/* Bottom nav (mobile) */}
      {!hideChrome && (
        <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-gold-300/40 bg-cream-50/95 backdrop-blur-lg safe-bottom md:hidden">
          <div className="mx-auto grid h-[70px] max-w-md grid-cols-5 px-1">
            {NAV.map(({ to, key, icon: Icon, end, badge }) => (
              <NavLink key={to} to={to} end={end} className="tap flex flex-col items-center justify-center gap-1">
                {({ isActive }) => (
                  <>
                    <span className={`relative grid h-8 w-14 place-items-center rounded-full transition-all duration-300 ${isActive ? 'bg-maroon-800 text-turmeric-400' : 'text-maroon-800/55'}`}>
                      <Icon className="h-[21px] w-[21px]" strokeWidth={isActive ? 2.3 : 1.9} />
                      {badge && count > 0 && (
                        <span key={count} className="absolute -right-0.5 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-sindoor-500 px-1 text-[11px] font-bold text-white ring-2 ring-cream-50">{count}</span>
                      )}
                    </span>
                    <span className={`text-[11px] font-semibold ${isActive ? 'text-maroon-800' : 'text-maroon-800/55'}`}>{t(key)}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
      <DemoMenu open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  )

  function Footer() {
    return (
      <footer className="mt-12 bg-maroon-900 px-5 py-10 text-cream-50/80 md:mt-16 md:rounded-[32px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Brand light />
            <p className="mt-4 font-telugu text-lg text-turmeric-400">స్వచ్ఛమైన నేతితో...</p>
            <p className="mt-1 text-sm">{t('rights')} · {t('panIndia')}</p>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{t('visitUs')}</div>
            <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-turmeric-400" /> {L(SHOP.address)}</p>
            <p className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-turmeric-400" /> {L(SHOP.hours)}</p>
            <a href={`tel:+${SHOP.whatsapp}`} className="flex gap-2 hover:text-cream-50"><Phone className="h-4 w-4 shrink-0 text-turmeric-400" /> {SHOP.phoneDisplay}</a>
          </div>
          <div className="flex flex-wrap items-start gap-2.5">
            <a href={waLink('Hi Naidu Putharekulu!')} target="_blank" rel="noreferrer" className="tap inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-white"><WhatsAppIcon /> WhatsApp</a>
            <a href={`https://instagram.com/${SHOP.instagramHandle}`} target="_blank" rel="noreferrer" className="tap inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-bold text-cream-50"><InstagramIcon /> Instagram</a>
            <Link to="/admin" className="tap inline-flex h-11 items-center gap-2 rounded-full border border-gold-300/40 px-4 text-sm font-bold text-gold-300"><LayoutDashboard className="h-4 w-4" /> {t('ownerDashboard')}</Link>
          </div>
        </div>
        <div className="gold-rule my-6 opacity-50" />
        <button onClick={() => setDemoOpen(true)} className="text-xs text-cream-50/50 underline-offset-2 hover:underline">Demo build · {t('sampleData')} · {t('resetDemo')}</button>
      </footer>
    )
  }
}
