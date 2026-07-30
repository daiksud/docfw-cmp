import { getMDXComponents } from '@/components/mdx';
import { FumadocsHome } from '@/components/home';
import { source } from '@/lib/source';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type PageParameters = {
  lang: string;
  slug?: string[];
};

export const dynamicParams = false;

export default async function Page({
  params,
}: {
  params: Promise<PageParameters>;
}) {
  const { lang, slug } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  if (!slug?.length) {
    return <FumadocsHome locale={lang} />;
  }

  const MDX = page.data.body;
  const components = getMDXComponents(
    {
      a: createRelativeLink(source, page),
    },
    lang,
  );

  const githubUrl = `https://github.com/daiksud/docfw-cmp/blob/main/frameworks/fumadocs/content/docs/${page.path}`;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <div className="page-actions">
        <ViewOptionsPopover githubUrl={githubUrl} />
      </div>
      <DocsBody>
        <MDX components={components} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParameters>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
