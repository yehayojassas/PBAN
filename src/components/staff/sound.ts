"use client";

/** Bip d'alerte (Web Audio, sans fichier). Deux notes courtes, bien audibles. */
let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

/** À appeler sur un geste utilisateur pour débloquer l'audio (autoplay policy). */
export function debloquerSon() {
  getCtx()?.resume().catch(() => {});
}

export function bipNouvelleCommande() {
  const c = getCtx();
  if (!c) return;
  c.resume().catch(() => {});
  const notes = [880, 1175];
  notes.forEach((freq, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    const t = c.currentTime + i * 0.18;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + 0.18);
  });
}
