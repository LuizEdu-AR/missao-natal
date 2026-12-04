import React from 'react';
import { GOAL } from '../constants.js';
export default function GameStats({ score, time, lives }) { return <div className="stats"><div>Presentes<strong>{score}/{GOAL}</strong></div><div>Tempo<strong>{time}s</strong></div><div>Vidas<strong>{'♥'.repeat(lives)}</strong></div></div>; }
