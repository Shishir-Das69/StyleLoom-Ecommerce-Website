import React from 'react';
export default function Tooltip({ children, text, ...props }) {
  return (
    <span {...props}>
      {children}
      <span className="tooltip-text">{text}</span>
    </span>
  );
}
