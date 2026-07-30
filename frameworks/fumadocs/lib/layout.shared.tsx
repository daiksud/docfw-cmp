import { HubLink } from '@/components/hub-link';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { i18n } from './i18n';
import { uiTranslations } from 'fumadocs-ui/i18n';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .add({
    en: {
      displayName: 'English',
    },
    ja: {
      displayName: '日本語',
      'Back to Home(404 not found page)': 'ホームに戻る',
      'Choose a language(language switcher)': '言語を選択',
      'Choose a language(language switcher)(aria-label)': '言語を選択',
      'Close Banner(banner)(aria-label)': 'バナーを閉じる',
      'Close Search(search dialog)(aria-label)': '検索を閉じる',
      'Close Sidebar(sidebar)(aria-label)': 'サイドバーを閉じる',
      'Collapse Sidebar(sidebar)(aria-label)': 'サイドバーを折りたたむ',
      'Copied Text(code block)(aria-label)': 'コピー済み',
      'Copy Anchor Link(heading anchor)(aria-label)': '見出しリンクをコピー',
      'Copy Link(accordion)(aria-label)': 'リンクをコピー',
      'Copy Markdown(page actions)': 'Markdown をコピー',
      'Copy Text(code block)(aria-label)': 'テキストをコピー',
      'Dark(theme switcher)(aria-label)': 'ダーク',
      'Default(type table)': '既定値',
      'Edit on GitHub(edit page)': 'GitHub で編集',
      'Last updated on(page footer)': '最終更新',
      'Light(theme switcher)(aria-label)': 'ライト',
      'Next Page(pagination)': '次のページ',
      'No Headings(table of contents)': '見出しはありません',
      'No results found(search dialog)': '検索結果はありません',
      'On this page(table of contents)': 'このページの内容',
      'Open Search(search trigger)(aria-label)': '検索を開く',
      'Open Sidebar(sidebar)(aria-label)': 'サイドバーを開く',
      'Open in ChatGPT(page actions)': 'ChatGPT で開く',
      'Open in Claude(page actions)': 'Claude で開く',
      'Open in Cursor(page actions)': 'Cursor で開く',
      'Open in GitHub(page actions)': 'GitHub で開く',
      'Open in Scira AI(page actions)': 'Scira AI で開く',
      'Open(page actions)': '開く',
      'Page Not Found(404 not found page)': 'ページが見つかりません',
      'Parameters(type table)': '引数',
      'Previous Page(pagination)': '前のページ',
      'Prop(type table)': 'プロパティ',
      'Read {url}, I want to ask questions about it.(page actions)':
        '{url} を読み、その内容について質問に答えてください。',
      'Returns(type table)': '戻り値',
      'Search(search dialog)': '検索',
      'Search(search trigger)': '検索',
      'System(theme switcher)(aria-label)': 'システム',
      'Table of Contents(inline table of contents)': '目次',
      'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
        'お探しのページは削除、名前変更、または一時的に利用できない可能性があります。',
      'Toggle Menu(home layout header)(aria-label)': 'メニューを切り替え',
      'Toggle Theme(theme switcher)(aria-label)': 'テーマを切り替え',
      'Type(type table)': '型',
      'View as Markdown(page actions)': 'Markdown で表示',
    },
  });

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: HubLink,
    },
    githubUrl: 'https://github.com/daiksud/docfw-cmp/tree/main/frameworks/fumadocs',
  };
}
