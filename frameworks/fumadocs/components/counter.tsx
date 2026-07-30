'use client';

import { useState } from 'react';

export function Counter({
  label = 'Interactive MDX counter',
  incrementLabel = 'Increment',
}: {
  label?: string;
  incrementLabel?: string;
}) {
  const [count, setCount] = useState(0);

  return (
    <section className="demo-panel" aria-label={label}>
      <p>
        <strong>{label}:</strong>{' '}
        <output aria-live="polite">{count}</output>
      </p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        {incrementLabel}
      </button>
    </section>
  );
}
