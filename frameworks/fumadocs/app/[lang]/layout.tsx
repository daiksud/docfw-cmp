import { Provider } from '@/components/provider';
import { isLocale } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import 'katex/dist/katex.css';
import '../global.css';

export const metadata: Metadata = {
  title: {
    default: 'Fumadocs — Document Framework Comparison',
    template: '%s | Fumadocs docfw-cmp',
  },
  description:
    'A bilingual hands-on Fumadocs evaluation for the docfw-cmp project.',
};

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ja' }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider i18n={i18nProvider(translations, lang)}>{children}</Provider>
      </body>
    </html>
  );
}

