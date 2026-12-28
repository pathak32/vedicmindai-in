// A short, cheerful "well done" jingle for game results, made in the browser
// with the Web Audio API. There is no audio file to download and no song to
// license: the notes are generated on the spot (about 1.6 seconds).
//
// Phones only allow sound after the visitor has tapped something, so call
// unlockResultSound() from a tap (for example the Start button). After that,
// playResultJingle() can play even if the last question ran out of time.

import { getSoundMuted } from './gameStorage';

let ctx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    try { ctx = new AC(); } catch { ctx = null; }
  }
  return ctx;
}

export function unlockResultSound() {
  const c = getContext();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

// One bell-like note: a sine with a soft triangle overtone and a quick fade.
function bell(c, out, freq, start, length, volume) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, start + length);
  g.connect(out);

  const main = c.createOscillator();
  main.type = 'sine';
  main.frequency.setValueAtTime(freq, start);
  main.connect(g);

  const shine = c.createOscillator();
  const sg = c.createGain();
  shine.type = 'triangle';
  shine.frequency.setValueAtTime(freq * 2, start);
  sg.gain.value = 0.25;
  shine.connect(sg).connect(g);

  main.start(start); shine.start(start);
  main.stop(start + length + 0.05); shine.stop(start + length + 0.05);
}

// C major: a quick rising run, then a ringing chord with a little sparkle on top.
const RUN = [523.25, 659.25, 783.99, 1046.5];      // C5 E5 G5 C6
const CHORD = [523.25, 659.25, 783.99, 1046.5];
const SPARKLE = [1567.98, 2093.0];                   // G6 C7

export function playResultJingle({ force = false } = {}) {
  if (!force && getSoundMuted()) return false;
  const c = getContext();
  if (!c) return false;
  if (c.state === 'suspended') c.resume().catch(() => {});

  const out = c.createGain();
  out.gain.value = 0.5;
  out.connect(c.destination);

  const t = c.currentTime + 0.05;
  RUN.forEach((f, i) => bell(c, out, f, t + i * 0.09, 0.35, 0.22));
  const chordAt = t + RUN.length * 0.09 + 0.04;
  CHORD.forEach((f) => bell(c, out, f, chordAt, 1.2, 0.12));
  SPARKLE.forEach((f, i) => bell(c, out, f, chordAt + 0.12 + i * 0.1, 0.5, 0.05));
  return true;
}
