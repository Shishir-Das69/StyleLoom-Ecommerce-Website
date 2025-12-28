import React from 'react';
export default function PriceDisplay({ amount, currency = '$', ...props }) {
  return (
    <span {...props}>
      {currency}{amount}
    </span>
  );
}
