'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type CursorMode = 'default' | 'explore' | 'view' | 'drag' | 'link' | 'hidden'

interface CursorApi {
  mode: CursorMode
  label: string
  set: (mode: CursorMode, label?: string) => void
  reset: () => void
}

const CursorContext = createContext<CursorApi>({
  mode: 'default',
  label: '',
  set: () => {},
  reset: () => {},
})

export function useCursor(): CursorApi {
  return useContext(CursorContext)
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ mode: CursorMode; label: string }>({
    mode: 'default',
    label: '',
  })

  const api = useMemo<CursorApi>(
    () => ({
      mode: state.mode,
      label: state.label,
      set: (mode, label = '') => setState({ mode, label }),
      reset: () => setState({ mode: 'default', label: '' }),
    }),
    [state],
  )

  return <CursorContext.Provider value={api}>{children}</CursorContext.Provider>
}

interface CursorTargetOptions {
  /** Extra work to run alongside the cursor change — composed, not overwritten. */
  onEnter?: () => void
  onLeave?: () => void
}

/**
 * Spreadable props that switch the cursor while an element is hovered or
 * focused, and always restore it on the way out.
 *
 * Callers that also need their own enter/leave behaviour must pass it here
 * rather than declaring the same handler beside the spread, where one would
 * silently clobber the other.
 */
export function useCursorTarget(mode: CursorMode, label?: string, options?: CursorTargetOptions) {
  const { set, reset } = useCursor()

  const enter = () => {
    set(mode, label)
    options?.onEnter?.()
  }
  const leave = () => {
    reset()
    options?.onLeave?.()
  }

  return {
    onMouseEnter: enter,
    onMouseLeave: leave,
    onFocus: enter,
    onBlur: leave,
  }
}
