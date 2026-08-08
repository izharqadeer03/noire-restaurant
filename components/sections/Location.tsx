'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { BRAND, HOURS } from '@/lib/content'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { Reveal } from '@/components/animations/Reveal'
import { useCursorTarget } from '@/components/cursor/CursorProvider'

/**
 * Contact details beside a drawn map rather than an embedded one — an iframe
 * would import Google's light UI into a very dark page and break the spell.
 */
export function Location() {
  return (
    <Section tone="void" aria-label="Location and opening hours">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index="13">Find Us</Eyebrow>

            <SplitLines
              as="h2"
              className="display-md mt-8 max-w-[12ch] font-display font-light text-bone"
              lines={[
                'Lodhi Estate,',
                <em key="b" className="italic text-wine/90">
                  New Delhi.
                </em>,
              ]}
            />

            <Reveal delay={0.15} className="mt-10 space-y-8">
              <ContactRow icon={<MapPin size={16} strokeWidth={1.25} />} label="Address">
                {BRAND.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </ContactRow>

              <ContactRow icon={<Phone size={16} strokeWidth={1.25} />} label="Telephone">
                <a href={BRAND.phoneHref} className="link-wipe inline-block hover:text-wine">
                  {BRAND.phone}
                </a>
              </ContactRow>

              <ContactRow icon={<Mail size={16} strokeWidth={1.25} />} label="Email">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="link-wipe inline-block hover:text-wine"
                >
                  {BRAND.email}
                </a>
              </ContactRow>
            </Reveal>

            <Reveal delay={0.3} className="mt-12">
              <p className="eyebrow mb-5">Opening Hours</p>
              <dl className="divide-y divide-line border-y border-line">
                {HOURS.map((row) => (
                  <div key={row.days} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="font-sans text-[0.8125rem] font-light text-muted">{row.days}</dt>
                    <dd className="font-display text-base font-light text-bone md:text-lg">
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <StylisedMap />
          </div>
        </div>
      </div>
    </Section>
  )
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-5">
      <span className="mt-1 text-wine" aria-hidden>
        {icon}
      </span>
      <div>
        <p className="eyebrow mb-2">{label}</p>
        <div className="font-sans text-[0.95rem] font-light leading-relaxed text-bone/85">
          {children}
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------- map */

/** Hand-drawn street grid: brand-consistent, weightless, and never rate-limited. */
function StylisedMap() {
  const cursor = useCursorTarget('explore', 'Directions')

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-surface lg:aspect-[4/5]"
      {...cursor}
    >
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label={`Stylised map showing NOIRÉ at ${BRAND.address[0]}, ${BRAND.city}`}
      >
        <defs>
          <radialGradient id="map-vignette" cx="50%" cy="52%" r="66%">
            <stop offset="0%" stopColor="#1b1b1b" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </radialGradient>
        </defs>

        <rect width="400" height="400" fill="url(#map-vignette)" />

        {/* Street grid */}
        <g stroke="rgba(245,241,232,0.07)" strokeWidth="1" fill="none">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="400" />
          ))}
        </g>

        {/* City blocks, so the grid reads as a place rather than graph paper */}
        <g fill="rgba(245,241,232,0.035)">
          {[
            [12, 12, 64, 44],
            [92, 20, 44, 36],
            [12, 76, 44, 68],
            [248, 232, 68, 40],
            [332, 244, 52, 56],
            [80, 320, 96, 44],
            [216, 332, 60, 36],
            [12, 220, 56, 52],
            [300, 12, 52, 32],
          ].map(([x, y, w, hh], i) => (
            <rect key={i} x={x} y={y} width={w} height={hh} />
          ))}
        </g>

        {/* Principal roads */}
        <g stroke="rgba(245,241,232,0.2)" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <motion.path
            d="M0 262 L142 262 L196 208 L400 208"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M196 0 L196 208"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M64 400 L64 300 L300 300 L300 400"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
        </g>

        {/* Green — Lodhi Gardens, roughly */}
        <motion.rect
          x="228"
          y="60"
          width="132"
          height="112"
          fill="rgba(111,122,101,0.16)"
          stroke="rgba(111,122,101,0.32)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
        />

        {/* Marker */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '196px 208px' }}
        >
          <circle cx="196" cy="208" r="30" fill="none" stroke="rgba(196,90,104,0.28)">
            <animate attributeName="r" values="18;40;18" dur="4.5s" repeatCount="indefinite" />
            <animate
              attributeName="opacity"
              values="0.5;0;0.5"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="196" cy="208" r="5" fill="#c45a68" />
        </motion.g>

        <text
          x="196"
          y="192"
          textAnchor="middle"
          className="fill-bone"
          fontSize="11"
          letterSpacing="4"
        >
          NOIRÉ
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
        <span className="eyebrow">28.5896° N · 77.2295° E</span>
        <span className="eyebrow text-wine">Valet parking</span>
      </div>
    </div>
  )
}
