import React from 'react';
export default function NewsletterInput(props) {
  return (
    <form>
      <input type="email" placeholder="Your email" {...props} />
    </form>
  );
}
