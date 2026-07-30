---
title: ホーム
seo:
  title: Nuxt UI 比較
  description: Nuxt UI の公式ドキュメントテンプレートを15の観点で評価します。
---

::u-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
:hero-background

#title
Nuxt UI [比較]{.text-primary}

#description
単なる機能表ではなく、公式 Nuxt UI docs テンプレートを基に構築した日英対応サイトです。

#links
  :::u-button
  ---
  to: /ja/criteria/
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  評価項目を見る
  :::

  :::u-button
  ---
  icon: i-lucide-flask-conical
  color: neutral
  variant: outline
  size: xl
  to: /ja/assessment/
  ---
  実践評価を読む
  :::

#default
  :::prose-pre
  ---
  code: |
    export default defineNuxtConfig({
      modules: [
        '@nuxt/ui',
        '@nuxt/content'
      ],

      app: {
        baseURL: '/docfw-cmp/nuxt-ui/'
      }
    })
  filename: nuxt.config.ts
  ---

  ```ts [nuxt.config.ts]
  export default defineNuxtConfig({
    modules: [
      '@nuxt/ui',
      '@nuxt/content'
    ],

    app: {
      baseURL: '/docfw-cmp/nuxt-ui/'
    }
  })
  ```
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
Nuxt UI コンポーネントで構築

#links
  :::u-button
  ---
  color: neutral
  size: lg
  to: /ja/criteria/
  trailing-icon: i-lucide-arrow-right
  variant: subtle
  ---
  すべての評価項目を見る
  :::

#features
  :::u-page-feature
  ---
  icon: i-lucide-languages
  ---
  #title
  日本語と英語

  #description
  対応するパスを保ったまま切り替えられる、執筆済みの2つの言語ツリーです。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-search
  ---
  #title
  組み込みローカル検索

  #description
  Nuxt UI ContentSearch が生成済みコンテンツを使い、外部の検索サービスを必要としません。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-moon
  ---
  #title
  ライト・ダーク表示

  #description
  独自テーマエンジンを追加せず、標準の外観コントロールで両方を確認できます。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-panels-top-left
  ---
  #title
  豊富な本文コンポーネント

  #description
  カード、コールアウト、タブ、コードブロック、デモを実際の評価ページで使っています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-navigation
  ---
  #title
  スマートなナビゲーション

  #description
  サイドバー、前後リンク、目次がコンテンツファイルと同期して自動生成されます。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-accessibility
  ---
  #title
  アクセシブルな UI

  #description
  キーボード操作とレスポンシブ表示に対応した部品が Nuxt UI から提供されます。
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
Nuxt Content で強化

#links
  :::u-button
  ---
  color: neutral
  size: lg
  to: /ja/assessment/
  trailing-icon: i-lucide-arrow-right
  variant: subtle
  ---
  実践評価を読む
  :::

#features
  :::u-page-feature
  ---
  icon: i-lucide-rocket
  ---
  #title
  静的配信

  #description
  専用のベースパス以下へ、静的ホスティング向けのディレクトリ形式 HTML を生成します。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-list-checks
  ---
  #title
  15の評価項目

  #description
  各機能を専用ページに分け、動作する例と実装メモを掲載しています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-flask-conical
  ---
  #title
  実践評価

  #description
  このサイトの構築結果を基に、日付付きの事実とプロジェクトの所感を分けてまとめています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  ---
  #title
  ローカルで再現可能

  #description
  インストール、開発、プロダクションビルドのコマンドを短いガイドに集約しています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-files
  ---
  #title
  ファイルベースルーティング

  #description
  並列のコンテンツフォルダが、予測しやすい日本語・英語の URL になります。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-git-branch
  ---
  #title
  リポジトリで管理

  #description
  ページ、コンポーネント、設定、ビルドの根拠をすべてプロジェクトのソースと一緒に管理します。
  :::
::

::u-page-section{class="dark:bg-gradient-to-b from-neutral-950 to-neutral-900"}
  :::u-page-c-t-a
  ---
  links:
    - label: 比較を始める
      to: '/ja/criteria/'
      trailingIcon: i-lucide-arrow-right
    - label: ローカルで動かす
      to: '/ja/running-locally/'
      variant: subtle
      icon: i-lucide-terminal
  title: Nuxt UI を評価しましょう
  description: 動作する評価項目から実践的な結論へ進み、最後に同じビルドをローカルで再現できます。
  class: dark:bg-neutral-950
  ---

  :stars-bg
  :::
::
