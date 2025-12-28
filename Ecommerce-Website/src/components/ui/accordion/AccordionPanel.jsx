import React from 'react';
export default function AccordionPanel({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
