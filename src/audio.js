// All sound is synthesised: engine, tyres, wind and race beeps.
const clampS = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export class Sound {
  start() {
    if (this.c) { this.c.resume(); return; }
    const c = (this.c = new (window.AudioContext || window.webkitAudioContext)()), g = (this.g = c.createGain()); g.gain.value = 0.5; g.connect(c.destination);
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.eng = c.createGain(); this.eng.gain.value = 0; this.lp.connect(this.eng); this.eng.connect(g);
    this.osc = [['sawtooth', 0.5, 0.4], ['square', 0.25, 0.22], ['sawtooth', 1.01, 0.2], ['triangle', 2, 0.15]].map(([t, m, v]) => { const o = c.createOscillator(), k = c.createGain(); o.type = t; k.gain.value = v; o.connect(k); k.connect(this.lp); o.start(); return [o, m, k]; });
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const noise = (type, f, q) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), k = c.createGain(); s.buffer = b; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; k.gain.value = 0; s.connect(fl); fl.connect(k); k.connect(g); s.start(); return [k, fl]; };
    this.air = ['sine', 'triangle'].map((t) => { const o = c.createOscillator(), k = c.createGain(); o.type = t; k.gain.value = 0; o.connect(k); k.connect(g); o.start(); return [o, k]; }); if (this.mix) this.tuneOsc();
    this.wind = noise('lowpass', 500, 0.3); this.tyre = noise('bandpass', 900, 0.8);
  }
  // Each engine is tuned from what it is: the firing rate follows its cylinders and real rpm, the mix its layout, and the exhaust, blower and turbo add their own part.
  voice(s) {
    const u = s.unit || { cyl: 8, lay: 'v' }, T = s.torque, red = T[T.length - 1][0], n = u.cyl; this.red = red; this.fire = n / 120; this.loud = 1 + (s.loud || 0) * 0.28; this.open = 1 + (s.loud || 0) * 0.45; this.blown = s.blown ? 1 : 0; this.puff = s.puff ? 1 : 0; this.wake = 0;
    const flat8 = n === 8 && red >= 8000, M = n >= 12 ? [[1, 0.36], [0.5, 0.14], [1.5, 0.2], [2, 0.18]] : n === 10 ? [[1, 0.36], [0.5, 0.24], [0.2, 0.1], [2, 0.14]] : flat8 ? [[1, 0.4], [0.5, 0.18], [1.5, 0.12], [2, 0.2]] : n === 8 ? [[0.5, 0.42], [0.25, 0.26], [0.75, 0.2], [1, 0.18]] : n === 5 ? [[1, 0.32], [0.4, 0.28], [0.6, 0.2], [2, 0.14]] : u.lay === 'flat' ? [[1, 0.34], [0.5, 0.28], [0.75, 0.16], [2, 0.16]] : n === 4 ? [[1, 0.44], [0.5, 0.2], [1.02, 0.14], [2, 0.12]] : [[1, 0.36], [0.5, 0.26], [1.5, 0.14], [2, 0.16]];
    this.mix = M; if (this.c) this.tuneOsc();
  }
  tuneOsc() { const t = this.c.currentTime; this.osc.forEach((o, i) => { o[1] = this.mix[i][0]; o[2].gain.setTargetAtTime(this.mix[i][1], t, 0.05); }); }
  update(v, thr, on) {
    if (!this.c) return; const t = this.c.currentTime, f = Math.max(28, v.rpm * (this.red || 7000) * (this.fire || 1 / 15)) * 0.72;
    for (const [o, m] of this.osc) o.frequency.setTargetAtTime(f * m, t, 0.03);
    this.lp.frequency.setTargetAtTime((260 + v.rpm * 1500 + thr * 900) * (this.open || 1), t, 0.05); this.eng.gain.setTargetAtTime(on ? (0.1 + thr * 0.13) * (this.loud || 1) : 0, t, 0.06);
    const b = this.puff ? clampS(v.boost || 0) : 0; this.air[0][0].frequency.setTargetAtTime(2400 + b * 4200, t, 0.08); this.air[0][1].gain.setTargetAtTime(on ? b * thr * 0.012 : 0, t, 0.08); this.air[1][0].frequency.setTargetAtTime(300 + v.rpm * 2300, t, 0.05); this.air[1][1].gain.setTargetAtTime(on && this.blown ? (0.006 + thr * 0.02) * v.rpm : 0, t, 0.06);
    if (on && this.wake > 0.55 && thr < 0.2) { this.burst('highpass', 3800, 1500, 0.3, 0.09 * this.wake); this.wake = 0; } else if (thr > 0.5) this.wake = b; else if (thr < 0.2) this.wake = 0; // the blow-off valve when the throttle closes under boost
    this.wind[0].gain.setTargetAtTime(on ? Math.min(0.3, v.speed * v.speed * 0.00006) : 0.01, t, 0.1); this.wind[1].frequency.setTargetAtTime(300 + v.speed * 14, t, 0.1);
    this.tyre[0].gain.setTargetAtTime(on && !v.air ? Math.min(0.3, v.slip * 0.5 + (v.surf === 0 ? clampS(v.wspin - 0.25) * 0.3 + (v.lock || 0) * 0.16 : 0) + (v.surf === 1 || v.surf === 4 ? v.speed * 0.003 : 0)) : 0, t, 0.05); this.tyre[1].frequency.setTargetAtTime(v.surf === 0 ? 1100 : v.surf === 1 ? 420 : v.surf === 4 ? 520 : 2300, t, 0.05);
  }
  siren(v) { if (!this.c) return; if (!this.sr) { if (!v) return; const o = this.c.createOscillator(), l = this.c.createOscillator(), lg = this.c.createGain(); this.sr = this.c.createGain(); this.sr.gain.value = 0; o.type = 'triangle'; o.frequency.value = 900; l.frequency.value = 0.45; lg.gain.value = 330; l.connect(lg); lg.connect(o.frequency); o.connect(this.sr); this.sr.connect(this.g); o.start(); l.start(); } this.sr.gain.setTargetAtTime(v * 0.16, this.c.currentTime, 0.15); }
  beep(f, d = 0.15) { if (!this.c) return; const o = this.c.createOscillator(), k = this.c.createGain(), t = this.c.currentTime; o.frequency.value = f; k.gain.setValueAtTime(0.16, t); k.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(k); k.connect(this.g); o.start(); o.stop(t + d); }
  burst(type, f0, f1, d, v) { // filtered noise that sweeps and fades
    if (!this.c || v < 0.02) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), k = c.createGain(); if (!this.nb) { this.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const n = this.nb.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1; }
    s.buffer = this.nb; f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); k.gain.setValueAtTime(v, t); k.gain.exponentialRampToValueAtTime(0.001, t + d); s.connect(f); f.connect(k); k.connect(this.g); s.start(t, Math.random() * 0.4); s.stop(t + Math.min(d, 0.58));
  }
  shot(v) { this.burst('bandpass', 2600, 500, 0.08, v * 0.5); }
  whoosh(v) { this.burst('bandpass', 500, 2200, 0.5, v * 0.5); }
  boom(v) { this.burst('lowpass', 1800, 60, 0.58, v * 1.3); this.thump(v); }
  knock(v, metal) { this.burst('bandpass', metal ? 1900 : 700, metal ? 420 : 160, metal ? 0.22 : 0.12, v * 0.8); if (metal && this.c) { const t = this.c.currentTime, o = this.c.createOscillator(), k = this.c.createGain(); o.type = 'triangle'; o.frequency.value = 340 + Math.random() * 420; k.gain.setValueAtTime(v * 0.12, t); k.gain.exponentialRampToValueAtTime(0.0008, t + 0.45); o.connect(k); k.connect(this.g); o.start(t); o.stop(t + 0.5); } }
  wood(v) { this.burst('bandpass', 1500, 260, 0.1, v * 0.9); this.burst('lowpass', 520, 120, 0.2, v * 0.8); if (v > 0.45) setTimeout(() => this.burst('bandpass', 1100, 300, 0.09, v * 0.5), 70 + Math.random() * 60); }
  crack(v) { [0, 90, 210].forEach((t, i) => setTimeout(() => this.burst('bandpass', 2300 - i * 500, 420, 0.07, v * (0.9 - i * 0.2)), t)); }
  glass(v) { this.burst('highpass', 5200, 2600, 0.28, v * 0.75); if (!this.c || v < 0.05) return; const t = this.c.currentTime; for (let i = 0; i < 6; i++) { const o = this.c.createOscillator(), k = this.c.createGain(), s = t + 0.03 + Math.random() * 0.35; o.type = 'sine'; o.frequency.value = 2600 + Math.random() * 4200; k.gain.setValueAtTime(0.0001, t); k.gain.setValueAtTime(v * 0.05, s); k.gain.exponentialRampToValueAtTime(0.0004, s + 0.16); o.connect(k); k.connect(this.g); o.start(s); o.stop(s + 0.18); } }
  crunch(v) { this.thump(v * 0.8); this.burst('lowpass', 900 + v * 900, 140, 0.18 + v * 0.3, v * 1.1); this.burst('bandpass', 2400, 600, 0.12 + v * 0.2, v * 0.55); } // folding metal
  thump(a) { if (!this.c) return; const o = this.c.createOscillator(), k = this.c.createGain(), t = this.c.currentTime; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.2); k.gain.setValueAtTime(a * 0.6, t); k.gain.exponentialRampToValueAtTime(0.001, t + 0.25); o.connect(k); k.connect(this.g); o.start(); o.stop(t + 0.3); }
}
