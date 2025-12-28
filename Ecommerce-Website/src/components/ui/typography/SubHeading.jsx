import React from 'react';
export default function SubHeading({ children, ...props }) {
  return <h3 {...props}>{children}</h3>;
}
