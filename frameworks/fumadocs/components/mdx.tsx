import { Counter } from '@/components/counter';
import { Mermaid } from '@/components/mermaid';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';

function LocalizedMermaid({
  locale,
  ...props
}: ComponentProps<typeof Mermaid> & { locale?: string }) {
  return (
    <Mermaid
      {...props}
      label={locale === 'ja' ? 'Mermaid 図' : 'Mermaid diagram'}
    />
  );
}

export function getMDXComponents(
  components?: MDXComponents,
  locale?: string,
) {
  return {
    ...defaultMdxComponents,
    Counter,
    Mermaid: (props: ComponentProps<typeof Mermaid>) => (
      <LocalizedMermaid {...props} locale={locale} />
    ),
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
