import React from 'react';
export default function ProgressBar({ value = 0, max = 100, ...props }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div {...props}>
      <div style={{ width: `${pct}%`, background: '#007bff', height: 8 }} />
    </div>
  );
}
