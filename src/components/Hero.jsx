import { HERO_IMG } from '../data/menu.js'
import { RESTAURANT, PHONE_TEL, PHONE_DISPLAY } from '../lib/config.js'

export default function Hero({ t, lang, onOrderWhatsApp }) {
  return (
    <section id="top" className="bg-leaf-800 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:items-center md:py-16">
        <div>
          <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-saffron-400">
            {lang === 'ur' ? RESTAURANT.taglineUr : RESTAURANT.tagline}
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">
            {t.heroSub}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-3 py-1.5 font-semibold">
              ★ {RESTAURANT.rating} · {RESTAURANT.reviewCount.toLocaleString('en-US')}{' '}
              {t.reviewsLabel}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 font-semibold">
              {t.openToday}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onOrderWhatsApp}
              className="rounded-full bg-saffron-500 px-6 py-3 text-base font-bold text-leaf-800 shadow hover:bg-saffron-400"
            >
              {t.orderWhatsApp}
            </button>
            <a
              href="#menu"
              className="rounded-full border-2 border-white/70 px-6 py-3 text-base font-bold hover:bg-white/10"
            >
              {t.viewMenu}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
            <span>✓ {t.freeDelivery}</span>
            <span>✓ {t.cod}</span>
            <span>✓ {t.fastDelivery}</span>
          </div>
        </div>

        <div className="relative">
          <img
            src={HERO_IMG}
            alt={lang === 'ur' ? 'اسپائس گارڈن کا کھانا' : 'Spice Garden food'}
            className="h-72 w-full rounded-3xl object-cover shadow-2xl md:h-96"
            loading="eager"
          />
          <div className="absolute bottom-4 start-4 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl">
            <p className="text-xs font-semibold text-chilli-600">
              {lang === 'en' ? "Chef's Special" : 'شیف کی پسند'}
            </p>
            <p className="font-display text-base font-bold">
              {lang === 'en' ? 'Chicken Karahi (Half)' : 'چکن کڑاہی (آدھی)'}
            </p>
            <p className="text-sm font-bold text-leaf-700">Rs 750</p>
          </div>
          <a
            href={PHONE_TEL}
            className="absolute top-4 end-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf-800 shadow-xl"
          >
            {t.callNow}: {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  )
}
