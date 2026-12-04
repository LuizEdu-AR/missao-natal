import React from 'react';
import { Button } from '../../components/index.js';
import { HEROES, GOAL, DURATION } from '../../features/game/constants.js';
import './MenuPage.css';
export default function MenuPage({ hero, onSelect, onStart }) {
  return <><div className="scene"><span>🎄</span><span>👩‍❤️‍👨</span><span>🎄</span></div><p>Os presentes se perderam na neve! Ajude Jocilda e Francisco a recuperar a magia do Natal.</p><div className="choose" aria-label="Escolha seu personagem">{Object.entries(HEROES).map(([name, emoji]) => <Button key={name} className={hero === name ? 'selected' : ''} aria-pressed={hero === name} onClick={() => onSelect(name)}>{emoji} {name}</Button>)}</div><Button variant="primary" onClick={onStart}>Começar aventura →</Button><p className="hint">Colete {GOAL} presentes em {DURATION} segundos. Desvie das pedras!<br/>Use ← → ou A / D. No celular, use os botões.</p></>;
}
