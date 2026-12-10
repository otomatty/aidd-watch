---
title: "コンテキストエンジニアリング"
date: "2025-06"
category: method
summary: "Tobi Lütke と Andrej Karpathy の投稿で広まる。モデルに渡す文脈全体を設計する考え方"
lead: "うまい指示文を書くことよりも、モデルが課題を解けるだけの情報をどう揃えて渡すかが重要だ、という考え方です。2025年6月の1週間ほどで一気に広まりました。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "指示文ではなく、渡す情報全体を設計する"
  - "2025年6月に Lütke と Karpathy の投稿で定着"
  - "情報は少なすぎても多すぎても性能が落ちる"
sources:
  - title: "Simon Willison「Context engineering」"
    url: "https://simonwillison.net/2025/jun/27/context-engineering/"
    date: "2025-06-27"
    kind: secondary
  - title: "The Decoder「Context engineering beats prompt engineering」"
    url: "https://the-decoder.com/shopify-ceo-and-ex-openai-researcher-agree-that-context-engineering-beats-prompt-engineering/"
    date: "2025-06"
    kind: secondary
  - title: "Zep「What is Context Engineering, Anyway?」"
    url: "https://blog.getzep.com/what-is-context-engineering/"
    date: "2025"
    kind: secondary
---

## どんな考え方か

「プロンプト」という言葉は、日常的にAIへ送る短い指示を連想させます。しかし実用的なアプリケーションでは、モデルが課題を解けるように、背景知識、例、これまでのやり取り、使える道具や文書などを選んで文脈として組み立てています。この作業全体を指す言葉がコンテキストエンジニアリングです。

## 広まった経緯

- **2025年6月中旬**: Shopify の CEO、Tobi Lütke が、プロンプトエンジニアリングよりこの言葉のほうが本質的な技能を表していると投稿
- **6月23日**: LangChain の Harrison Chase がこの言葉を取り上げた記事を公開
- **6月25日**: Andrej Karpathy が賛同を表明
- **6月27日**: Simon Willison が、定着しそうな言葉だとブログで紹介

## 押さえておきたい点

Karpathy は、次の一手に必要な情報だけを文脈に入れることは簡単ではないと指摘しています。情報が足りない、あるいは形が合わなければモデルは力を出せず、多すぎたり無関係だったりすれば、費用が増えて性能は下がります。

2026年には、さらに外側の「環境」を扱うハーネスエンジニアリングという考え方も加わりました。

> **このサイトの見解**
>
> - エージェントに渡す資料(仕様、規約、関連コード)を「何を入れ、何を入れないか」で設計する
> - 文脈を増やせば良くなるとは限らない。結果が悪いときは削ることも試す
