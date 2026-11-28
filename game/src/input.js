// Lullock's input: drag a ring with the pointer, or pick a ring with keys 1–3 (or Tab)
// and turn it with the arrow keys. Space begins the session (and begins again after
// goodnight); R restarts from the goodnight screen. Nothing here is fast: the caller
// paces every turn, and a settled ring no longer moves.
import { CENTRE, RINGS } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_RESTART = 2;

export function createInput(canvas, onFirstGesture) {
  const keys = new Set();
  let actions = 0;
  let selected = 0;
  let drag = null; // { ring, lastAngle } while a pointer drags a ring
  let announced = false;

  function announceGesture() {
    if (announced) return;
    announced = true;
    if (onFirstGesture) onFirstGesture();
  }

  function angleOf(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width - CENTRE.x;
    const y = ((clientY - rect.top) / rect.height) * canvas.height - CENTRE.y;
    return (Math.atan2(y, x) * 180) / Math.PI;
  }

  function ringAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width - CENTRE.x;
    const y = ((clientY - rect.top) / rect.height) * canvas.height - CENTRE.y;
    const distance = Math.hypot(x, y);
    for (let index = 0; index < RINGS.length; index += 1) {
      if (Math.abs(distance - RINGS[index].radius) <= 26) return index;
    }
    return -1;
  }

  canvas.addEventListener('pointerdown', (event) => {
    announceGesture();
    const ring = ringAt(event.clientX, event.clientY);
    if (ring >= 0) {
      selected = ring;
      drag = { ring, lastAngle: angleOf(event.clientX, event.clientY) };
      canvas.setPointerCapture(event.pointerId);
    } else {
      // A tap anywhere else is a gentle confirm, like pressing Space.
      actions |= ACTION_CONFIRM;
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const angle = angleOf(event.clientX, event.clientY);
    let delta = angle - drag.lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    drag.lastAngle = angle;
    drag.delta = (drag.delta ?? 0) + delta;
  });

  function endDrag() {
    drag = null;
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.addEventListener('keydown', (event) => {
    announceGesture();
    if (event.repeat) return;
    keys.add(event.code);
    if (event.code === 'Space' || event.code === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (event.code === 'KeyR') {
      actions |= ACTION_RESTART;
    } else if (event.code === 'Tab') {
      selected = (selected + 1) % RINGS.length;
      event.preventDefault();
    } else if (event.code === 'Digit1' || event.code === 'Digit2' || event.code === 'Digit3') {
      selected = Number(event.code.slice(-1)) - 1;
    }
  });
  window.addEventListener('keyup', (event) => {
    keys.delete(event.code);
  });

  /** The held arrow-key turn for this frame: { ring, degreesPerSecond } or null. */
  function keyTurn() {
    const left = keys.has('ArrowLeft');
    const right = keys.has('ArrowRight');
    if (left === right) return null;
    return { ring: selected, degreesPerSecond: left ? -1 : 1 };
  }

  /** The pointer-drag turn accumulated since the last call, in degrees, or null. */
  function takeDrag() {
    if (!drag || !drag.delta) return null;
    const turn = { ring: drag.ring, degrees: drag.delta };
    drag.delta = 0;
    return turn;
  }

  function takeActions() {
    const taken = actions;
    actions = 0;
    return taken;
  }

  function takeSelected() {
    return selected;
  }

  return { keyTurn, takeDrag, takeActions, takeSelected };
}
