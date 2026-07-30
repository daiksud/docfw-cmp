import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { ReactNode } from 'react';

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang, slug } = await params;

  if (!slug?.length) {
    return (
      <HomeLayout
        {...baseOptions()}
        className="[--color-fd-primary:hsl(26_73%_51%)] dark:bg-neutral-950 dark:[--color-fd-background:var(--color-neutral-950)] dark:[--color-fd-primary:#fff383]"
      >
        {children}
      </HomeLayout>
    );
  }

  return (
    <DocsLayout
      tree={source.getPageTree(lang)}
      sidebar={{ defaultOpenLevel: 1 }}
      {...baseOptions()}
    >
      {children}
    </DocsLayout>
  );
}
