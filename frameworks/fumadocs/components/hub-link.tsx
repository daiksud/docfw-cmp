'use client';

import type { ComponentProps } from 'react';

export function HubLink(props: ComponentProps<'a'>) {
  return (
    <a {...props} href="/docfw-cmp/" aria-label="docfw-cmp project hub">
      docfw-cmp
    </a>
  );
}
