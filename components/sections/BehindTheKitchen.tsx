'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import { KITCHEN_FRAMES } from '@/lib/content'
import { img } from '@/lib/images'
import { gsap } from '@/lib/gsap'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { SplitLines } from '@/components/typography/SplitLines'
import { cn, pad } from '@/lib/utils'

/**
 * A vertical film strip. One pinned frame holds the viewport while the images
 * cut across it and the caption changes — a sequence rather than a gallery.
 *
 * `cinematic` is owned by the GSAP matchMedia block: when the pinned timeline
 * is not running (narrow screens, reduced motion) the same frames render as a
 * plain stacked list, so there is no state in which they overlap unreadably.
 */
export function BehindTheKitchen() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [cinematic, setCinematic] = useState(false)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        setCinematic(true)

        const frames = gsap.utils.toArray<HTMLElement>('[data-frame]', stage)
        const captions = gsap.utils.toArray<HTMLElement>('[data-caption]', stage)

        gsap.set(frames.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' })
        gsap.set(captions.slice(1), { opacity: 0, y: 28 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: `+=${(KITCHEN_FRAMES.length - 1) * 85}%`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })

        frames.slice(1).forEach((frame, i) => {
          const at = `frame-${i}`
          tl.addLabel(at)
          tl.to(frame, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' }, at)
          // Slow push-in on the incoming image gives each cut a camera feel.
          tl.fromTo(
            frame.querySelector('[data-frame-inner]'),
            { scale: 1.18 },
            { scale: 1, duration: 1.35, ease: 'power2.out' },
            at,
          )
          tl.to(captions[i], { opacity: 0, y: -24, duration: 0.35, ease: 'power2.in' }, at)
          tl.to(
            captions[i + 1],
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
            `${at}+=0.3`,
          )
        })

        return () => setCinematic(false)
      })

      return () => mm.revert()
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} aria-label="Behind the kitchen" className="relative bg-void">
      <div className="shell pt-[clamp(5.5rem,13vh,10.5rem)]">
        <Eyebrow index="06">Behind the Kitchen</Eyebrow>
        <SplitLines
          as="h2"
          className="display-md mt-8 max-w-[16ch] font-display font-light text-bone"
          lines={[
            'An evening,',
            <em key="b" className="italic text-wine/90">
              in five frames.
            </em>,
          ]}
        />
      </div>

      {/* Cinematic stage */}
      <div ref={stageRef} className="relative mt-12 md:mt-16">
        <div className="relative h-[62svh] w-full overflow-hidden bg-surface md:h-[80svh]">
          {KITCHEN_FRAMES.map((frame, i) => (
            <div
              key={frame.id}
              data-frame
              style={{ zIndex: i + 1 }}
              className={cn('absolute inset-0', i > 0 && !cinematic && 'hidden')}
            >
              <div data-frame-inner className="absolute inset-0 will-change-transform">
                <Image
                  src={img(frame.image, 2000, 70)}
                  alt={frame.caption}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(8,8,8,0.94) 0%, rgba(8,8,8,0.3) 42%, rgba(8,8,8,0.55) 100%)',
                }}
              />
            </div>
          ))}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <div className="shell pb-8 md:pb-12">
              <div className="relative min-h-24 md:min-h-28">
                {KITCHEN_FRAMES.map((frame, i) => (
                  <div
                    key={frame.id}
                    data-caption
                    className={cn(
                      'bottom-0 left-0 right-0',
                      cinematic ? 'absolute' : i > 0 ? 'hidden' : 'relative',
                    )}
                  >
                    <p className="eyebrow eyebrow-wine mb-3">{frame.caption}</p>
                    <p className="max-w-[32ch] font-display text-[1.4rem] font-light leading-tight text-bone md:max-w-[42ch] md:text-[2.25rem]">
                      {frame.line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <span className="pointer-events-none absolute right-6 top-6 z-20 eyebrow md:right-10 md:top-10">
            {pad(KITCHEN_FRAMES.length)} <span className="text-muted/50">frames</span>
          </span>
        </div>
      </div>

      {/* Stacked fallback wherever the pinned sequence is not running */}
      {!cinematic && (
        <div className="shell mt-4 grid gap-4">
          {KITCHEN_FRAMES.slice(1).map((frame) => (
            <figure key={frame.id} className="relative aspect-[4/3] overflow-hidden bg-surface">
              <Image
                src={img(frame.image, 1000, 68)}
                alt={frame.caption}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(8,8,8,0.92) 0%, transparent 55%)',
                }}
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="eyebrow eyebrow-wine mb-2">{frame.caption}</p>
                <p className="font-display text-lg font-light leading-snug text-bone">
                  {frame.line}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
