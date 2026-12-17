import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, IndianRupee, Clock, TrendingUp, ChevronRight, MessageSquareHeart, Table2, BarChart3 } from 'lucide-react'
import { useStore } from '../store'
import { ORDER_STATUSES } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'
import { StatusBadge } from '../components/ui'

const dayKey = (ts) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime() }

export function nextStatus(s) {
  const i = ORDER_STATUSES.indexOf(s)
  return i < ORDER_STATUSES.length - 1 ? ORDER_STATUSES[i + 1] : null
}

export default function Dashboard() {
  const { orders, products, enquiries, setOrderStatus, notify, t, L } = useStore()
  const [range, setRange] = useState(7)

  const today = dayKey(Date.now())
  const todays = orders.filter((o) => dayKey(o.createdAt) === today)
  const yesterday = orders.filter((o) => dayKey(o.createdAt) === today - 86400000)
  const rev = todays.reduce((s, o) => s + o.total, 0)
  const revY = yesterday.reduce((s, o) => s + o.total, 0)
  const pending = orders.filter((o) => ['placed', 'preparing', 'packed'].includes(o.status))
  const newEnq = enquiries.filter((e) => e.status === 'new').length

  const series = useMemo(() => {
    const days = []
    for (let i = range - 1; i >= 0; i--) {
      const k = today - i * 86400000
      const os = orders.filter((o) => dayKey(o.createdAt) === k)
      days.push({ k, revenue: os.reduce((s, o) => s + o.total, 0), count: os.length })
    }
    return days
  }, [orders, range, today])
  const rangeRev = series.reduce((s, d) => s + d.revenue, 0)

  const top = useMemo(() => {
    const m = {}
    orders.forEach((o) => o.lines.forEach((l) => {
      m[l.productId] ??= { qty: 0, revenue: 0 }
      m[l.productId].qty += l.qty
      m[l.productId].revenue += l.qty * l.price
    }))
    return Object.entries(m).map(([id, v]) => ({ p: products.find((x) => x.id === id), ...v })).filter((x) => x.p).sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  }, [orders, products])
  const maxTop = top[0]?.revenue || 1

  const recent = [...orders].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5)
  const delta = revY ? Math.round(((rev - revY) / revY) * 100) : null
  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-gold-600">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1 className="font-serif text-[34px] font-bold leading-tight text-maroon-800">{greeting}, Naidu garu 🙏</h1>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi dark icon={IndianRupee} label="Today's revenue" value={inr(rev)} sub={delta === null ? '—' : `${delta >= 0 ? '▲' : '▼'} ${Math.abs(delta)}% vs yesterday`} />
        <Kpi icon={ShoppingBag} label="Today's orders" value={todays.length} sub={`${yesterday.length} yesterday`} />
        <Kpi icon={Clock} label="Pending orders" value={pending.length} sub={`${orders.filter((o) => o.status === 'placed').length} new to accept`} to="/admin/orders?status=placed" alert={orders.some((o) => o.status === 'placed')} />
        <Kpi icon={MessageSquareHeart} label="New enquiries" value={newEnq} sub="Bulk & wedding" to="/admin/enquiries" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Sales chart */}
        <SalesChart series={series} range={range} setRange={setRange} total={rangeRev} />

        {/* Top sellers */}
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-maroon-800">Top sellers</h2>
            <span className="text-xs font-semibold text-ink/45">by revenue · all orders</span>
          </div>
          <ol className="space-y-3.5">
            {top.map((x, i) => (
              <li key={x.p.id} className="flex items-center gap-3">
                <span className="w-4 text-center font-serif text-lg font-bold text-gold-600">{i + 1}</span>
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl"><SweetArt variant={x.p.art} image={x.p.image} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2 text-sm"><span className="truncate font-bold text-maroon-800">{L(x.p.name)}</span><span className="shrink-0 font-bold tabular-nums">{inr(x.revenue)}</span></div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream-200"><div className="h-full rounded-full bg-maroon-500" style={{ width: `${(x.revenue / maxTop) * 100}%` }} /></div>
                    <span className="w-14 text-right text-[11px] text-ink/50">{x.qty} boxes</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Recent orders with one-tap status advance */}
      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-maroon-800">Latest orders</h2>
          <Link to="/admin/orders" className="text-sm font-bold text-sindoor-600">All orders →</Link>
        </div>
        <ul className="divide-y divide-cream-200">
          {recent.map((o) => {
            const nx = nextStatus(o.status)
            return (
              <li key={o.id} className="flex items-center gap-3 py-3">
                <Link to={`/admin/orders/${o.id}`} className="min-w-0 flex-1">
                  <div className="flex items-center gap-2"><span className="font-bold text-maroon-800">#{o.id}</span><StatusBadge status={o.status} /></div>
                  <div className="truncate text-xs text-ink/55">{o.customer.name} · {o.customer.city} · {inr(o.total)} · {timeAgo(o.createdAt)}</div>
                </Link>
                {nx ? (
                  <button onClick={() => { setOrderStatus(o.id, nx); notify(`#${o.id} → ${t(nx)}`) }} className="tap h-10 shrink-0 rounded-full bg-maroon-800 px-3.5 text-xs font-bold text-cream-50">
                    {t(nx)} →
                  </button>
                ) : <ChevronRight className="h-5 w-5 text-ink/30" />}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export function timeAgo(ts) {
  const m = Math.round((Date.now() - ts) / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

function Kpi({ icon: Icon, label, value, sub, dark, to, alert }) {
  const body = (
    <div className={`relative h-full rounded-3xl p-4 ${dark ? 'kolam-bg bg-maroon-800 text-cream-50' : 'card'}`}>
      <div className="flex items-center justify-between">
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${dark ? 'bg-turmeric-500 text-maroon-900' : 'bg-turmeric-100 text-maroon-800'}`}><Icon className="h-[18px] w-[18px]" /></span>
        {alert && <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-sindoor-500" />}
      </div>
      <div className={`mt-3 text-[13px] font-semibold ${dark ? 'text-cream-50/70' : 'text-ink/55'}`}>{label}</div>
      <div className={`text-[28px] font-extrabold leading-tight tabular-nums ${dark ? 'text-turmeric-300' : 'text-maroon-800'}`}>{value}</div>
      <div className={`text-xs ${dark ? 'text-cream-50/60' : 'text-ink/45'}`}>{sub}</div>
    </div>
  )
  return to ? <Link to={to} className="tap block">{body}</Link> : body
}

/* Single-series bar chart: revenue per day. Hover/tap a bar for details; table view toggle. */
function SalesChart({ series, range, setRange, total }) {
  const [hover, setHover] = useState(null)
  const [table, setTable] = useState(false)
  const max = Math.max(...series.map((d) => d.revenue), 1)
  const nice = Math.ceil(max / 2000) * 2000
  const W = 600, H = 220, padL = 44, padB = 26, padT = 10
  const plotW = W - padL, plotH = H - padB - padT
  const bw = plotW / series.length
  const barW = Math.max(6, Math.min(36, bw - 2 - bw * 0.3))
  const fmtDay = (k) => new Date(k).toLocaleDateString('en-IN', range === 7 ? { weekday: 'short' } : { day: 'numeric' })
  const h = hover !== null ? series[hover] : null

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-maroon-800">Sales</h2>
          <div className="text-sm text-ink/55"><b className="text-lg text-maroon-800">{inr(total)}</b> in the last {range} days</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full bg-cream-200 p-1 text-xs font-bold">
            {[7, 14].map((r) => <button key={r} onClick={() => { setRange(r); setHover(null) }} className={`tap h-8 rounded-full px-3 ${range === r ? 'bg-maroon-800 text-cream-50' : 'text-maroon-800'}`}>{r} days</button>)}
          </div>
          <button onClick={() => setTable((v) => !v)} aria-label={table ? 'Show chart' : 'Show table'} className="tap grid h-10 w-10 place-items-center rounded-full bg-cream-200 text-maroon-800">
            {table ? <BarChart3 className="h-4 w-4" /> : <Table2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {table ? (
        <div className="mt-4 max-h-[240px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-ink/50"><th className="py-1.5">Day</th><th className="text-right">Orders</th><th className="text-right">Revenue</th></tr></thead>
            <tbody className="divide-y divide-cream-200">
              {[...series].reverse().map((d) => <tr key={d.k}><td className="py-2">{new Date(d.k).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</td><td className="text-right tabular-nums">{d.count}</td><td className="text-right font-bold tabular-nums">{inr(d.revenue)}</td></tr>)}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="relative mt-4">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" onMouseLeave={() => setHover(null)}>
            {[0, 0.5, 1].map((f) => {
              const y = padT + plotH - f * plotH
              return (
                <g key={f}>
                  <line x1={padL} x2={W} y1={y} y2={y} stroke="#eadbbf" strokeWidth="1" strokeDasharray={f === 0 ? '' : '3 4'} />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#2b171499">{f === 0 ? '0' : `₹${((nice * f) / 1000).toFixed(nice * f >= 10000 ? 0 : 1)}k`}</text>
                </g>
              )
            })}
            {series.map((d, i) => {
              const bh = (d.revenue / nice) * plotH
              const x = padL + i * bw + (bw - barW) / 2
              const y = padT + plotH - bh
              const isToday = i === series.length - 1
              const r = Math.min(4, bh)
              return (
                <g key={d.k} onMouseEnter={() => setHover(i)} onClick={() => setHover(i)} className="cursor-pointer">
                  <rect x={padL + i * bw} y={padT} width={bw} height={plotH + padB} fill="transparent" />
                  {bh > 0 && <path d={`M${x} ${padT + plotH} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + barW - r} Q${x + barW} ${y} ${x + barW} ${y + r} V${padT + plotH} Z`} fill="#9a3324" opacity={hover === null || hover === i ? 1 : 0.45} style={{ transition: 'opacity .15s' }} />}
                  {(range === 7 || i % 2 === 1 || isToday) && (
                    <text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize="11" fontWeight={isToday ? 800 : 500} fill={isToday ? '#4a1310' : '#2b171499'}>{isToday ? 'Today' : fmtDay(d.k)}</text>
                  )}
                </g>
              )
            })}
          </svg>
          {h && (
            <div className="pointer-events-none absolute top-0 animate-fade-in rounded-2xl bg-maroon-900 px-3 py-2 text-xs text-cream-50 shadow-xl" style={{ left: `clamp(0px, calc(${((padL + hover * bw + bw / 2) / W) * 100}% - 70px), calc(100% - 140px))`, width: 140 }}>
              <div className="font-semibold text-cream-50/70">{new Date(h.k).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
              <div className="text-base font-extrabold">{inr(h.revenue)}</div>
              <div className="text-cream-50/70">{h.count} orders</div>
            </div>
          )}
        </div>
      )}
      <div className="mt-2 flex items-center gap-1.5 text-xs text-ink/45"><TrendingUp className="h-3.5 w-3.5" /> Revenue per day (order totals incl. delivery)</div>
    </div>
  )
}
