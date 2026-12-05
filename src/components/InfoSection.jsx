import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL } from '../lib/config.js'

export default function InfoSection({ t, lang }) {
  return (
    <section id="visit" className="bg-cream-dark/60 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-3xl font-bold">{t.visitTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <h3 className="font-display text-xl font-bold">{t.hoursTitle}</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-stone-600">{t.hoursDaily}</dt>
                <dd className="font-bold">{t.hoursDailyTime}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-stone-600">{t.hoursFriday}</dt>
                <dd className="font-bold">{t.hoursFridayTime}</dd>
              </div>
            </dl>
            <p className="mt-3 rounded-xl bg-leaf-50 px-3 py-2 text-sm font-semibold text-leaf-800">
              {t.openToday}
            </p>
            <p className="mt-3 text-sm text-stone-600">
              {t.callNow}:{' '}
              <a href={PHONE_TEL} className="font-bold text-leaf-700">
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <h3 className="font-display text-xl font-bold">{t.locationTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              {lang === 'ur' ? RESTAURANT.addressUr : RESTAURANT.address}
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bosan+Road+Gulgasht+Colony+Multan"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-full bg-leaf-700 px-4 py-2 text-sm font-bold text-white hover:bg-leaf-600"
            >
              {lang === 'en' ? 'Get Directions →' : 'راستہ دیکھیں →'}
            </a>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
            <h3 className="font-display text-xl font-bold">{t.deliveryTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              <li>✓ {t.minOrder}</li>
              <li>✓ {t.deliveryFeeLine}</li>
              <li>✓ {t.deliveryTimeLine}</li>
              <li>✓ {t.paymentLine}</li>
            </ul>
            <p className="mt-3 text-sm font-bold text-stone-600">
              {t.areasLabel}:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {RESTAURANT.deliveryAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-stone-600 ring-1 ring-stone-200"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
