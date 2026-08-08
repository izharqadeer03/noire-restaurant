'use client'

import { BRAND, HOURS, NAV_LINKS } from '@/lib/content'
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider'

const YEAR = 2026

export function Footer() {
  const { scrollTo } = useSmoothScroll()

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <footer className="border-t border-line bg-void">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Wordmark */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={go('#top')}
              className="font-display text-3xl font-light tracking-[0.24em] text-bone"
            >
              {BRAND.name}
            </a>
            <p className="body-lg mt-5 max-w-[28ch] !text-sm">{BRAND.tagline}</p>
            <p className="eyebrow mt-6 text-muted/60">{BRAND.cuisine}</p>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={go(link.href)}
                    className="link-wipe inline-block font-sans text-sm font-light text-muted transition-colors hover:text-bone"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Contact</p>
            <address className="space-y-3 not-italic">
              {BRAND.address.map((line) => (
                <span
                  key={line}
                  className="block font-sans text-sm font-light leading-relaxed text-muted"
                >
                  {line}
                </span>
              ))}
              <a
                href={BRAND.phoneHref}
                className="link-wipe inline-block font-sans text-sm font-light text-muted transition-colors hover:text-bone"
              >
                {BRAND.phone}
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="link-wipe block font-sans text-sm font-light text-muted transition-colors hover:text-bone"
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-wipe inline-block font-sans text-sm font-light text-muted transition-colors hover:text-bone"
              >
                Instagram
              </a>
            </address>
          </div>

          {/* Hours */}
          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Hours</p>
            <dl className="space-y-3">
              {HOURS.map((row) => (
                <div key={row.days}>
                  <dt className="font-sans text-[0.75rem] font-light text-muted/70">{row.days}</dt>
                  <dd className="font-sans text-sm font-light text-bone/80">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-muted/55">
            © {YEAR} {BRAND.name}. All rights reserved.
          </p>
          <p className="eyebrow text-muted/40">
            A fictional brand, built as a front-end demonstration.
          </p>
        </div>
      </div>
    </footer>
  )
}
