import React from 'react';
export default function ProductCard({ product, ...props }) {
  return (
    <article {...props}>
      <h3>{product?.name}</h3>
    </article>
  );
}
