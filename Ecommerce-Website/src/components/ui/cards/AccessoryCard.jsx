import React from 'react';
export default function AccessoryCard({ accessory, ...props }) {
  return (
    <div {...props}>
      <h4>{accessory?.name}</h4>
    </div>
  );
}
