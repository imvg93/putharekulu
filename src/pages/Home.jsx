import { Link, useNavigate } from 'react-router-dom'
import { Truck, Droplets, HandHeart, Wheat, Flame, Droplet, Hand, Heart, Copy, ArrowRight, Sparkles } from 'lucide-react'
import { useStore } from '../store'
import { CATEGORIES, OFFERS, REVIEWS, STORY, INSTAGRAM_POSTS, SHOP } from '../config/shop'
import SweetArt from '../components/SweetArt'
import { ProductCard, SectionHead, Stars, InstagramIcon } from '../components/ui'

const STORY_ICONS = { grain: Wheat, flame: Flame, drop: Droplet, hand: Hand }

function SampleTag() {
  return <span className="ml-2 inline-block rounded-full bg-cream-200 px-2 py-0.5 align-middle font-sans text-[10px] font-bold uppercase tracking-wider text-ink/50">Sample</span>
}

export default function Home() {
  const { t, L, products, notify } = useStore()
  const nav = useNavigate()
  const best = products.filter((p) => p.bestseller)

  return (
    <div>
      {/* HERO */}
      <section className="kolam-bg relative overflow-hidden bg-maroon-900 px-5 pb-10 pt-4 text-cream-50 md:rounded-b-[40px] md:px-12 md:pb-16 md:pt-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-turmeric-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-sindoor-500/20 blur-3xl" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.05fr_1fr]">
          <div className="order-2 md:order-1">
            <p className="animate-fade-up text-[11px] font-bold uppercase tracking-[0.28em] text-turmeric-400">{t('heroKicker')}</p>
            <h1 className="mt-3 animate-fade-up font-serif text-[40px] font-bold leading-[1.02] [animation-delay:80ms] md:text-6xl">
              {t('heroTitle')}
            </h1>
            <p className="mt-4 max-w-md animate-fade-up text-[15px] leading-relaxed text-cream-50/75 [animation-delay:160ms]">{t('heroSub')}</p>
            <div className="mt-6 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <Link to="/menu" className="btn-gold h-14 px-7 text-base">{t('orderNow')} <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/menu?cat=gift" className="tap inline-flex h-14 items-center gap-2 rounded-full border border-turmeric-400/50 px-6 font-semibold text-turmeric-300">{t('giftBoxes')}</Link>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative mx-auto max-w-[340px] animate-float md:max-w-[440px]">
              <div className="absolute -inset-3 rounded-[34px] bg-gradient-to-br from-gold-300 via-gold-500 to-gold-600 opacity-80" />
              <div className="absolute -inset-1.5 rounded-[30px] bg-maroon-900" />
              <img src="./logo.jpg" alt="Naidu Putharekulu, Atreyapuram. Made with pure ghee. Pan-India shipping available." className="relative aspect-square w-full rounded-[26px] object-cover shadow-2xl" />
              <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-cream-50 px-4 py-2 text-xs font-bold text-maroon-800 shadow-xl">
                <Stars value={5} size="h-3 w-3" /> 4.9 · {SHOP.instagramFollowers} {t('followers').split(' ')[0]}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="mx-5 -mt-1 grid grid-cols-3 gap-2 pt-6 md:mx-0 md:pt-8">
        {[[Droplets, 'pureGhee'], [HandHeart, 'handmade'], [Truck, 'panIndia']].map(([Icon, k]) => (
          <div key={k} className="flex flex-col items-center gap-1.5 rounded-2xl bg-cream-50 px-2 py-3 text-center ring-1 ring-gold-300/40">
            <Icon className="h-5 w-5 text-gold-600" />
            <span className="text-[11px] font-bold leading-tight text-maroon-800 md:text-sm">{t(k)}</span>
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <section className="mt-10">
        <SectionHead title={t('categories')} />
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-5 md:overflow-visible">
          {CATEGORIES.map((c, i) => (
            <Link key={c.id} to={`/menu?cat=${c.id}`} className="tap group w-[116px] shrink-0 animate-fade-up text-center md:w-auto" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="aspect-square overflow-hidden rounded-[28px] shadow-md ring-2 ring-gold-300/50 transition group-hover:ring-turmeric-500">
                <SweetArt variant={c.art} label={L(c.name)} />
              </div>
              <div className="mt-2 font-serif text-lg font-bold leading-tight text-maroon-800">{L(c.name)}</div>
              <div className="line-clamp-1 text-[11px] text-ink/55">{L(c.blurb)}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="mt-10">
        <SectionHead title={t('bestsellers')} to="/menu" cta={t('viewAll')} />
        <div className="no-scrollbar flex snap-x gap-3.5 overflow-x-auto px-5 pb-3 md:grid md:grid-cols-4 md:overflow-visible">
          {best.map((p, i) => (
            <div key={p.id} className="w-[46%] min-w-[168px] shrink-0 snap-start md:w-auto">
              <ProductCard p={p} i={i} />
            </div>
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section className="mt-10">
        <SectionHead title={t('offers')} />
        <div className="no-scrollbar flex snap-x gap-3.5 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {OFFERS.map((o) => {
            const p = products.find((x) => x.id === o.productId)
            const tone = {
              maroon: 'bg-maroon-800 text-cream-50',
              gold: 'bg-turmeric-500 text-maroon-900',
              red: 'bg-sindoor-600 text-cream-50',
            }[o.tone]
            return (
              <div key={o.id} className={`relative flex w-[84%] shrink-0 snap-center overflow-hidden rounded-[28px] ${tone} md:w-auto`}>
                <div className="relative z-10 flex flex-1 flex-col p-5 pr-2">
                  <Sparkles className="h-5 w-5 opacity-80" />
                  <h3 className="mt-2 font-serif text-[26px] font-bold leading-none">{L(o.title)}</h3>
                  <p className="mt-2 text-[13px] leading-snug opacity-85">{L(o.text)}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button onClick={() => nav(o.link || `/product/${o.productId}`)} className="tap h-10 rounded-full bg-cream-50 px-4 text-sm font-bold text-maroon-800">
                      {o.link ? t('enquire') : t('shopNow')}
                    </button>
                    {o.coupon && (
                      <button
                        onClick={() => { navigator.clipboard?.writeText(o.coupon).catch(() => {}); notify(`${t('copied')}: ${o.coupon}`) }}
                        className="tap inline-flex h-10 items-center gap-1.5 rounded-full border border-dashed border-current px-3 text-xs font-extrabold tracking-wider"
                      >
                        <Copy className="h-3.5 w-3.5" /> {o.coupon}
                      </button>
                    )}
                  </div>
                </div>
                <div className="relative -mr-6 w-[42%] shrink-0 self-end">
                  <div className="aspect-square overflow-hidden rounded-tl-[40px]"><SweetArt variant={p?.art || 'gift'} image={p?.image} /></div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* HOW IT'S MADE */}
      <section className="kolam-bg mt-12 bg-maroon-900 px-5 py-10 text-cream-50 md:rounded-[36px] md:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-turmeric-400">{L(SHOP.town)}</p>
        <h2 className="mt-2 font-serif text-[34px] font-bold leading-none">{t('howMade')}</h2>
        <p className="mt-2 text-sm text-cream-50/70">{t('howMadeSub')}</p>
        <div className="gold-rule my-6 opacity-60" />
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-4">
          {STORY.map((s, i) => {
            const Icon = STORY_ICONS[s.icon]
            return (
              <li key={i} className="flex gap-4 md:flex-col">
                <div className="relative shrink-0">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-turmeric-400 to-turmeric-600 text-maroon-900 shadow-lg">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-cream-50 font-serif text-sm font-bold text-maroon-800">{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-turmeric-300">{L(s.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cream-50/75">{L(s.text)}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      {/* REVIEWS */}
      <section className="mt-12">
        <div className="mb-4 px-5">
          <h2 className="section-title">{t('reviews')}<SampleTag /></h2>
          <div className="mt-1 flex items-center gap-2 text-sm text-ink/60">
            <Stars value={5} /> <b className="text-maroon-800">4.9</b> · 5,000+ reviews
          </div>
        </div>
        <div className="no-scrollbar flex snap-x gap-3.5 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-4 md:overflow-visible">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="card w-[80%] shrink-0 snap-center p-5 md:w-auto">
              <div className="font-serif text-5xl leading-[0.5] text-turmeric-500">“</div>
              <blockquote className="mt-2 text-[14px] leading-relaxed text-ink/80">{L(r.text)}</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-maroon-800 font-serif text-lg font-bold text-turmeric-400">{r.name[0]}</span>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-maroon-800">{r.name}</div>
                  <div className="text-xs text-ink/50">{r.city} · <Stars value={r.rating} size="h-3 w-3" /></div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="mt-12 px-5">
        <div className="card overflow-hidden p-5 md:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-tr from-turmeric-500 via-sindoor-500 to-maroon-700 p-[3px]">
              <img src="./logo.jpg" alt="" className="h-14 w-14 rounded-full border-2 border-cream-50 object-cover" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-bold text-maroon-800">@{SHOP.instagramHandle}</div>
              <div className="text-sm text-ink/60"><b className="text-maroon-800">{SHOP.instagramFollowers}</b> {t('followers')}</div>
            </div>
          </div>
          <h2 className="mt-4 font-serif text-[26px] font-bold text-maroon-800">{t('instagram')}</h2>
          <div className="mt-4 grid grid-cols-3 gap-1.5 md:grid-cols-6">
            {INSTAGRAM_POSTS.map((post, i) => (
              <a key={i} href={`https://instagram.com/${SHOP.instagramHandle}`} target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden rounded-xl">
                <SweetArt variant={post.art} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-maroon-900/70 p-2 text-center text-cream-50 opacity-0 transition group-hover:opacity-100 group-active:opacity-100">
                  <span className="flex items-center gap-1 text-sm font-bold"><Heart className="h-4 w-4 fill-current" /> {post.likes}</span>
                  <span className="line-clamp-2 text-[10px]">{post.caption}</span>
                </div>
              </a>
            ))}
          </div>
          <a href={`https://instagram.com/${SHOP.instagramHandle}`} target="_blank" rel="noreferrer" className="tap mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-maroon-800 via-sindoor-600 to-turmeric-600 font-bold text-white md:w-auto md:px-8">
            <InstagramIcon /> {t('follow')}
          </a>
        </div>
      </section>

      {/* BULK CTA */}
      <section className="mt-8 px-5">
        <Link to="/bulk" className="tap relative flex items-center gap-4 overflow-hidden rounded-[28px] bg-gradient-to-r from-turmeric-500 to-turmeric-400 p-5 text-maroon-900">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl shadow-md"><SweetArt variant="gift" /></div>
          <div className="flex-1">
            <h3 className="font-serif text-2xl font-bold leading-tight">{t('bulkTitle')}</h3>
            <p className="text-[13px] font-medium opacity-80">{t('bulkPerks3')} · {t('bulkPerks2')}</p>
          </div>
          <ArrowRight className="h-6 w-6 shrink-0" />
        </Link>
      </section>
    </div>
  )
}
