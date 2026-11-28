// The screenshot scenes behind ?shot=start|play|dim|breathe. Each one plays the real
// rules forward from a fresh world, so the frame is what a real session looks like at
// that moment — never a mock-up, never borrowed. The same seed always gives the same frame.
import { BREATH_IN_SECONDS, SLOTS_PER_RING } from './config.js';
import { PHASE_BREATHE, PHASE_DONE, PHASE_PLAY, PHASE_TITLE, angleDifference } from './world.js';

/** Turn a ring's key star exactly to the top marker and lock it, the way play does. */
function settleRing(world, index) {
  const ring = world.state.rings[index];
  const slotAngle = (ring.keySlot / SLOTS_PER_RING) * 360 - 90;
  ring.angle += angleDifference(slotAngle + ring.angle, -90);
  ring.settled = true;
  ring.settleGlow = 0.6;
}

/**
 * Set `world` to the named scene and return the screen to draw over it.
 * start: the title, rings unturned, sky at its brightest.
 * play: one ring settled, the sky one step darker.
 * dim: all three rings settled, the sky at its darkest before the breathing cue.
 * breathe: mid-way through the second slow breath.
 */
export function stageShot(name, world) {
  world.reset();
  if (name === 'play') {
    world.startPlay();
    settleRing(world, 0);
    world.state.dim = 0.25;
    return { screen: PHASE_PLAY };
  }
  if (name === 'dim') {
    world.startPlay();
    settleRing(world, 0);
    settleRing(world, 1);
    settleRing(world, 2);
    world.state.dim = 0.78;
    world.state.settlePause = 0;
    return { screen: PHASE_PLAY };
  }
  if (name === 'breathe') {
    world.startPlay();
    settleRing(world, 0);
    settleRing(world, 1);
    settleRing(world, 2);
    world.state.dim = 0.85;
    world.state.phase = PHASE_BREATHE;
    world.state.breath = { index: 1, part: 'in', time: BREATH_IN_SECONDS * 0.55 };
    return { screen: PHASE_BREATHE };
  }
  if (name === 'done') {
    world.state.phase = PHASE_DONE;
    world.state.dim = 0.9;
    return { screen: PHASE_DONE };
  }
  return { screen: PHASE_TITLE };
}
