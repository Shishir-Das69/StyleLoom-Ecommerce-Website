import React from 'react';
export default function MutedText({ children, ...props }) {
  return <small {...props}>{children}</small>;
}
