import React from 'react';
export default function FeatureCard({ title, description, ...props }) {
  return (
    <div {...props}>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}
