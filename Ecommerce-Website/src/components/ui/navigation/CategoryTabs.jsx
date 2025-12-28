import React from 'react';
export default function CategoryTabs({ tabs = [] }) {
  return (
    <div>
      {tabs.map((t, i) => (
        <button key={i}>{t}</button>
      ))}
    </div>
  );
}
