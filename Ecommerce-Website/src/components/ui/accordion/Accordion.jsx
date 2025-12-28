import React from 'react';
export default function Accordion({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
