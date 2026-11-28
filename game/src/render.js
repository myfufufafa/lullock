// Lullock's renderer: one canvas, painted fresh every frame from the world state.
// A dusk sky, a crescent moon, three concentric rings of small stars with one gold
// key star each, a top marker to turn the key star toward, and — when the sky is dark
// enough — a single breathing circle. The whole picture dims with the world: the light
// only ever falls, and the breathing cue is drawn last so it stays readable in the dark.
import { BREATH_IN_SECONDS, BREATH_OUT_SECONDS, BREATHS, CENTRE, RINGS, SLOTS_PER_RING, VIEW } from './config.js';
import { PHASE_BREATHE, PHASE_DONE, PHASE_PLAY, PHASE_TITLE } from './world.js';

const SKY_TOP = [27, 35, 64];
const SKY_BOTTOM = [10, 14, 30];
const INK = '#dfe6f2';
const GOLD = '#e8c87a';

function mix(color, factor) {
  return `rgb(${Math.round(color[0] * factor)}, ${Math.round(color[1] * factor)}, ${Math.round(color[2] * factor)})`;
}

/** A four-point sparkle: two crossed diamonds, drawn around (x, y) at size r. */
function sparkle(context, x, y, r) {
  context.beginPath();
  context.moveTo(x, y - r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.quadraticCurveTo(x, y, x, y + r);
  context.quadraticCurveTo(x, y, x - r, y);
  context.quadraticCurveTo(x, y, x, y - r);
  context.fill();
}

/** A five-point star, for a ring's key star. */
function fiveStar(context, x, y, r) {
  context.beginPath();
  for (let index = 0; index < 10; index += 1) {
    const radius = index % 2 === 0 ? r : r * 0.45;
    const angle = (index / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (index === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  context.fill();
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');

  function drawSky(brightness) {
    const gradient = context.createLinearGradient(0, 0, 0, VIEW.height);
    gradient.addColorStop(0, mix(SKY_TOP, brightness));
    gradient.addColorStop(1, mix(SKY_BOTTOM, brightness));
    context.fillStyle = gradient;
    context.fillRect(0, 0, VIEW.width, VIEW.height);
  }

  function drawStars(state, brightness, now) {
    for (const star of state.stars) {
      const twinkle = 0.55 + 0.45 * Math.sin(now * star.twinkleSpeed + star.twinklePhase);
      context.globalAlpha = 0.85 * twinkle * brightness;
      context.fillStyle = '#ffffff';
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function drawMoon(brightness) {
    const x = 1085;
    const y = 108;
    const r = 46;
    context.save();
    context.globalAlpha = 0.9 * brightness;
    context.fillStyle = '#f2e9c9';
    context.beginPath();
    context.arc(x, y, r, 0, Math.PI * 2);
    context.arc(x + 20, y - 8, r * 0.92, 0, Math.PI * 2, true);
    context.fill();
    context.restore();
  }

  function drawRings(state, brightness, now) {
    // A faint vertical guide from the top marker down through the rings.
    context.save();
    context.globalAlpha = 0.14 * brightness;
    context.strokeStyle = INK;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(CENTRE.x, CENTRE.y - RINGS[2].radius - 34);
    context.lineTo(CENTRE.x, CENTRE.y - RINGS[0].radius + 34);
    context.stroke();
    context.restore();

    state.rings.forEach((ring, ringIndex) => {
      const selected = state.phase === PHASE_PLAY && state.selected === ringIndex && !ring.settled;
      context.save();
      // The ring itself.
      context.globalAlpha = (ring.settled ? 0.95 : 0.5) * brightness;
      context.strokeStyle = ring.settled ? GOLD : '#8fa3c7';
      context.lineWidth = ring.settled ? 2.5 : 1.5;
      context.beginPath();
      context.arc(CENTRE.x, CENTRE.y, ring.radius, 0, Math.PI * 2);
      context.stroke();
      if (selected) {
        context.globalAlpha = 0.3 * brightness;
        context.setLineDash([4, 10]);
        context.lineWidth = 1;
        context.strokeStyle = INK;
        context.beginPath();
        context.arc(CENTRE.x, CENTRE.y, ring.radius + 12, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
      }
      // Its twelve slots: small sparkles, and the gold key star among them.
      for (let slot = 0; slot < SLOTS_PER_RING; slot += 1) {
        const angle = ((slot / SLOTS_PER_RING) * 360 - 90 + ring.angle) * (Math.PI / 180);
        const x = CENTRE.x + Math.cos(angle) * ring.radius;
        const y = CENTRE.y + Math.sin(angle) * ring.radius;
        if (slot === ring.keySlot) {
          context.globalAlpha = (0.95 + 0.05 * Math.sin(now * 0.8)) * brightness;
          context.fillStyle = GOLD;
          if (ring.settleGlow > 0) {
            context.shadowColor = GOLD;
            context.shadowBlur = 26 * ring.settleGlow;
          }
          fiveStar(context, x, y, 15);
          context.shadowBlur = 0;
        } else {
          context.globalAlpha = 0.55 * brightness;
          context.fillStyle = '#cdd8ee';
          sparkle(context, x, y, 4.5);
        }
      }
      // The top marker this ring turns its key star toward.
      const markerY = CENTRE.y - ring.radius;
      context.globalAlpha = (ring.settled ? 1 : 0.75) * brightness;
      context.fillStyle = ring.settled ? GOLD : INK;
      context.beginPath();
      context.moveTo(CENTRE.x, markerY - 14);
      context.lineTo(CENTRE.x + 7, markerY - 26);
      context.lineTo(CENTRE.x - 7, markerY - 26);
      context.closePath();
      context.fill();
      context.restore();
    });
  }

  function drawText(text, x, y, font, alpha, color) {
    context.save();
    context.globalAlpha = alpha;
    context.fillStyle = color ?? INK;
    context.font = font;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, x, y);
    context.restore();
  }

  function drawTitle(state, brightness) {
    drawText('Lullock', 640, 116, '600 64px Georgia, "Times New Roman", serif', 0.95 * brightness);
    drawText('a bedtime puzzle — turn the rings, settle the stars', 640, 158, 'italic 20px Georgia, serif', 0.75 * brightness);
    drawText('drag a ring · or pick one with 1 2 3 and turn it with ← →', 640, 664, '15px system-ui, sans-serif', 0.6 * brightness);
    drawText('press space to begin', 640, 690, '15px system-ui, sans-serif', 0.6 * brightness);
  }

  function drawPlayHint(state, brightness) {
    const settled = state.rings.filter((ring) => ring.settled).length;
    const words = ['turn a ring until its gold star meets the marker above',
      'one ring settled — the sky grows darker, the sound grows softer',
      'two rings settled — one more, and the night is ready',
      'all three rings settled'][settled];
    drawText(words, 640, 664, '15px system-ui, sans-serif', 0.62 * brightness);
    drawText('space pauses the turning · R begins again', 640, 690, '13px system-ui, sans-serif', 0.4 * brightness);
  }

  function drawBreathing(state, brightness) {
    const breath = state.breath;
    const partLength = breath.part === 'in' ? BREATH_IN_SECONDS : BREATH_OUT_SECONDS;
    const progress = Math.min(1, breath.time / partLength);
    // Ease in-out so the circle never jumps: it swells, then lets go.
    const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    const radius = breath.part === 'in' ? 70 + 100 * eased : 170 - 100 * eased;
    context.save();
    context.globalAlpha = 0.9;
    context.strokeStyle = GOLD;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(CENTRE.x, CENTRE.y, radius, 0, Math.PI * 2);
    context.stroke();
    context.globalAlpha = 0.25;
    context.fillStyle = GOLD;
    context.beginPath();
    context.arc(CENTRE.x, CENTRE.y, radius, 0, Math.PI * 2);
    context.fill();
    context.restore();
    drawText(breath.part === 'in' ? 'breathe in' : 'breathe out', 640, CENTRE.y, '300 30px Georgia, serif', 0.95);
    // Four small dots: one fills per breath, so the cue's length is visible, not counted.
    for (let index = 0; index < BREATHS; index += 1) {
      context.save();
      context.globalAlpha = index < breath.index ? 0.9 : 0.35;
      context.fillStyle = GOLD;
      context.beginPath();
      context.arc(592 + index * 32, CENTRE.y + 118, 5, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
    drawText('four slow breaths, then goodnight', 640, 664, '15px system-ui, sans-serif', 0.55);
  }

  function drawDone(brightness) {
    drawText('goodnight.', 640, 330, '300 54px Georgia, serif', 0.95 * brightness);
    drawText('the stars are settled', 640, 392, 'italic 20px Georgia, serif', 0.7 * brightness);
    drawText('press R to begin again', 640, 664, '15px system-ui, sans-serif', 0.55 * brightness);
  }

  /** Paint one frame. `now` is seconds; in screenshot mode it is a fixed number. */
  function draw(state, screen, now) {
    const brightness = 1 - 0.72 * state.dim;
    context.clearRect(0, 0, VIEW.width, VIEW.height);
    drawSky(brightness);
    drawStars(state, brightness, now);
    drawMoon(brightness);
    drawRings(state, brightness, now);
    if (screen === PHASE_TITLE) drawTitle(state, brightness);
    else if (screen === PHASE_PLAY) drawPlayHint(state, brightness);
    // The dark itself: a black veil that deepens with the dim level.
    if (state.dim > 0.001) {
      context.save();
      context.globalAlpha = 0.72 * state.dim;
      context.fillStyle = '#000000';
      context.fillRect(0, 0, VIEW.width, VIEW.height);
      context.restore();
    }
    // The breathing cue is drawn after the veil, so it stays readable in the dark.
    if (screen === PHASE_BREATHE) drawBreathing(state, brightness);
    else if (screen === PHASE_DONE) drawDone(brightness);
    // A soft vignette, so the eye rests in the middle of the frame.
    const vignette = context.createRadialGradient(640, 360, 260, 640, 360, 720);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, `rgba(0,0,0,${0.35 * (0.4 + state.dim)})`);
    context.fillStyle = vignette;
    context.fillRect(0, 0, VIEW.width, VIEW.height);
  }

  return { draw };
}
