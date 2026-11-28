// Lullock's fixed numbers: the room the puzzle lives in, its three rings, how gently
// everything turns, and how the light and the sound fade as the rings settle.
// Nothing here is a score, a timer or a fail state: there is nothing to lose.
export const VIEW = { width: 1280, height: 720 };
export const CENTRE = { x: 640, y: 408 };

/** One ring: how far from the centre it sits, and which of its twelve slots holds its key star. */
export const RINGS = [
  { radius: 106, keySlot: 3, chime: 523.25 },
  { radius: 170, keySlot: 7, chime: 587.33 },
  { radius: 234, keySlot: 10, chime: 659.25 },
];
export const SLOTS_PER_RING = 12;

/** How far a key star may sit from the top marker and still ease itself home. */
export const SNAP_DEGREES = 5;
/** Keyboard turning: degrees per second, slow on purpose. */
export const KEY_TURN_DEGREES_PER_SECOND = 20;
/** Dragged rings never spin faster than this, however fast the pointer moves. */
export const MAX_DRAG_DEGREES_PER_SECOND = 90;

/** Light and sound lost with each settled ring, and the slow ambient fade underneath. */
export const DIM_PER_SETTLED_RING = 0.25;
export const DIM_AMBIENT_MAX = 0.1;
export const DIM_AMBIENT_PER_SECOND = 0.001;

/** The closing breathing cue: four slow breaths, in for four seconds, out for six. */
export const BREATHS = 4;
export const BREATH_IN_SECONDS = 4;
export const BREATH_OUT_SECONDS = 6;

/** Seconds of stillness between the last ring settling and the breathing cue. */
export const SETTLE_PAUSE_SECONDS = 1.4;

export const STEP = 1 / 60;
