import React from 'react';
export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="breadcrumb">
      {items.map((it, i) => (
        <span key={i}>{it}</span>
      ))}
    </nav>
  );
}
