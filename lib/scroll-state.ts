/**
 * Mutable scroll snapshot written once per frame by the Lenis provider.
 *
 * Deliberately not React state: the 3D scene and the cursor read this inside
 * requestAnimationFrame loops, and routing it through React would re-render the
 * whole tree sixty times a second.
 */
export const scrollState = {
  /** Absolute scroll offset in px. */
  y: 0,
  /** 0 → 1 across the whole document. */
  progress: 0,
  /** Signed px/frame, useful for velocity-driven skew. */
  velocity: 0,
}

export const pointerState = {
  /** Normalised −1 → 1 relative to viewport centre. */
  x: 0,
  y: 0,
}
