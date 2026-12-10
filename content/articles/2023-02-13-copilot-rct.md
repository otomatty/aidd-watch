---
title: "Copilot の比較実験: 課題を55.8%速く完了"
date: "2023-02-13"
category: research
summary: "GitHub Copilot の利用者は、HTTPサーバーの実装課題を55.8%速く終えた"
lead: "AIコーディング支援の効果を示す数字として、もっともよく引用されてきた実験です。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "Copilot 利用者は課題を55.8%速く完了"
  - "課題は JavaScript での HTTP サーバー実装"
  - "定型的な単発課題での結果である点に注意"
stats:
  - { label: "完了までの時間", value: "55.8", unit: "%速い", note: "Copilot を使ったグループ" }
sources:
  - title: "Peng ほか「The Impact of AI on Developer Productivity: Evidence from GitHub Copilot」(arXiv:2302.06590)"
    url: "https://arxiv.org/abs/2302.06590"
    date: "2023-02-13"
    kind: primary
  - title: "Microsoft Research の論文ページ"
    url: "https://microsoft.com/en-us/research/publication/the-impact-of-ai-on-developer-productivity-evidence-from-github-copilot"
    date: "2023"
    kind: primary
---

## どんな実験か

募集したソフトウェア開発者に、JavaScript で HTTP サーバーをできるだけ速く実装する課題を出しました。GitHub Copilot を使えるグループと使えないグループに分け、完了までの時間を比べています。論文は2023年2月13日に公開されました。著者は Microsoft Research、GitHub、MIT の研究者です。

## 何が分かったか

Copilot を使えるグループは、使えないグループより55.8%速く課題を終えました。論文は、効果に個人差があったことにも触れ、ソフトウェア開発の仕事に移ろうとする人の助けになる可能性を指摘しています。

## 読むときの注意

- 課題は、範囲がはっきりした単発の実装です。既存の大きなコードベースでの作業とは条件が違います
- 2025年の METR の実験では、熟練者が慣れたコードベースでAIを使うと19%遅くなりました。条件によって結果は大きく変わります
- 著者の一人は、後に「書く量は増えたが出荷の伸びは小さい」とする2026年の研究にも加わっています

> **このサイトの見解**
>
> - この数字を引用するときは、「定型的な単発課題で」という条件を必ず添える
