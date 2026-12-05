import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL } from '../lib/config.js'

export default function Footer({ t, lang }) {
  return (
    <footer className="bg-leaf-800 text-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold">
              {lang === 'ur' ? RESTAURANT.nameUr : RESTAURANT.name}
            </p>
            <p className="mt-1 text-sm text-white/75">
              {lang === 'ur' ? RESTAURANT.taglineUr : RESTAURANT.tagline}
            </p>
            <p className="mt-2 text-sm text-white/75">
              {lang === 'ur' ? RESTAURANT.addressUr : RESTAURANT.address}
            </p>
            <p className="mt-1 text-sm">
              <a href={PHONE_TEL} className="font-bold text-saffron-400">
                {PHONE_DISPLAY}
              </a>{' '}
              · {t.openToday}
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-sm font-medium">
            <a href="#menu" className="hover:text-saffron-400">
              {t.navMenu}
            </a>
            <a href="#deals" className="hover:text-saffron-400">
              {t.navDeals}
            </a>
            <a href="#reviews" className="hover:text-saffron-400">
              {t.navReviews}
            </a>
            <a href="#visit" className="hover:text-saffron-400">
              {t.navVisit}
            </a>
          </nav>
        </div>
        <p className="mt-8 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/60">
          {t.footerNote}
        </p>
      </div>
    </footer>
  )
}
