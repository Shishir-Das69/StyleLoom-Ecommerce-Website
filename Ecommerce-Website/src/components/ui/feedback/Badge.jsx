import React from 'react';
export default function Badge({ children, ...props }) {
  return <span {...props}>{children}</span>;
}
