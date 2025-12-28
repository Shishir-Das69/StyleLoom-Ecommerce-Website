import React from 'react';
export default function ProductImageCard({ src, alt, ...props }) {
  return (
    <div {...props}>
      <img src={src} alt={alt} />
    </div>
  );
}
