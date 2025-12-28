import React from 'react';
export default function FAQCard({ question, answer, ...props }) {
  return (
    <div {...props}>
      <strong>{question}</strong>
      <p>{answer}</p>
    </div>
  );
}
