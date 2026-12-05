import { useMemo, useState } from 'react'
import { MENU } from '../data/menu.js'
import { CATEGORIES } from '../lib/i18n.js'
import { formatRs } from '../lib/config.js'

function Spice({ level, t }) {
  if (level === 0) return null
  const label =
    level === 1 ? t.spiceMild : level === 2 ? t.spiceMedium : t.spiceHot
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-chilli-600">
      {'🌶'.repeat(level)} {label}
    </span>
  )
}

function DishCard({ dish, lang, t, qty, onAdd, onSetQty }) {
  const badge =
    dish.badge === 'chef'
      ? t.chefSpecial
      : dish.badge === 'bestseller'
        ? t.bestseller
        : null
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
      <div className="relative">
        <img
          src={dish.photo}
          alt={dish.name[lang]}
          className="h-56 md:h-44 w-full object-cover"
          loading="lazy"
        />
        {badge && (
          <span className="absolute top-2 start-2 rounded-full bg-saffron-500 px-2.5 py-1 text-xs font-bold text-leaf-800">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug">
            {dish.name[lang]}
          </h3>
          <span className="shrink-0 text-lg font-bold text-leaf-700">
            {formatRs(dish.price)}
          </span>
        </div>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-stone-600">
          {dish.desc[lang]}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <Spice level={dish.spice} t={t} />
          {qty === 0 ? (
            <button
              onClick={() => onAdd(dish.id)}
              className="ms-auto rounded-full bg-leaf-700 px-5 py-2 text-sm font-bold text-white hover:bg-leaf-600"
            >
              + {t.add}
            </button>
          ) : (
            <span className="ms-auto inline-flex items-center rounded-full bg-leaf-700 text-white">
              <button
                onClick={() => onSetQty(dish.id, qty - 1)}
                className="px-3 py-2 text-lg font-bold"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-6 text-center text-sm font-bold">{qty}</span>
              <button
                onClick={() => onSetQty(dish.id, qty + 1)}
                className="px-3 py-2 text-lg font-bold"
                aria-label="Increase quantity"
              >
                +
              </button>
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default function MenuSection({ t, lang, cart, onAdd, onSetQty }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [bestOnly, setBestOnly] = useState(false)

  const dishes = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU.filter((d) => {
      if (category !== 'all' && d.category !== category) return false
      if (bestOnly && d.badge !== 'bestseller') return false
      if (!q) return true
      return (
        d.name.en.toLowerCase().includes(q) ||
        d.name.ur.includes(query.trim()) ||
        d.desc.en.toLowerCase().includes(q)
      )
    })
  }, [category, query, bestOnly])

  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
      <h2 className="font-display text-3xl font-bold">{t.menuTitle}</h2>
      <p className="mt-1 text-stone-600">{t.menuSub}</p>

      <div className="sticky top-[60px] z-30 -mx-4 mt-6 bg-cream px-4 py-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-leaf-600"
        />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                category === c.id
                  ? 'bg-leaf-700 text-white'
                  : 'bg-white text-stone-700 ring-1 ring-stone-300 hover:ring-leaf-600'
              }`}
            >
              {c[lang]}
            </button>
          ))}
          <button
            onClick={() => setBestOnly((v) => !v)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
              bestOnly
                ? 'bg-saffron-500 text-leaf-800'
                : 'bg-white text-stone-700 ring-1 ring-stone-300'
            }`}
          >
            ★ {t.bestsellers}
          </button>
        </div>
      </div>

      {dishes.length === 0 ? (
        <p className="py-10 text-center text-stone-500">
          {lang === 'en'
            ? 'No dishes match your search. Try another word.'
            : 'آپ کی تلاش سے کوئی کھانا نہیں ملا۔ کوئی اور لفظ آزمائیں۔'}
        </p>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d) => (
            <DishCard
              key={d.id}
              dish={d}
              lang={lang}
              t={t}
              qty={cart[d.id] || 0}
              onAdd={onAdd}
              onSetQty={onSetQty}
            />
          ))}
        </div>
      )}
    </section>
  )
}
