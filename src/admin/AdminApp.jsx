import { useEffect, useRef, useState } from 'react'
import { NavLink, Route, Routes, Link, Navigate } from 'react-router-dom'
import { LayoutDashboard, ClipboardList, Cake, MessageSquareHeart, Users, TicketPercent, Store, MoreHorizontal } from 'lucide-react'
import { useStore } from '../store'
import { DemoMenu, DemoPill, LangToggle } from '../components/Layout'
import { Sheet } from '../components/ui'
import Dashboard from './Dashboard'
import { AdminOrders, AdminOrderDetail } from './Orders'
import { AdminProducts, ProductEditor } from './Products'
import { Enquiries, Customers, Coupons } from './Other'

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardList, badge: 'orders' },
  { to: '/admin/products', label: 'Products', icon: Cake },
  { to: '/admin/enquiries', label: 'Enquiries', icon: MessageSquareHeart, badge: 'enq' },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/coupons', label: 'Coupons', icon: TicketPercent },
]

export default function AdminApp() {
  const { orders, enquiries, notify } = useStore()
  const [demoOpen, setDemoOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const pending = orders.filter((o) => o.status === 'placed').length
  const newEnq = enquiries.filter((e) => e.status === 'new').length
  const badges = { orders: pending, enq: newEnq }

  // Ping the owner when a customer places an order in another tab / device session.
  const seen = useRef(orders.length)
  useEffect(() => {
    if (orders.length > seen.current) {
      const o = orders[orders.length - 1]
      notify(`🔔 New order #${o.id} · ${o.customer.name}`)
    }
    seen.current = orders.length
  }, [orders, notify])

  useEffect(() => { document.title = 'Owner Dashboard · Naidu Putharekulu' ; return () => { document.title = 'Naidu Putharekulu · Atreyapuram' } }, [])

  const Item = ({ n, onClick }) => (
    <NavLink to={n.to} end={n.end} onClick={onClick} className={({ isActive }) => `tap flex h-12 items-center gap-3 rounded-2xl px-4 text-[15px] font-semibold ${isActive ? 'bg-turmeric-500 text-maroon-900' : 'text-cream-50/75 hover:bg-white/5 hover:text-cream-50'}`}>
      <n.icon className="h-5 w-5" /> <span className="flex-1">{n.label}</span>
      {n.badge && badges[n.badge] > 0 && <span className="rounded-full bg-sindoor-500 px-2 py-0.5 text-xs font-bold text-white">{badges[n.badge]}</span>}
    </NavLink>
  )

  return (
    <div className="min-h-dvh bg-cream-100 md:flex">
      {/* Sidebar (desktop) */}
      <aside className="kolam-bg sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-maroon-900 p-4 md:flex">
        <Link to="/admin" className="mb-6 flex items-center gap-3 px-2 pt-2">
          <img src="./logo.jpg" alt="" className="h-11 w-11 rounded-xl object-cover ring-2 ring-turmeric-500/70" />
          <div className="leading-tight"><div className="font-serif text-lg font-bold text-cream-50">Naidu Putharekulu</div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-turmeric-400">Owner</div></div>
        </Link>
        <nav className="space-y-1">{NAV.map((n) => <Item key={n.to} n={n} />)}</nav>
        <div className="mt-auto space-y-2">
          <Link to="/" className="tap flex h-12 items-center gap-3 rounded-2xl border border-gold-300/30 px-4 text-sm font-semibold text-gold-300"><Store className="h-5 w-5" /> View shop</Link>
          <button onClick={() => setDemoOpen(true)} className="w-full text-left text-xs text-cream-50/50 hover:underline">Demo · reset data</button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Top bar */}
        <header className="sticky top-0 z-40 bg-maroon-900 md:bg-cream-100/90 md:backdrop-blur-md">
          <div className="flex h-16 items-center gap-2.5 px-4 md:px-8">
            <Link to="/admin" className="flex min-w-0 flex-1 items-center gap-2.5 md:hidden">
              <img src="./logo.jpg" alt="" className="h-10 w-10 rounded-xl object-cover ring-2 ring-turmeric-500/70" />
              <div className="min-w-0 leading-tight"><div className="truncate font-serif text-lg font-bold text-cream-50">Dashboard</div><div className="truncate text-[10px] font-bold uppercase tracking-[0.2em] text-turmeric-400">Owner</div></div>
            </Link>
            <div className="hidden flex-1 md:block" />
            <DemoPill onClick={() => setDemoOpen(true)} />
            <span className="md:hidden"><LangToggle dark /></span>
            <span className="hidden md:inline"><LangToggle /></span>
            <Link to="/" aria-label="View shop" className="tap grid h-10 w-10 shrink-0 max-[379px]:hidden place-items-center rounded-full bg-white/10 text-cream-50 md:hidden"><Store className="h-5 w-5" /></Link>
          </div>
        </header>

        <main className="mx-auto min-w-0 max-w-6xl animate-fade-in px-4 pb-28 pt-4 md:px-8 md:pb-12">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="orders/:id" element={<AdminOrderDetail />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/:id" element={<ProductEditor />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="customers" element={<Customers />} />
            <Route path="coupons" element={<Coupons />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>

      {/* Bottom nav (mobile) */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-maroon-900 safe-bottom md:hidden">
        <div className="grid h-[70px] grid-cols-5 px-1">
          {[...NAV.slice(0, 4)].map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="tap flex flex-col items-center justify-center gap-1">
              {({ isActive }) => (
                <>
                  <span className={`relative grid h-8 w-14 place-items-center rounded-full ${isActive ? 'bg-turmeric-500 text-maroon-900' : 'text-cream-50/60'}`}>
                    <n.icon className="h-5 w-5" />
                    {n.badge && badges[n.badge] > 0 && <span className="absolute -right-0.5 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-sindoor-500 px-1 text-[11px] font-bold text-white ring-2 ring-maroon-900">{badges[n.badge]}</span>}
                  </span>
                  <span className={`text-[11px] font-semibold ${isActive ? 'text-turmeric-300' : 'text-cream-50/60'}`}>{n.label}</span>
                </>
              )}
            </NavLink>
          ))}
          <button onClick={() => setMoreOpen(true)} className="tap flex flex-col items-center justify-center gap-1 text-cream-50/60">
            <span className="grid h-8 w-14 place-items-center"><MoreHorizontal className="h-5 w-5" /></span>
            <span className="text-[11px] font-semibold">More</span>
          </button>
        </div>
      </nav>

      <Sheet open={moreOpen} onClose={() => setMoreOpen(false)} title="More">
        <div className="space-y-2 rounded-3xl bg-maroon-900 p-2">
          {NAV.slice(4).map((n) => <Item key={n.to} n={n} onClick={() => setMoreOpen(false)} />)}
          <Link to="/" className="tap flex h-12 items-center gap-3 rounded-2xl px-4 text-[15px] font-semibold text-cream-50/75"><Store className="h-5 w-5" /> View shop</Link>
        </div>
      </Sheet>
      <DemoMenu open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  )
}
