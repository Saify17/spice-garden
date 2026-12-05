import { REVIEWS } from '../data/menu.js'
import { RESTAURANT } from '../lib/config.js'

export default function Reviews({ t, lang }) {
  return (
    <section id="reviews" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
      <h2 className="font-display text-3xl font-bold">{t.reviewsTitle}</h2>
      <p className="mt-1 text-stone-600">
        ★ {RESTAURANT.rating} · {RESTAURANT.reviewCount.toLocaleString('en-US')}{' '}
        {t.reviewsLabel}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r) => (
          <figure
            key={r.name}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200"
          >
            <div className="text-lg tracking-wide text-saffron-500" aria-label={`${r.stars} stars`}>
              {'★'.repeat(r.stars)}
              {'☆'.repeat(5 - r.stars)}
            </div>
            <blockquote className="mt-2 text-sm leading-relaxed text-stone-700">
              “{r.text[lang]}”
            </blockquote>
            <figcaption className="mt-3 text-sm font-bold text-leaf-700">
              — {r.name}
            </figcaption>
          </figure>
        ))}
        <div className="flex flex-col items-start justify-center rounded-2xl bg-leaf-800 p-5 text-white">
          <p className="font-display text-2xl font-bold">
            {lang === 'en' ? 'Hungry already?' : 'بھوک لگ گئی؟'}
          </p>
          <p className="mt-1 text-sm text-white/85">
            {lang === 'en'
              ? 'Order now — hot food at your door in 30–45 minutes.'
              : 'ابھی آرڈر کریں — 30–45 منٹ میں گرم کھانا آپ کے دروازے پر۔'}
          </p>
          <a
            href="#menu"
            className="mt-4 rounded-full bg-saffron-500 px-5 py-2.5 text-sm font-bold text-leaf-800 hover:bg-saffron-400"
          >
            {t.viewMenu}
          </a>
        </div>
      </div>
    </section>
  )
}
