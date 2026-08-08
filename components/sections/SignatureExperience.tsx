'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef } from 'react'
import { CHAPTERS } from '@/lib/content'
import { img } from '@/lib/images'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { useCursorTarget } from '@/components/cursor/CursorProvider'

/**
 * Five chapters told as one continuous horizontal take, pinned to the viewport.
 *
 * Desktop pins and scrubs; narrow screens get an honest vertical stack instead
 * of a cramped sideways scroll. Both paths render the same markup, so there is
 * only ever one copy of the content.
 */
export function SignatureExperience() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const ctx = gsap.context(() => {
      // Pin + scrub only where there is room for it, and never under reduced motion.
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.scrollWidth - window.innerWidth

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`
              }
            },
          },
        })

        // Inner parallax, driven by the horizontal tween rather than page scroll.
        const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', track)
        panels.forEach((panel) => {
          const image = panel.querySelector<HTMLElement>('[data-panel-image]')
          const copy = panel.querySelector<HTMLElement>('[data-panel-copy]')

          if (image) {
            gsap.fromTo(
              image,
              { xPercent: -8, scale: 1.16 },
              {
                xPercent: 8,
                scale: 1.02,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            )
          }

          if (copy) {
            gsap.fromTo(
              copy,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: 'left 78%',
                  end: 'left 40%',
                  scrub: true,
                },
              },
            )
          }
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
        }
      })

      return () => mm.revert()
    }, section)

    // Fonts and images settling can change the track width after first paint.
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', onLoad)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="The signature experience"
      className="relative bg-void lg:h-[100svh] lg:overflow-hidden"
    >
      {/* Section masthead — pinned along with the track on desktop */}
      <div className="shell relative z-20 pt-[clamp(4.5rem,10vh,8rem)] lg:absolute lg:inset-x-0 lg:top-0 lg:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Eyebrow index="02">The Signature Experience</Eyebrow>
          <p className="eyebrow hidden lg:block">Scroll to advance · 05 chapters</p>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-12 flex flex-col gap-16 lg:mt-0 lg:h-[100svh] lg:w-max lg:flex-row lg:gap-0"
      >
        {CHAPTERS.map((chapter) => (
          <ChapterPanel key={chapter.id} chapter={chapter} />
        ))}
      </div>

      {/* Horizontal progress hairline */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 hidden h-px bg-line lg:block">
        <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-wine" />
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- panel */

function ChapterPanel({ chapter }: { chapter: (typeof CHAPTERS)[number] }) {
  const cursor = useCursorTarget('explore', chapter.title)

  return (
    <article
      data-panel
      {...cursor}
      className="relative shrink-0 lg:flex lg:h-[100svh] lg:w-[86vw] lg:items-center lg:px-[3vw] xl:w-[78vw]"
    >
      <div className="shell lg:contents">
        <div className="relative lg:grid lg:w-full lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Image — GSAP drives the inner parallax on desktop */}
          <div className="relative lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface sm:aspect-[3/2] lg:aspect-auto lg:h-[64svh]">
              <div data-panel-image className="absolute inset-0 will-change-transform">
                <Image
                  src={img(chapter.image, 1600, 70)}
                  alt={`${chapter.title} — ${chapter.subtitle}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to right, rgba(8,8,8,0.72) 0%, rgba(8,8,8,0.18) 55%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Copy — overlaps the image on desktop, sits beneath it on mobile */}
          <div
            data-panel-copy
            className="relative z-10 mt-8 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-0"
          >
            <span className="font-display text-[clamp(4rem,9vw,9rem)] font-light leading-none text-wine/25">
              {chapter.index}
            </span>

            <h3 className="display-md -mt-[0.28em] font-display font-light uppercase tracking-[0.02em] text-bone">
              {chapter.title}
            </h3>

            <p className="eyebrow mt-5">{chapter.subtitle}</p>

            <p className="body-lg mt-6 max-w-[38ch]">{chapter.body}</p>

            <span aria-hidden className="mt-9 hidden h-px w-16 bg-wine/50 lg:block" />
          </div>
        </div>
      </div>
    </article>
  )
}
