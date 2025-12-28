import React from 'react';
export default function CategoryCard({ title, ...props }) {
  return (
    <div {...props}>
      <h4>{title}</h4>
    </div>
  );
}
