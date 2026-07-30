import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import Heading from '@theme/Heading'

const COPY = {
  en: {
    title: (
      <>
        Build a <span className="text--primary">Docusaurus comparison</span>{' '}
        quickly, focus on real content
      </>
    ),
    tagline:
      'A working bilingual Docusaurus site built with React and MDX—not a feature checklist alone.',
    announcement: 'Docusaurus comparison is ready!',
    criteria: 'Explore the criteria',
    assessment: 'Read the assessment',
    run: 'Run locally',
    assetAlt: 'Docusaurus mascot with a keytar',
    features: [
      ['🌐', 'English and Japanese', 'Authored locale builds preserve the current path when switching languages.'],
      ['🔎', 'Local search', 'Lunr keeps full-text discovery inside the generated site.'],
      ['🌓', 'Theme-ready', 'The classic theme provides native light and dark appearance controls.'],
      ['⚡', 'Static delivery', 'Directory-style HTML is generated beneath an isolated base path.'],
    ],
  },
  ja: {
    title: (
      <>
        <span className="text--primary">Docusaurus 比較</span>
        をすばやく組み立て、実コンテンツに集中
      </>
    ),
    tagline:
      '単なる機能表ではなく、React と MDX で構築した日英対応の実動 Docusaurus サイトです。',
    announcement: 'Docusaurus 比較を公開しました！',
    criteria: '評価項目を見る',
    assessment: '実践評価を読む',
    run: 'ローカルで動かす',
    assetAlt: 'キータ―を持った Docusaurus マスコット',
    features: [
      ['🌐', '日本語と英語', '現在の比較ページを維持したまま切り替えられる、2つの言語ビルドです。'],
      ['🔎', 'ローカル検索', 'Lunr により、生成済みサイト内で全文検索を利用できます。'],
      ['🌓', 'テーマ対応', 'Classic テーマ標準のライト・ダーク表示を確認できます。'],
      ['⚡', '静的配信', '専用ベースパス以下へディレクトリ形式の HTML を生成します。'],
    ],
  },
}

export default function DocusaurusHome({locale}) {
  const copy = COPY[locale] ?? COPY.en
  const criteriaUrl = useBaseUrl('/criteria/')
  const assessmentUrl = useBaseUrl('/assessment/')
  const runningUrl = useBaseUrl('/running-locally/')
  const heroImage = useBaseUrl('/img/docusaurus-keytar.svg')

  return (
    <>
      <div className="container text--center padding-vert--lg">
        <Heading as="h2">
          🎉 <Link to={assessmentUrl}>{copy.announcement}</Link> 🥳
        </Heading>
      </div>

      <header className="hero hero--primary">
        <div className="container">
          <div className="row">
            <div className="col col--9">
              <Heading as="h1" className="hero__title">
                {copy.title}
              </Heading>
              <p className="hero__subtitle">{copy.tagline}</p>
              <div className="margin-top--lg">
                <Link
                  className="button button--primary button--lg margin-right--sm margin-bottom--sm"
                  to={criteriaUrl}>
                  {copy.criteria}
                </Link>
                <Link
                  className="button button--info button--lg margin-right--sm margin-bottom--sm"
                  to={assessmentUrl}>
                  {copy.assessment}
                </Link>
                <Link
                  className="button button--outline button--secondary button--lg margin-bottom--sm"
                  to={runningUrl}>
                  {copy.run}
                </Link>
              </div>
            </div>
            <div className="col col--3 text--center">
              <img
                className="margin-vert--md"
                src={heroImage}
                width="220"
                height="220"
                alt={copy.assetAlt}
              />
            </div>
          </div>
        </div>
      </header>

      <section className="padding-vert--xl">
        <div className="container">
          <div className="row">
            {copy.features.map(([icon, title, details]) => (
              <div className="col col--3 margin-bottom--lg" key={title}>
                <div className="text--center">
                  <span className="hero__title" role="img" aria-label={title}>
                    {icon}
                  </span>
                </div>
                <div className="text--center padding-horiz--sm">
                  <Heading as="h3">{title}</Heading>
                  <p>{details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
