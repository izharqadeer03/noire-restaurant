'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { BRAND } from '@/lib/content'
import { useExperience } from '@/components/providers/ExperienceProvider'
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider'
import { cn } from '@/lib/utils'

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8+']
const TIME_OPTIONS = ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']

type Status = 'idle' | 'sending' | 'done'

/**
 * Demo-only reservation flow: no network, no persistence. The value here is the
 * choreography — a field-by-field entrance, then a slow confirmation beat.
 */
export function ReservationModal() {
  const { reservationOpen, closeReservation } = useExperience()
  const { lock } = useSmoothScroll()
  const [status, setStatus] = useState<Status>('idle')
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const titleId = useId()

  useEffect(() => {
    lock(reservationOpen)
    if (reservationOpen) {
      setStatus('idle')
      window.setTimeout(() => firstFieldRef.current?.focus(), 620)
    }
  }, [reservationOpen, lock])

  // Escape to dismiss, and a focus trap so tabbing can't escape the dialog.
  useEffect(() => {
    if (!reservationOpen) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeReservation()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [reservationOpen, closeReservation])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <AnimatePresence>
      {reservationOpen && (
        <div className="fixed inset-0 z-[95]" role="presentation">
          <motion.div
            className="absolute inset-0 bg-void/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={closeReservation}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 bottom-0 max-h-[94svh] overflow-y-auto border-t border-line bg-surface md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(46rem,100%)] md:border-l md:border-t-0"
          >
            <div className="relative px-6 py-10 md:px-14 md:py-16">
              <button
                type="button"
                onClick={closeReservation}
                aria-label="Close reservation form"
                className="absolute right-5 top-6 p-2 text-muted transition-colors hover:text-bone md:right-10 md:top-10"
              >
                <X size={20} strokeWidth={1.25} />
              </button>

              <AnimatePresence mode="wait">
                {status === 'done' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="flex min-h-[60svh] flex-col items-start justify-center"
                  >
                    <motion.span
                      className="mb-8 block h-px bg-wine"
                      initial={{ width: 0 }}
                      animate={{ width: '5rem' }}
                      transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <h2 className="display-md font-display font-light text-bone">
                      Your evening
                      <br />
                      <em className="italic text-wine">begins here.</em>
                    </h2>
                    <p className="body-lg mt-7 max-w-[38ch]">
                      We have received your request. Our maître d’ will confirm your table by
                      telephone within two hours.
                    </p>
                    <p className="eyebrow mt-10">
                      {BRAND.name} · {BRAND.city}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="eyebrow eyebrow-wine mb-5">Reservations</p>
                    <h2 id={titleId} className="display-sm font-display font-light text-bone">
                      Request a table
                    </h2>
                    <p className="body-lg mt-4 max-w-[42ch]">
                      Tables are held for fifteen minutes. For parties above eight, please call us
                      directly.
                    </p>

                    <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-7">
                      <div className="grid gap-7 sm:grid-cols-2">
                        <Field
                          label="Name"
                          name="name"
                          required
                          inputRef={firstFieldRef}
                          autoComplete="name"
                        />
                        <Field
                          label="Email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                        />
                        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
                        <Field label="Date" name="date" type="date" required />
                        <SelectField label="Time" name="time" options={TIME_OPTIONS} />
                        <SelectField
                          label="Guests"
                          name="guests"
                          options={GUEST_OPTIONS}
                          defaultValue="2"
                        />
                      </div>

                      <label className="flex flex-col gap-3">
                        <span className="eyebrow">Special request</span>
                        <textarea
                          name="request"
                          rows={3}
                          placeholder="Allergies, occasion, seating preference"
                          className="resize-none border-b border-line bg-transparent pb-3 font-sans text-[0.95rem] font-light text-bone outline-none transition-colors placeholder:text-muted/45 focus:border-wine"
                        />
                      </label>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="group relative mt-2 overflow-hidden bg-bone px-10 py-5 disabled:opacity-60"
                      >
                        <span className="relative z-10 eyebrow !text-void">
                          {status === 'sending' ? 'Sending…' : 'Request Reservation'}
                        </span>
                      </button>

                      <p className="text-[0.6875rem] leading-relaxed text-muted/70">
                        This is a demonstration. No data is transmitted or stored.
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------------------------------------------- fields */

interface FieldProps {
  label: string
  name: string
  type?: string
  required?: boolean
  autoComplete?: string
  inputRef?: React.Ref<HTMLInputElement>
}

const FIELD_CLASS =
  'border-b border-line bg-transparent pb-3 font-sans text-[0.95rem] font-light text-bone outline-none transition-colors placeholder:text-muted/45 focus:border-wine'

function Field({ label, name, type = 'text', required, autoComplete, inputRef }: FieldProps) {
  return (
    <label className="flex flex-col gap-3">
      <span className="eyebrow">
        {label}
        {required && <span className="text-wine"> *</span>}
      </span>
      <input
        ref={inputRef}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={cn(FIELD_CLASS, '[color-scheme:dark]')}
      />
    </label>
  )
}

function SelectField({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string
  name: string
  options: string[]
  defaultValue?: string
}) {
  return (
    <label className="flex flex-col gap-3">
      <span className="eyebrow">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className={cn(FIELD_CLASS, 'appearance-none')}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-surface text-bone">
            {o}
          </option>
        ))}
      </select>
    </label>
  )
}
