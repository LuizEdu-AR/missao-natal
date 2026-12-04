import { useState, useRef, useEffect, useCallback } from 'react';
import { createGame, advanceGame, getSnapshot, getResult } from '../engine.js';
import { renderGame } from '../renderGame.js';
import { useControls } from './useControls.js';
export function useGame({ hero, playSound, updateRecord }) {
  const [screen, setScreen] = useState('menu');
  const [stats, setStats] = useState(() => getSnapshot(createGame()));
  const canvas = useRef(null), game = useRef(null);
  const { keys, reset, setKey } = useControls(screen === 'play');
  const start = useCallback(() => { reset(); game.current = createGame(); setStats(getSnapshot(game.current)); playSound(); setScreen('play'); }, [reset, playSound]);
  const goHome = useCallback(() => setScreen('menu'), []);
  useEffect(() => {
    if (screen !== 'play') return;
    const ctx = canvas.current.getContext('2d');
    if (!ctx) { setScreen('menu'); return; }
    let frame, last;
    function tick(now) {
      const dt = last === undefined ? 0 : Math.min((now - last) / 1000, .05);
      last = now;
      const current = game.current;
      advanceGame(current, dt, keys.current).forEach(playSound);
      renderGame(ctx, current, hero);
      const next = getSnapshot(current);
      setStats(prev => prev.score === next.score && prev.lives === next.lives && prev.time === next.time ? prev : next);
      const result = getResult(current);
      if (result) { updateRecord(current.score); setScreen(result); return; }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [screen, hero, keys, playSound, updateRecord]);
  return { screen, stats, canvas, start, goHome, setKey };
}
