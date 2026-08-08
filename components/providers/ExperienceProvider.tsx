'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface ExperienceApi {
  /** True once the preloader curtain has lifted — gates the hero timeline. */
  ready: boolean
  markReady: () => void
  reservationOpen: boolean
  openReservation: () => void
  closeReservation: () => void
}

const ExperienceContext = createContext<ExperienceApi | null>(null)

export function useExperience(): ExperienceApi {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience must be used inside <ExperienceProvider>')
  return ctx
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [reservationOpen, setReservationOpen] = useState(false)

  const markReady = useCallback(() => setReady(true), [])
  const openReservation = useCallback(() => setReservationOpen(true), [])
  const closeReservation = useCallback(() => setReservationOpen(false), [])

  const value = useMemo<ExperienceApi>(
    () => ({ ready, markReady, reservationOpen, openReservation, closeReservation }),
    [ready, markReady, reservationOpen, openReservation, closeReservation],
  )

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
}
