import { useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Plus, Search, ChevronLeft, Camera, Trash2, Pencil, ImageOff } from 'lucide-react'
import { useStore } from '../store'
import { CATEGORIES } from '../config/shop'
import { inr } from '../i18n'
import SweetArt from '../components/SweetArt'

function Switch({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onChange} className={`tap relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-leaf' : 'bg-cream-300'}`}>
      <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-6' : 'left-1'}`} />
    </button>
  )
}

export function AdminProducts() {
  const { products, L, toggleStock, notify } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const list = products.filter((p) => (cat === 'all' || p.category === cat) && (!q || (p.name.en + p.name.te).toLowerCase().includes(q.toLowerCase())))
  const soldOut = products.filter((p) => !p.inStock).length

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-[34px] font-bold text-maroon-800">Products</h1>
          <p className="text-sm text-ink/55">{products.length} products · {soldOut} sold out</p>
        </div>
        <Link to="/admin/products/new" className="btn-gold !h-11 !px-4 !text-sm"><Plus className="h-4 w-4" /> Add</Link>
      </div>
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-800/50" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="field !rounded-full pl-12" />
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
        <button onClick={() => setCat('all')} className={`chip ${cat === 'all' ? 'chip-on' : 'chip-off'}`}>All</button>
        {CATEGORIES.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={`chip ${cat === c.id ? 'chip-on' : 'chip-off'}`}>{c.name.en}</button>)}
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.id} className="card flex items-center gap-3 p-3">
            <Link to={`/admin/products/${p.id}`} className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl"><SweetArt variant={p.art} image={p.image} /></Link>
            <Link to={`/admin/products/${p.id}`} className="min-w-0 flex-1">
              <div className="truncate font-bold text-maroon-800">{L(p.name)}</div>
              <div className="text-xs text-ink/50">{CATEGORIES.find((c) => c.id === p.category)?.name.en}{p.bestseller ? ' · ★ Bestseller' : ''}</div>
              <div className="mt-0.5 text-sm font-extrabold text-maroon-800">{inr(p.price)} <span className="text-xs font-normal text-ink/40">{p.fixedBox ? '/ box' : '/ 10 pcs'}</span></div>
            </Link>
            <div className="flex flex-col items-end gap-1.5">
              <Switch on={p.inStock} label="In stock" onChange={() => { toggleStock(p.id); notify(`${p.name.en}: ${p.inStock ? 'Sold out' : 'In stock'}`) }} />
              <span className={`text-[10px] font-bold uppercase ${p.inStock ? 'text-leaf' : 'text-sindoor-600'}`}>{p.inStock ? 'In stock' : 'Sold out'}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const blank = {
  id: '', category: 'jaggery', art: 'jaggery', price: 300, mrp: 340, bestseller: false, inStock: true, rating: 5, reviews: 0, image: null,
  name: { en: '', te: '' }, short: { en: '', te: '' }, desc: { en: '', te: '' }, ingredients: { en: '', te: '' },
  shelf: { en: '15 days at room temperature · 30 days refrigerated', te: 'గది ఉష్ణోగ్రతలో 15 రోజులు · ఫ్రిజ్‌లో 30 రోజులు' },
}

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const size = 640
      const c = document.createElement('canvas')
      c.width = size; c.height = size
      const s = Math.min(img.width, img.height)
      c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = reject
    img.src = url
  })
}

export function ProductEditor() {
  const { id } = useParams()
  const isNew = id === 'new'
  const { products, saveProduct, deleteProduct, notify } = useStore()
  const nav = useNavigate()
  const existing = products.find((p) => p.id === id)
  const [p, setP] = useState(() => structuredClone(existing || blank))
  const [err, setErr] = useState('')
  const fileRef = useRef()

  if (!isNew && !existing) return <div className="py-10 text-center"><p className="text-ink/60">Product not found.</p><Link to="/admin/products" className="btn-primary mt-4">Back</Link></div>

  const set = (k, v) => setP((s) => ({ ...s, [k]: v }))
  const setL = (k, lang, v) => setP((s) => ({ ...s, [k]: { ...s[k], [lang]: v } }))

  const onFile = async (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    try { set('image', await resizeImage(f)); notify('Photo added') } catch { notify('Could not read that image', 'err') }
    e.target.value = ''
  }

  const save = () => {
    if (!p.name.en.trim()) { setErr('English name is required'); return }
    if (!(+p.price > 0)) { setErr('Price must be more than 0'); return }
    const cat = p.category
    const out = {
      ...p,
      id: p.id || p.name.en.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString(36).slice(-4),
      price: +p.price, mrp: +p.mrp || +p.price,
      art: cat === 'gift' ? 'gift' : cat,
      fixedBox: cat === 'gift',
      name: { en: p.name.en.trim(), te: p.name.te.trim() || p.name.en.trim() },
      short: { en: p.short.en, te: p.short.te || p.short.en },
      desc: { en: p.desc.en, te: p.desc.te || p.desc.en },
      ingredients: { en: p.ingredients.en, te: p.ingredients.te || p.ingredients.en },
    }
    try {
      saveProduct(out)
      notify(isNew ? 'Product added to the menu' : 'Changes saved')
      nav('/admin/products')
    } catch { setErr('Could not save. Try a smaller photo.') }
  }

  return (
    <div className="pb-24 md:pb-0">
      <Link to="/admin/products" className="tap inline-flex h-10 items-center gap-1 text-sm font-bold text-maroon-800"><ChevronLeft className="h-5 w-5" /> Products</Link>
      <h1 className="font-serif text-[34px] font-bold text-maroon-800">{isNew ? 'Add product' : 'Edit product'}</h1>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-sm space-y-3 lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-3xl ring-1 ring-gold-300/50">
            <SweetArt variant={p.category === 'gift' ? 'gift' : p.category} image={p.image} />
            {!p.inStock && <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-cream-50">Sold out</span>}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => fileRef.current.click()} className="btn-primary !h-11 !text-sm"><Camera className="h-4 w-4" /> {p.image ? 'Change' : 'Upload'}<span className="max-[379px]:hidden"> photo</span></button>
            <button disabled={!p.image} onClick={() => set('image', null)} className="btn-ghost !h-11 !text-sm disabled:opacity-40"><ImageOff className="h-4 w-4" /> Remove</button>
          </div>
          <div className="card space-y-3 p-4">
            <label className="flex items-center justify-between"><span className="font-semibold text-maroon-800">In stock</span><Switch on={p.inStock} onChange={() => set('inStock', !p.inStock)} label="In stock" /></label>
            <label className="flex items-center justify-between"><span className="font-semibold text-maroon-800">Bestseller badge</span><Switch on={p.bestseller} onChange={() => set('bestseller', !p.bestseller)} label="Bestseller" /></label>
          </div>
        </div>

        <div className="card space-y-4 p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="label">Name (English)</label><input className="field" value={p.name.en} onChange={(e) => setL('name', 'en', e.target.value)} /></div>
            <div><label className="label">Name (తెలుగు)</label><input className="field" value={p.name.te} onChange={(e) => setL('name', 'te', e.target.value)} /></div>
          </div>
          <div>
            <label className="label">Category</label>
            <div className="flex flex-wrap gap-2">{CATEGORIES.map((c) => <button type="button" key={c.id} onClick={() => set('category', c.id)} className={`chip ${p.category === c.id ? 'chip-on' : 'chip-off'}`}>{c.name.en}</button>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Price ₹ {p.category === 'gift' ? '(per box)' : '(10 pcs)'}</label><input className="field" inputMode="numeric" value={p.price} onChange={(e) => set('price', e.target.value.replace(/\D/g, ''))} /></div>
            <div><label className="label">MRP ₹ (strike-through)</label><input className="field" inputMode="numeric" value={p.mrp} onChange={(e) => set('mrp', e.target.value.replace(/\D/g, ''))} /></div>
          </div>
          {p.category !== 'gift' && <p className="-mt-2 text-xs text-ink/50">20 pcs = {inr(Math.round((p.price * 1.9) / 10) * 10)} · 30 pcs = {inr(Math.round((p.price * 2.75) / 10) * 10)} (calculated automatically)</p>}
          <div><label className="label">Short line</label><input className="field" value={p.short.en} onChange={(e) => setL('short', 'en', e.target.value)} placeholder="e.g. Jaggery & pure ghee" /></div>
          <div><label className="label">Description</label><textarea rows={3} className="field !h-auto py-3" value={p.desc.en} onChange={(e) => setL('desc', 'en', e.target.value)} /></div>
          <div><label className="label">Ingredients</label><input className="field" value={p.ingredients.en} onChange={(e) => setL('ingredients', 'en', e.target.value)} /></div>
          <div><label className="label">Shelf life</label><input className="field" value={p.shelf.en} onChange={(e) => setL('shelf', 'en', e.target.value)} /></div>
          {err && <p className="text-sm font-semibold text-sindoor-600">{err}</p>}
          <div className="flex gap-2 pt-1">
            {!isNew && <button onClick={() => { if (confirm(`Delete “${p.name.en}” from the menu?`)) { deleteProduct(p.id); notify('Product deleted'); nav('/admin/products') } }} className="btn-ghost !px-4 !text-sindoor-600" aria-label="Delete"><Trash2 className="h-5 w-5" /></button>}
            <button onClick={save} className="btn-primary flex-1"><Pencil className="h-4 w-4" /> {isNew ? 'Add to menu' : 'Save changes'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
