import React from 'react';
export default function FilterTab({ children, active, ...props }) {
  return (
    <button aria-pressed={!!active} {...props}>
      {children}
    </button>
  );
}
