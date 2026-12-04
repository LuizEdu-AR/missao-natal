import { useEffect, useRef, useCallback } from 'react';
export function useControls(active) {
  const keys = useRef({});
  const reset = useCallback(() => { keys.current = {}; }, []);
  const setKey = useCallback((key, pressed) => { keys.current[key] = pressed; }, []);
  useEffect(() => {
    if (!active) return;
    const down = e => { const key = e.key.toLowerCase(); if (['arrowleft', 'arrowright', 'a', 'd'].includes(key)) { e.preventDefault(); setKey(key, true); } };
    const up = e => setKey(e.key.toLowerCase(), false);
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', reset);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', reset); reset(); };
  }, [active, reset, setKey]);
  return { keys, reset, setKey };
}
