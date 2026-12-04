import React from 'react';
import { Button } from '../../../components/index.js';
export default function GameControls({ setKey }) {
  return <div className="controls">{[['arrowleft', '←'], ['arrowright', '→']].map(([key, label]) => <Button key={key} aria-label={key === 'arrowleft' ? 'Mover à esquerda' : 'Mover à direita'} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setKey(key, true); }} onPointerUp={() => setKey(key, false)} onPointerCancel={() => setKey(key, false)} onLostPointerCapture={() => setKey(key, false)}>{label}</Button>)}</div>;
}
