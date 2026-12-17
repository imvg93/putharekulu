import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { useStore } from '../store'
import { CATEGORIES } from '../config/shop'
import { ProductCard } from '../components/ui'

export default function Menu() {
  const { t, L, products } = useStore()
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'all'
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('popular')
  const [stockOnly, setStockOnly] = useState(false)

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    let r = products.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false
      if (stockOnly && !p.inStock) return false
      if (!query) return true
      const c = CATEGORIES.find((x) => x.id === p.category)
      return [p.name.en, p.name.te, p.short.en, p.short.te, p.ingredients.en, c?.name.en, c?.name.te].join(' ').toLowerCase().includes(query)
    })
    const by = {
      popular: (a, b) => (b.bestseller - a.bestseller) || b.reviews - a.reviews,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    }[sort]
    return [...r].sort(by)
  }, [products, cat, q, sort, stockOnly])

  const setCat = (id) => setParams(id === 'all' ? {} : { cat: id }, { replace: true })
  const filtered = q || cat !== 'all' || stockOnly

  return (
    <div className="pt-2">
      <div className="px-5">
        <h1 className="section-title !text-[34px]">{t('menu')}</h1>
        <p className="text-sm text-ink/55">{products.length} sweets · sample prices per box</p>
      </div>

      <div className="sticky top-[68px] z-30 bg-cream-100/95 pb-3 pt-3 backdrop-blur-md">
        <div className="px-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-800/50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} className="field !h-[52px] !rounded-full pl-12 pr-12 shadow-sm" type="search" />
            {q && (
              <button onClick={() => setQ('')} aria-label="Clear search" className="tap absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-cream-200 text-maroon-800">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-5">
          <button onClick={() => setCat('all')} className={`chip ${cat === 'all' ? 'chip-on' : 'chip-off'}`}>{t('all')}</button>
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`chip ${cat === c.id ? 'chip-on' : 'chip-off'}`}>{L(c.name)}</button>
          ))}
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2 px-5">
          <label className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-cream-300 bg-cream-50 pl-3.5 pr-2 text-sm font-semibold text-maroon-800">
            <SlidersHorizontal className="h-4 w-4" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none bg-transparent pr-1 !text-sm outline-none">
              <option value="popular">{t('popular')}</option>
              <option value="low">{t('priceLow')}</option>
              <option value="high">{t('priceHigh')}</option>
              <option value="rating">{t('rating')}</option>
            </select>
          </label>
          <button onClick={() => setStockOnly((v) => !v)} className={`chip !h-10 ${stockOnly ? 'chip-on' : 'chip-off'}`}>
            <span className={`h-2 w-2 rounded-full ${stockOnly ? 'bg-turmeric-400' : 'bg-leaf'}`} /> {t('inStockOnly')}
          </button>
        </div>
      </div>

      {list.length ? (
        <div className="grid grid-cols-2 gap-3.5 px-5 pt-1 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      ) : (
        <div className="mx-5 mt-6 rounded-3xl border border-dashed border-cream-300 p-10 text-center">
          <p className="font-serif text-2xl font-bold text-maroon-800">{t('noResults')}</p>
          {filtered && <button onClick={() => { setQ(''); setCat('all'); setStockOnly(false) }} className="btn-ghost mt-4">{t('clearFilters')}</button>}
        </div>
      )}
    </div>
  )
}
