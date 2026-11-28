// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s
// steps, and the renderer paints what is there. The session moves between four screens:
// title, play, breathing cue and goodnight.
//
// ?seed=N fixes the sky and the rings' starting offsets. ?shot=start|play|dim|breathe
// (with &seed=N) stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { KEY_TURN_DEGREES_PER_SECOND, STEP } from './config.js';
import { createRandom } from './random.js';
import { createAudio } from './audio.js';
import { createWorld, EVENT_BREATHE, EVENT_DONE, EVENT_SETTLE, PHASE_BREATHE, PHASE_DONE, PHASE_PLAY, PHASE_TITLE } from './world.js';
import { ACTION_CONFIRM, ACTION_RESTART, createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);
const audio = createAudio();

function runShot(name) {
  const scene = stageShot(name, world);
  // A fixed clock, so the same seed always paints the same frame.
  const now = 37.5;
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, now);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, () => audio.begin(world.state.dim));
  let screen = PHASE_TITLE;
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startSession() {
    world.reset();
    world.startPlay();
    screen = PHASE_PLAY;
    audio.begin(world.state.dim);
    announce('Playing. Turn a ring until its gold star meets the marker above.');
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_RESTART && screen === PHASE_DONE) {
      startSession();
      return;
    }
    if (actions & ACTION_CONFIRM) {
      if (screen === PHASE_TITLE) startSession();
      else if (screen === PHASE_DONE) startSession();
    }
  }

  function step() {
    if (screen !== PHASE_PLAY && screen !== PHASE_BREATHE) return;
    // Keyboard turning, paced to a gentle speed; pointer drags are paced by the world.
    // The keyboard turn is applied per fixed step, so it needs the step length in seconds.
    const key = input.keyTurn();
    const drag = input.takeDrag();
    const turn = drag ?? (key ? { ring: key.ring, degrees: key.degreesPerSecond * KEY_TURN_DEGREES_PER_SECOND * STEP } : null);
    const events = world.step(STEP, turn);
    if (events & EVENT_SETTLE) {
      const ring = world.state.rings[world.state.settledRing];
      audio.chime(ring ? ring.chime : 523.25);
      audio.setDim(world.state.dim);
      announce('A ring settled. The sky grows darker.');
    }
    if (events & EVENT_BREATHE) {
      screen = PHASE_BREATHE;
      audio.breathSwell(4, 0.05);
      announce('All three rings settled. Breathe in… breathe out…');
    }
    if (events & EVENT_DONE) {
      screen = PHASE_DONE;
      announce('Goodnight. The stars are settled.');
    }
    if (screen === PHASE_BREATHE && world.state.breath.part === 'in' && world.state.breath.time < STEP * 1.5) {
      audio.breathSwell(4, 0.04);
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    world.state.selected = input.takeSelected();
    if (screen === PHASE_PLAY || screen === PHASE_BREATHE) {
      while (accumulator >= STEP && (screen === PHASE_PLAY || screen === PHASE_BREATHE)) {
        step();
        accumulator -= STEP;
      }
    } else {
      // The title and goodnight screens still dim, slowly, as the sky breathes.
      world.step(STEP, null);
      accumulator = 0;
    }
    renderer.draw(world.state, screen, now / 1000);
  }

  // Leaving the tab rests the session rather than letting it run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === PHASE_PLAY) {
      announce('Paused. Come back when you are ready.');
    }
  });

  announce('Lullock. Press Space or tap to begin.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
