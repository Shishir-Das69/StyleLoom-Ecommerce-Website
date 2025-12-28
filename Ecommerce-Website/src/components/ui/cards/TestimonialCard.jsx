import React from 'react';
export default function TestimonialCard({ testimonial, ...props }) {
  return (
    <blockquote {...props}>
      <p>{testimonial?.text}</p>
      <cite>{testimonial?.author}</cite>
    </blockquote>
  );
}
