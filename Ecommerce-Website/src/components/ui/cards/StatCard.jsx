import React from 'react';
export default function StatCard({ value, label, ...props }) {
  return (
    <div {...props}>
      <div>{value}</div>
      <div>{label}</div>
    </div>
  );
}
