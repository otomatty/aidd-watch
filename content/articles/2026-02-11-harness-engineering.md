---
title: "ハーネスエンジニアリング"
date: "2026-02-11"
category: method
summary: "OpenAI が紹介。約5か月で100万行超を、手書きコードなしで構築した事例"
lead: "エージェントに「何を見せるか」から一歩進み、「安定して働ける環境をどう作るか」に焦点を当てた考え方です。OpenAI の事例紹介をきっかけに名前が広まりました。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "エージェントが働く環境・制約・検証の仕組みを設計する"
  - "5か月・100万行超を手書きコードなしで構築"
  - "プロンプト < コンテキスト < ハーネスの順に範囲が広がる"
stats:
  - { label: "コード規模", value: "100", unit: "万行超", note: "社内ベータ製品" }
  - { label: "期間", value: "5", unit: "か月", note: "2025年8月下旬に最初のコミット" }
  - { label: "手書きのコード", value: "0", unit: "行", note: "すべて Codex が生成" }
sources:
  - title: "OpenAI「Harness engineering: leveraging Codex in an agent-first world」"
    url: "https://openai.com/index/harness-engineering/"
    date: "2026-02-11"
    kind: primary
  - title: "Martin Fowler サイト「Harness Engineering - first thoughts」"
    url: "https://www.martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html"
    date: "2026"
    kind: secondary
  - title: "madplay「Defining Harness Engineering」"
    url: "https://madplay.github.io/en/post/harness-engineering"
    date: "2026"
    kind: secondary
---

## どんな考え方か

ハーネスとは、AIエージェントを取り巻く足場、制約、フィードバックの仕組み全体を指します。エージェントにできることを制限し、すべきことを伝え、正しくできたかを検証し、誤りを正す。この環境を設計・実装する仕事がハーネスエンジニアリングです。

OpenAI の記事は、エンジニアの主な仕事がコードを書くことから、環境を設計し、意図を明確にし、エージェントが確実に働けるフィードバックの輪を作ることへ移ったと述べています。

## OpenAI の事例

同社のチームは、空のリポジトリから始めて、約5か月で100万行を超える社内向け製品を作りました。人が直接書いたコードはなく、エージェントへの作業指示を記した AGENTS.md も Codex が書いています。初期の進みが遅かった原因は、Codex の能力不足ではなく、環境の定義が足りなかったことだと振り返っています。ブラウザの開発者ツールをエージェントから使えるようにし、不具合の再現や修正の確認を任せる工夫も紹介されています。

## ほかの考え方との関係

プロンプトエンジニアリングは1回の指示、コンテキストエンジニアリングはその時点でモデルに見せる情報を扱います。ハーネスはさらに外側で、長い作業の全体を通じてエージェントが道を外れないようにする仕組みです。同じ2026年2月には、Mitchell Hashimoto もこの言葉を使った記事を公開しています。

> **このサイトの見解**
>
> - まず整えるのは、エージェントが自分で確認に使えるテストと、リポジトリ内の作業ルールの文書
> - エージェントが失敗したら、指示を直す前に「環境に何が足りなかったか」を考える
