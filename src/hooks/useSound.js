import { useState, useRef, useCallback, useEffect } from 'react';
export function useSound() {
  const [muted, setMuted] = useState(false);
  const audio = useRef(null);
  const mute = useRef(false);
  const toggleSound = useCallback(() => { mute.current = !mute.current; setMuted(mute.current); }, []);
  const playSound = useCallback((bad = false) => {
    if (mute.current) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      const a = audio.current || (audio.current = new Audio());
      a.resume().catch(() => {});
      const o = a.createOscillator(), g = a.createGain();
      o.frequency.setValueAtTime(bad ? 150 : 660, a.currentTime);
      o.frequency.exponentialRampToValueAtTime(bad ? 80 : 990, a.currentTime + .13);
      g.gain.setValueAtTime(.07, a.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .18);
      o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + .2);
    } catch { /* Audio is optional. */ }
  }, []);
  useEffect(() => () => { audio.current?.close().catch(() => {}); audio.current = null; }, []);
  return { muted, toggleSound, playSound };
}
