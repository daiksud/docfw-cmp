---
seo:
  title: Docus 比較
  description: Docus を15の観点で実際に動かして評価するサイトです。
---

::u-page-hero
#title
Docus 比較

#description
単なる機能表ではなく、Nuxt 4、Nuxt Content、Nuxt UI で構築した日英対応の Docus 5 サイトです。

#links
  :::u-button
  ---
  color: neutral
  size: xl
  to: /ja/criteria/
  trailing-icon: i-lucide-arrow-right
  ---
  評価項目を見る
  :::

  :::u-button
  ---
  color: neutral
  size: xl
  to: /ja/assessment/
  variant: outline
  ---
  実践評価を読む
  :::

  :::u-button
  ---
  color: neutral
  size: xl
  to: /ja/running-locally/
  variant: outline
  ---
  ローカルで動かす
  :::

#headline
  :::u-button
  ---
  size: sm
  to: /ja/assessment/
  variant: outline
  ---
  Docus v5 を実践検証 →
  :::
::

::u-page-section
  :::u-page-grid
    ::::u-page-card
    ---
    class: col-span-2 lg:col-span-1
    icon: i-lucide-languages
    spotlight: true
    ---
    #title
    日本語と英語

    #description
    対応するパスを保ったまま切り替えられる、執筆済みの2つの言語ツリーです。
    ::::

    ::::u-page-card
    ---
    class: col-span-2
    icon: i-lucide-search
    spotlight: true
    ---
    #title
    組み込みローカル検索

    #description
    外部の検索サービスを使わず、生成したドキュメントを Nuxt UI で検索できます。
    ::::

    ::::u-page-card
    ---
    class: col-span-2 lg:col-span-1
    icon: i-lucide-moon
    spotlight: true
    ---
    #title
    テーマ対応

    #description
    Docus の外観コントロールで、同じ内容をライト・ダークの両方で確認できます。
    ::::

    ::::u-page-card
    ---
    class: col-span-2
    icon: i-lucide-rocket
    spotlight: true
    ---
    #title
    静的配信

    #description
    専用のベースパス以下へ、静的ホスティング向けのディレクトリ形式 HTML を生成します。
    ::::

    ::::u-page-card
    ---
    class: col-span-2 lg:col-span-1
    icon: i-lucide-list-checks
    spotlight: true
    to: /ja/criteria/
    ---
    #title
    15の評価項目

    #description
    各機能を、動作する例と実装メモを通して確認できます。
    ::::

    ::::u-page-card
    ---
    class: col-span-2 lg:col-span-1
    icon: i-lucide-flask-conical
    spotlight: true
    to: /ja/assessment/
    ---
    #title
    実践評価

    #description
    実装から得た結論を、日付付きの事実とプロジェクトの所感に分けて読めます。
    ::::

    ::::u-page-card
    ---
    class: col-span-2 lg:col-span-1
    icon: i-lucide-terminal
    spotlight: true
    to: /ja/running-locally/
    ---
    #title
    ローカルで再現

    #description
    記載したコマンドで、インストール、開発、静的生成を再現できます。
    ::::
  :::
::
