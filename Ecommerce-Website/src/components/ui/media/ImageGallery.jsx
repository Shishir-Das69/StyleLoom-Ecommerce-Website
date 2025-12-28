import React from 'react';
export default function ImageGallery({ images = [] }) {
  return (
    <div>
      {images.map((img, i) => (
        <img key={i} src={img.src} alt={img.alt || ''} />
      ))}
    </div>
  );
}
