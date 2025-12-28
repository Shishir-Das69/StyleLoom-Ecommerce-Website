import React from 'react';
export default function IconButton({ icon, label, ...props }) {
  return (
    <button aria-label={label} {...props}>
      {icon}
    </button>
  );
}
