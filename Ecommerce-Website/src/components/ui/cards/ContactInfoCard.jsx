import React from 'react';
export default function ContactInfoCard({ info, ...props }) {
  return (
    <address {...props}>
      {info}
    </address>
  );
}
