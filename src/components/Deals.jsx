import { DEALS } from '../data/menu.js'
import { formatRs } from '../lib/config.js'

export default function Deals({ t, lang, cart, onAdd, onSetQty }) {
  return (
    <section id="deals" className="bg-cream-dark/60 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-3xl font-bold">{t.dealsTitle}</h2>
        <p className="mt-1 text-stone-600">{t.dealsSub}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {DEALS.map((deal) => {
            const qty = cart[deal.id] || 0
            return (
              <article
                key={deal.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200"
              >
                <img
                  src={deal.photo}
                  alt={deal.name[lang]}
                  className="h-56 md:h-44 w-full object-cover"
                  loading="lazy"
                />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-xl font-bold">
                    {deal.name[lang]}
                  </h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-stone-600">
                    {deal.desc[lang]}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-stone-500">
                    {t.serves} {deal.serves[lang]}{' '}
                    {lang === 'en' ? 'people' : 'افراد'}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p>
                      <span className="text-xl font-bold text-leaf-700">
                        {formatRs(deal.price)}
                      </span>{' '}
                      <span className="text-sm text-stone-400 line-through">
                        {t.was} {formatRs(deal.wasPrice)}
                      </span>
                    </p>
                    {qty === 0 ? (
                      <button
                        onClick={() => onAdd(deal.id)}
                        className="rounded-full bg-saffron-500 px-4 py-2 text-sm font-bold text-leaf-800 hover:bg-saffron-400"
                      >
                        + {t.addDeal}
                      </button>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-leaf-700 text-white">
                        <button
                          onClick={() => onSetQty(deal.id, qty - 1)}
                          className="px-3 py-2 text-lg font-bold"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold">
                          {qty}
                        </span>
                        <button
                          onClick={() => onSetQty(deal.id, qty + 1)}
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
          })}
        </div>
      </div>
    </section>
  )
}
