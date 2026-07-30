import Link from 'next/link';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import type { FC } from 'react';

type HomeCopy = {
  title: string;
  accent: string;
  description: string;
  criteria: string;
  assessment: string;
  locally: string;
  features: string;
  localeTitle: string;
  localeBody: string;
  searchTitle: string;
  searchBody: string;
  themeTitle: string;
  themeBody: string;
  staticTitle: string;
  staticBody: string;
};

const copy: Record<'en' | 'ja', HomeCopy> = {
  en: {
    title: 'Fumadocs comparison,',
    accent: 'your style.',
    description:
      'A working bilingual Fumadocs site built with Next.js and MDX to evaluate documentation-framework capabilities in practice.',
    criteria: 'Explore the criteria',
    assessment: 'Read the assessment',
    locally: 'Run locally',
    features: 'What this implementation exercises',
    localeTitle: 'English and Japanese',
    localeBody:
      'Authored locale trees keep the current path when readers switch languages.',
    searchTitle: 'Local search',
    searchBody:
      'Orama keeps full-text discovery fast and inside the generated site.',
    themeTitle: 'Theme-ready',
    themeBody:
      'Fumadocs UI provides polished light and dark appearance controls.',
    staticTitle: 'Static delivery',
    staticBody:
      'Directory-style HTML is exported beneath an isolated base path.',
  },
  ja: {
    title: 'Fumadocs 比較を、',
    accent: 'あなたのスタイルで。',
    description:
      'ドキュメントフレームワークの機能を実際に評価する、Next.js と MDX で構築した日英対応の Fumadocs サイトです。',
    criteria: '評価項目を見る',
    assessment: '実践評価を読む',
    locally: 'ローカルで動かす',
    features: 'この実装で確認できること',
    localeTitle: '日本語と英語',
    localeBody:
      '現在のパスを維持したまま切り替えられる、2つの言語ツリーです。',
    searchTitle: 'ローカル検索',
    searchBody:
      'Orama により、生成済みサイト内をすばやく全文検索できます。',
    themeTitle: 'テーマ対応',
    themeBody:
      'Fumadocs UI のライト・ダーク表示コントロールを確認できます。',
    staticTitle: '静的配信',
    staticBody:
      '専用のベースパス以下へディレクトリ形式の HTML を出力します。',
  },
};

type FumadocsHomeProps = Readonly<{ locale: string }>;

export const FumadocsHome: FC<FumadocsHomeProps> = ({ locale }) => {
  const resolvedLocale = locale === 'ja' ? 'ja' : 'en';
  const text = copy[resolvedLocale];
  const localeRoot = `/${resolvedLocale}`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
      <section className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm font-medium text-fd-primary">
          docfw-cmp / Fumadocs
        </p>
        <h1 className="text-4xl font-medium tracking-tight sm:text-6xl">
          {text.title}
          <br />
          <span className="text-fd-primary">{text.accent}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-fd-muted-foreground">
          {text.description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`${localeRoot}/criteria/`}
            className={buttonVariants({ variant: 'primary' })}
          >
            {text.criteria}
          </Link>
          <Link
            href={`${localeRoot}/assessment/`}
            className={buttonVariants({ variant: 'secondary' })}
          >
            {text.assessment}
          </Link>
          <Link
            href={`${localeRoot}/running-locally/`}
            className={buttonVariants({ variant: 'outline' })}
          >
            {text.locally}
          </Link>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="mb-5 text-2xl font-medium tracking-tight">
          {text.features}
        </h2>
        <Cards>
          <Card
            icon={<span aria-hidden="true">文</span>}
            title={text.localeTitle}
            description={text.localeBody}
            href={`${localeRoot}/criteria/i18n/`}
          />
          <Card
            icon={<span aria-hidden="true">⌕</span>}
            title={text.searchTitle}
            description={text.searchBody}
            href={`${localeRoot}/criteria/search/`}
          />
          <Card
            icon={<span aria-hidden="true">◐</span>}
            title={text.themeTitle}
            description={text.themeBody}
            href={`${localeRoot}/criteria/dark-mode/`}
          />
          <Card
            icon={<span aria-hidden="true">&lt;/&gt;</span>}
            title={text.staticTitle}
            description={text.staticBody}
            href={`${localeRoot}/criteria/ssg/`}
          />
        </Cards>
      </section>
    </div>
  );
};
