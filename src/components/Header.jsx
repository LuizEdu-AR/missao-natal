import React from 'react';
import Button from './Button/index.js';
export default function Header({ muted, onToggle }) {
  return <header><span className="brand">✦ NATAL EM FAMÍLIA</span><Button variant="quiet" onClick={onToggle} aria-label={muted ? 'Ativar som' : 'Silenciar som'}>{muted ? '🔇' : '🔊'}</Button></header>;
}
