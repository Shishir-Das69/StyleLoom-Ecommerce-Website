import React from 'react';
export default function Pagination({ page = 1, total = 1 }) {
  return <div>Page {page} / {total}</div>;
}
