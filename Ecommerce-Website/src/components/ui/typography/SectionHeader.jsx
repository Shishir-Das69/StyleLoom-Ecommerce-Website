import React from 'react';
export default function SectionHeader({ children, ...props }) {
  return (
    <h2 {...props}>{children}</h2>
  );
}
