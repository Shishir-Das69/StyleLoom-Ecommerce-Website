import React from 'react';
export default function AccordionItem({ children, title, ...props }) {
  return (
    <section {...props}>
      <h4>{title}</h4>
      {children}
    </section>
  );
}
