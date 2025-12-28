import React from 'react';
export default function RatingStars({ value = 0, max = 5 }) {
  return <div>{Array.from({ length: max }).map((_, i) => (i < value ? '★' : '☆'))}</div>;
}
