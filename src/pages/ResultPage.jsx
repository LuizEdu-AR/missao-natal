import React from 'react';
import { Button } from '../components/index.js';
export default function ResultPage({ won, score, onRestart, onHome }) { return <><div className="scene">{won ? '🏆🎄' : '❄️🎁'}</div><h2>{won ? 'Vocês salvaram o Natal!' : 'A aventura continua!'}</h2><p>Você recuperou {score} presentes. {won ? 'O melhor presente é estar juntos.' : 'Tente novamente para recuperar todos os presentes.'}</p><Button variant="primary" onClick={onRestart}>Jogar novamente</Button><Button variant="quiet" onClick={onHome}>Menu inicial</Button></>; }
