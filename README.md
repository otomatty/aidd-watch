# AI駆動開発ウォッチ

AI駆動開発の最新動向(モデル・プロダクト・開発手法・調査結果)を、数値と出典つきでまとめる社内・チーム向けサイト。
Hono + JSX を Cloudflare Workers で動かし、掲載する情報はすべてこのリポジトリの `content/` で管理する。

## 構成

```
content/
  articles/*.md     記事。1 つの出来事 = 1 ファイル(タイムラインと記事詳細の両方に使う)
  evidence.yaml     「数値・エビデンス」ページとトップの主要な数値
  site.yaml         サイト名、更新日、「今月の要点」に出す記事、開発手法の変遷
scripts/
  build-content.mjs content/ を検証して src/generated/content.json にまとめる
  check.ts          全ページを描画して、応答コードとリンク切れを確認する
src/
  index.tsx         ルートと画面(Hono + JSX)
  content.ts        データの型と取り出し用の関数
  art.ts            図版(SVG)
public/styles.css   スタイル(TypeUI「Ant」のトークンに基づく)
```

Worker は実行時にファイルを読めないため、`content/` はビルド時に 1 つの JSON にまとめてバンドルしている。
`src/generated/` は生成物なのでコミットしない。

## 記事を追加・修正する

1. `content/articles/` に `YYYY-MM-DD-英語の短い名前.md` を作る(ファイル名が URL になる)
2. 先頭のフロントマターを書く

   ```yaml
   ---
   title: "記事のタイトル"
   date: "2026-12-01"        # 日が不明なら "2026-12"、月も不明なら "2026"
   category: model           # model / product / method / research
   summary: "一覧に出す1行の説明"
   lead: "記事の冒頭に出す導入文"
   status: confirmed         # 出典と照合済みなら confirmed、まだなら unconfirmed
   checked: "2026-12-10"     # confirmed のときは確認日が必須
   keyPoints:
     - "要点1"
   stats:                    # 任意。記事上部に出す数値
     - { label: "指標", value: "110", unit: "日", note: "補足" }
   chart:                    # 任意。横棒グラフ
     title: "グラフの見出し"
     rows:
       - { label: "項目", value: 110, display: "110日" }
     note: "グラフの注記"
   sources:                  # 1 件以上が必須
     - title: "出典の名前"
       url: "https://..."
       date: "2026-11-20"
       kind: primary         # 一次情報は primary、報道や解説は secondary
   ---
   ```

3. 本文を Markdown で書く。出典の内容と編集者の解釈を区別するため、解釈は引用ブロックにまとめる

   ```markdown
   ## 何が起きたか

   本文…

   > **このサイトの見解**
   >
   > - 解釈や示唆はここに書く
   ```

4. `bun run check` を実行する。必須項目の不足や出典 URL の誤り、リンク切れがあればここで止まる
5. コミットして push する。main ブランチへの push で自動的にデプロイされる

トップページの「今月の要点」と更新日は `content/site.yaml` で変える。

## ローカルで動かす

```sh
bun install
bun run dev        # http://localhost:8787 (content/ を編集すると自動で取り込み直す)
bun run check      # 全ページの描画とリンク切れの確認
bun run typecheck  # 型チェック
```

## Cloudflare へのデプロイ(Git 連携)

公開 URL は https://aidd-watch.saedgewell.workers.dev 。`main` への push でビルドとデプロイが走る。

1. Workers & Pages → Create → Import a repository で、このリポジトリを選ぶ
2. ビルド設定を次のようにする
   - **Build command**: `bun run build`
   - **Deploy command**: `npx wrangler deploy`(既定値のまま)
3. 保存してデプロイする

Build command を設定しないと、コンテンツが取り込まれずビルドに失敗する
(Git 連携のビルドは `wrangler.jsonc` の `build` 設定を読まないため)。

手元から直接デプロイする場合は `bun run deploy`。

## 閲覧の制限について

現在は閲覧制限をかけていない(URL を知っている人は誰でも見られる)。検索エンジンには載らないよう `noindex` を付けている。
社内に限定したくなった場合は、Cloudflare Access をこの Worker のドメインに設定する。アプリ側の変更は不要。
