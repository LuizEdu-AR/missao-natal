import React from 'react';
import { WIDTH, HEIGHT } from '../constants.js';
export default function GameCanvas({ canvas }) { return <div className="field"><canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-label="Área do jogo"/></div>; }
