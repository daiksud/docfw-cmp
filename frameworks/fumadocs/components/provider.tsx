'use client';

import SearchDialog from '@/components/search';
import type { ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { i18nProvider } from 'fumadocs-ui/i18n';

type I18nOptions = ReturnType<typeof i18nProvider>;

export function Provider({
  children,
  i18n,
}: {
  children: ReactNode;
  i18n: I18nOptions;
}) {
  return (
    <RootProvider i18n={i18n} search={{ SearchDialog }}>
      {children}
    </RootProvider>
  );
}

