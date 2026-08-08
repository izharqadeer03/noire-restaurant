'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BRAND, NAV_LINKS } from '@/lib/content'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider'
import { useCursorTarget } from '@/components/cursor/CursorProvider'
import { Magnetic } from '@/components/animations/Magnetic'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { scrollY } = useScroll()
  const { ready, openReservation } = useExperience()
  const { scrollTo } = useSmoothScroll()
  const [condensed, setCondensed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const logoCursor = useCursorTarget('link')

  useMotionValueEvent(scrollY, 'change', (v) => setCondensed(v > 80))

  // Close the drawer on resize to desktop so state can't get stranded.
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMobileOpen(false)
    // Defer so the drawer's exit doesn't fight the scroll tween.
    window.setTimeout(() => scrollTo(href), mobileOpen ? 320 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: ready ? 0 : -80, opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div
          className={cn(
            'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
            condensed
              ? 'bg-void/72 backdrop-blur-xl border-b border-line'
              : 'bg-transparent border-b border-transparent',
          )}
        >
          <nav
            aria-label="Primary"
            className={cn(
              'shell flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
              condensed ? 'h-[4.25rem]' : 'h-[5.25rem] md:h-[6.5rem]',
            )}
          >
            <a
              href="#top"
              onClick={go('#top')}
              {...logoCursor}
              className="font-display text-2xl md:text-[1.75rem] font-light tracking-[0.22em] text-bone leading-none"
            >
              {BRAND.name}
            </a>

            <ul className="hidden lg:flex items-center gap-9">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={go(link.href)}
                    className="eyebrow link-wipe text-muted hover:text-bone transition-colors duration-500"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {/* Visibility lives on this wrapper: Magnetic sets `inline-block`
                  itself, which would beat a `hidden` passed down to it. */}
              <div className="hidden md:block">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={openReservation}
                    className="group relative overflow-hidden border border-line-strong px-6 py-3 hover:border-wine transition-colors duration-500"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-wine origin-bottom scale-y-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                    />
                    <span className="relative z-10 eyebrow text-bone transition-colors duration-300 group-hover:!text-void">
                      Reserve a Table
                    </span>
                  </button>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden -mr-2 p-2 text-bone"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu size={22} strokeWidth={1.25} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[90] bg-void lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="shell flex h-[5.25rem] items-center justify-between">
              <span className="font-display text-2xl font-light tracking-[0.22em]">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="-mr-2 p-2 text-bone"
                aria-label="Close menu"
                autoFocus
              >
                <X size={22} strokeWidth={1.25} />
              </button>
            </div>

            <nav aria-label="Mobile" className="shell mt-8">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <li key={link.href} className="overflow-hidden border-b border-line">
                    <motion.a
                      href={link.href}
                      onClick={go(link.href)}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      transition={{
                        duration: 0.8,
                        delay: 0.18 + i * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-baseline gap-5 py-5 font-display text-[2.5rem] font-light leading-none text-bone"
                    >
                      <span className="eyebrow text-wine">{String(i + 1).padStart(2, '0')}</span>
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  window.setTimeout(openReservation, 320)
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 w-full bg-bone px-8 py-5 eyebrow !text-void"
              >
                Reserve a Table
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
