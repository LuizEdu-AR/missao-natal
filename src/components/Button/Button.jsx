import React from 'react';
import './Button.css';
export default function Button({ variant = '', className = '', children, ...props }) {
  return <button type="button" className={`${variant} ${className}`.trim()} {...props}>{children}</button>;
}
