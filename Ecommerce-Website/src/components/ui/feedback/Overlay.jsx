import React from 'react';
export default function Overlay({ children, ...props }) {
  return <div className="overlay" {...props}>{children}</div>;
}
