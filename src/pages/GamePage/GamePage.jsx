import React from 'react';
import { Button } from '../../components/index.js';
import { GameStats, GameControls, GameCanvas } from '../../features/game/index.js';
import './GamePage.css';
export default function GamePage({ stats, canvas, setKey, onHome }) { return <><GameStats {...stats}/><GameCanvas canvas={canvas}/><GameControls setKey={setKey}/><Button variant="quiet" onClick={onHome}>Voltar ao início</Button></>; }
