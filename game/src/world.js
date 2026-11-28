// Lullock's world: three concentric rings, each with twelve slots and one key star.
// A ring settles when its key star is turned to the top marker; a settled ring locks
// and the whole scene dims and quiets one step. When all three are settled the session
// closes on a short breathing cue, then rests on a goodnight screen.
// Phases: title -> play -> breathe -> done. There is no score, no timer and no fail:
// a ring is never wrong, only not yet aligned.
import {
  BREATHS,
  BREATH_IN_SECONDS,
  BREATH_OUT_SECONDS,
  DIM_AMBIENT_MAX,
  DIM_AMBIENT_PER_SECOND,
  DIM_PER_SETTLED_RING,
  KEY_TURN_DEGREES_PER_SECOND,
  MAX_DRAG_DEGREES_PER_SECOND,
  RINGS,
  SETTLE_PAUSE_SECONDS,
  SLOTS_PER_RING,
  SNAP_DEGREES,
  STEP,
} from './config.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_BREATHE = 'breathe';
export const PHASE_DONE = 'done';

export const EVENT_SETTLE = 1;
export const EVENT_BREATHE = 2;
export const EVENT_DONE = 4;

const TOP_DEGREES = -90;
/** A ring starts at least this far from settled, so the puzzle always needs turning. */
const MIN_START_OFFSET_DEGREES = 35;

function degreesToRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

/** Shortest signed distance between two angles, in degrees. */
export function angleDifference(from, to) {
  return ((((to - from + 540) % 360) + 360) % 360) - 180;
}

export function createWorld(random) {
  const state = {
    phase: PHASE_TITLE,
    elapsed: 0,
    dim: 0,
    selected: 0,
    stars: [],
    rings: [],
    settlePause: 0,
    breath: { index: 0, part: 'in', time: 0 },
  };

  function laySky() {
    state.stars = [];
    for (let index = 0; index < 110; index += 1) {
      state.stars.push({
        x: random() * 1280,
        y: random() * 720,
        radius: 0.6 + random() * 1.5,
        twinklePhase: random() * Math.PI * 2,
        twinkleSpeed: 0.25 + random() * 0.5,
      });
    }
  }

  function layRings() {
    state.rings = RINGS.map((ring) => {
      let offset = (random() * 360 - 180);
      if (Math.abs(offset) < MIN_START_OFFSET_DEGREES) {
        offset += offset >= 0 ? MIN_START_OFFSET_DEGREES : -MIN_START_OFFSET_DEGREES;
      }
      return {
        radius: ring.radius,
        keySlot: ring.keySlot,
        chime: ring.chime,
        // The key star's resting angle: its slot angle plus the ring's rotation.
        angle: offset,
        settled: false,
        settleGlow: 0,
      };
    });
  }

  function reset() {
    state.phase = PHASE_TITLE;
    state.elapsed = 0;
    state.dim = 0;
    state.selected = 0;
    state.settlePause = 0;
    state.breath = { index: 0, part: 'in', time: 0 };
    laySky();
    layRings();
  }

  /** Angle of a ring's key star, in degrees, measured from the centre. */
  function keyAngle(ring) {
    const slotAngle = (ring.keySlot / SLOTS_PER_RING) * 360 - 90;
    return slotAngle + ring.angle;
  }

  /** Ease a nearly-aligned ring home and lock it. Returns true when it just settled. */
  function trySettle(ring) {
    if (ring.settled) return false;
    const error = angleDifference(keyAngle(ring), TOP_DEGREES);
    if (Math.abs(error) > SNAP_DEGREES) return false;
    ring.angle += error;
    ring.settled = true;
    ring.settleGlow = 1;
    return true;
  }

  function settledCount() {
    return state.rings.filter((ring) => ring.settled).length;
  }

  function refreshDim() {
    const ambient = Math.min(DIM_AMBIENT_MAX, state.elapsed * DIM_AMBIENT_PER_SECOND);
    const target = settledCount() * DIM_PER_SETTLED_RING + ambient;
    // The light only ever falls, and it falls gently: approach the target slowly.
    state.dim += (target - state.dim) * 0.02;
    if (state.dim > target) state.dim = target;
  }

  function startPlay() {
    state.phase = PHASE_PLAY;
    state.elapsed = 0;
  }

  /**
   * Advance the world one fixed step. `turn` is { ring, degrees } of player turning
   * this step (keyboard or drag, already pace-limited by the caller), or null.
   * Returns an event bitmask: EVENT_SETTLE (read state.settledRing), EVENT_BREATHE, EVENT_DONE.
   */
  function step(dt, turn) {
    let events = 0;
    state.elapsed += dt;
    for (const ring of state.rings) {
      if (ring.settleGlow > 0) ring.settleGlow = Math.max(0, ring.settleGlow - dt * 0.4);
    }

    if (state.phase === PHASE_PLAY) {
      if (turn) {
        const ring = state.rings[turn.ring];
        if (ring && !ring.settled) {
          const clamped = Math.max(
            -MAX_DRAG_DEGREES_PER_SECOND * dt,
            Math.min(MAX_DRAG_DEGREES_PER_SECOND * dt, turn.degrees),
          );
          ring.angle += clamped;
          if (trySettle(ring)) {
            events |= EVENT_SETTLE;
            state.settledRing = turn.ring;
          }
        }
      }
      refreshDim();
      if (settledCount() === state.rings.length) {
        state.settlePause += dt;
        if (state.settlePause >= SETTLE_PAUSE_SECONDS) {
          state.phase = PHASE_BREATHE;
          state.breath = { index: 0, part: 'in', time: 0 };
          events |= EVENT_BREATHE;
        }
      }
    } else if (state.phase === PHASE_BREATHE) {
      refreshDim();
      state.breath.time += dt;
      const partLength = state.breath.part === 'in' ? BREATH_IN_SECONDS : BREATH_OUT_SECONDS;
      if (state.breath.time >= partLength) {
        state.breath.time = 0;
        if (state.breath.part === 'in') {
          state.breath.part = 'out';
        } else {
          state.breath.part = 'in';
          state.breath.index += 1;
          if (state.breath.index >= BREATHS) {
            state.phase = PHASE_DONE;
            events |= EVENT_DONE;
          }
        }
      }
    } else {
      // Title and done: the sky still breathes, but nothing is asked of the player.
      refreshDim();
    }
    return events;
  }

  reset();
  return {
    state,
    reset,
    step,
    startPlay,
    settledCount,
    keyAngle,
    STEP,
    degreesToRadians,
    KEY_TURN_DEGREES_PER_SECOND,
  };
}
