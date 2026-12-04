import React, { useState } from 'react';
import { Header, Footer } from './components/index.js';
import { MenuPage, GamePage, ResultPage } from './pages/index.js';
import { useGame } from './features/game/index.js';
import { useSound } from './hooks/useSound.js';
import { useRecord } from './hooks/useRecord.js';
export default function App() {
  const [hero, setHero] = useState('Jocilda');
  const { muted, toggleSound, playSound } = useSound();
  const { best, updateRecord } = useRecord();
  const game = useGame({ hero, playSound, updateRecord });
  return <main><Header muted={muted} onToggle={toggleSound}/><section className="shell"><div className="eyebrow">UMA HOMENAGEM ESPECIAL</div><h1>Uma Missão de Natal</h1><p className="names">Jocilda <span>&amp;</span> Francisco</p>
    {game.screen === 'menu' ? <MenuPage hero={hero} onSelect={setHero} onStart={game.start}/> : game.screen === 'play' ? <GamePage stats={game.stats} canvas={game.canvas} setKey={game.setKey} onHome={game.goHome}/> : <ResultPage won={game.screen === 'win'} score={game.stats.score} onRestart={game.start} onHome={game.goHome}/>}
    <div className="record">✦ Recorde pessoal: {best} presentes</div></section><Footer/></main>;
}
