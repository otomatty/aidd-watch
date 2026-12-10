---
title: "Claude Fable 5.2"
date: "2026-11-09"
category: model
summary: "Fable 5.1 より最大30%速く、API 価格も引き下げ"
lead: "Anthropic が最上位モデルの2度目の更新を公開しました。速度と価格を改善しつつ、コーディングの評価値を伸ばしています。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "出力は Fable 5.1 より最大30%高速"
  - "API 価格は入力8ドル・出力40ドル(100万トークン)"
  - "日常の用途には Opus 5.5 を推奨"
stats:
  - { label: "出力速度", value: "30", unit: "%", note: "Fable 5.1 比で最大" }
  - { label: "FrontierCode 2.0", value: "49.1", unit: "%", note: "5.1 は32.4%、Opus 5.5 は45.5%(Anthropic 公表値)" }
  - { label: "API 価格", value: "8 / 40", unit: "ドル", note: "入力 / 出力、100万トークンあたり" }
sources:
  - title: "SD Times「Anthropic introduces Claude Fable 5.2, Mythos 5.2」"
    url: "https://sdtimes.com/ai/anthropic-introduces-claude-fable-5-2-mythos-5-2/"
    date: "2026-11-09"
    kind: secondary
  - title: "9to5Mac「Anthropic upgrades Claude with new Fable 5.2 model」"
    url: "https://9to5mac.com/2026/11/09/anthropic-upgrades-claude-with-new-fable-5-2-model-details-here/"
    date: "2026-11-09"
    kind: secondary
  - title: "tbreak「Claude Fable 5.2 and Mythos 5.2 launch」"
    url: "https://tbreak.com/claude-fable-5-2-mythos-5-2-launch/"
    date: "2026-11"
    kind: secondary
---

## 何が起きたか

Anthropic は2026年11月9日、Claude Fable 5.2 と Claude Mythos 5.2 を公開しました。両者は同じモデルを土台にしており、Fable は安全対策を加えた一般向け、Mythos は審査を通った組織向けです。Fable は6月の初登場、9月の 5.1 に続く2度目の更新にあたります。

コーディング・推論・画像理解が改善し、出力は Fable 5.1 より最大30%速くなったとされています。API 価格は100万トークンあたり入力8ドル・出力40ドルに下がりました。

## 位置づけ

Anthropic 自身は、多くのコーディングや知的作業ではまず Opus 5.5 から始めることを勧めており、Fable は規模が大きく曖昧さのある技術課題向けという整理です。同社は、自社の中核コードベースに取り込まれる変更の9割超を、人の指示のもとで Claude が書いているとも述べています。

## 読むときの注意

評価値は Anthropic が公表したもので、記事執筆時点では第三者による検証結果は確認できていません。

> **このサイトの見解**
>
> - 日常の実装は Opus 5.5、長時間・大規模な作業は Fable、という使い分けを前提に費用を見積もる
