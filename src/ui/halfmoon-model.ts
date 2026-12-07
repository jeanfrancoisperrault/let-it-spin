// Frames and drag rule of the half-moon switch. Position t runs from -1
// (slow) through 0 (brake) to 1 (fast).

import type { SpeedCommand } from '../midi/speed';

const POSITION: Record<SpeedCommand, number> = { slow: -1, brake: 0, fast: 1 };

/**
 * The switch is a rendered image sequence (Blender, 12 fps, 0.5 s per step):
 * frame 0 is slow, the middle one brake, the last one fast.
 */
export const FRAME_COUNT = 13;
/** Rendered at 12 frames per second. */
export const FRAME_MS = 1000 / 12;
/** Travel of the cap on each side of the center, as a fraction of the image width. */
export const TRAVEL = 0.1224;

const clamp = (t: number): number => Math.min(1, Math.max(-1, t));

export function positionOf(cmd: SpeedCommand): number {
  return POSITION[cmd];
}

export function nearestMode(t: number): SpeedCommand {
  return t < -0.5 ? 'slow' : t > 0.5 ? 'fast' : 'brake';
}

/** Frame index (0-based) showing the lever at position t. */
export function frameAt(t: number): number {
  const half = (FRAME_COUNT - 1) / 2;
  return Math.round((clamp(t) + 1) * half);
}

/**
 * One press-drag-release on the lever. Only release() yields a command: going
 * from slow to fast crosses brake, which must never reach the Leslie.
 */
export class LeverDrag {
  position: number;
  readonly #from: SpeedCommand | null;

  constructor(from: SpeedCommand | null, t: number) {
    this.#from = from;
    this.position = clamp(t);
  }

  move(t: number): void {
    this.position = clamp(t);
  }

  /** Command to send, or null when the lever is back where it was. */
  release(): SpeedCommand | null {
    const cmd = nearestMode(this.position);
    // Unknown mode: the ghosted lever rests at center, so center is no choice.
    // Brake stays available on its own key.
    return cmd === (this.#from ?? 'brake') ? null : cmd;
  }
}

/**
 * The hint over the blank switch: the Leslie's settings are read but its rotor
 * mode is not known (a dump does not hold it, docs/dump-map.md). It goes once
 * a mode is sent, or reported by the Leslie (footswitch).
 */
export function showsModeHint(s: { loaded: boolean; mode: SpeedCommand | null }): boolean {
  return s.loaded && s.mode === null;
}
