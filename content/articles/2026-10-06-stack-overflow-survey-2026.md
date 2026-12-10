---
title: "Stack Overflow 2026年調査: 利用は広がり、信頼は条件付き"
date: "2026-10-06"
category: research
summary: "コーディングエージェントの利用は66%。重要な判断でAI出力を信頼するのは6.6%"
lead: "開発者を対象とした年次調査の2026年版が公開されました。AIの利用は日常になりましたが、出力をそのまま信じる人は少数にとどまります。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "コーディングエージェントの利用は66%"
  - "重要な判断でAIを信頼するのは6.6%"
  - "78.7%が出典表示を重視"
stats:
  - { label: "コーディングエージェント利用", value: "66", unit: "%", note: "汎用チャットは63%" }
  - { label: "重要な判断で信頼", value: "6.6", unit: "%", note: "検証しやすければ約半数が信頼" }
  - { label: "AIを使っていない", value: "17.2", unit: "%", note: "" }
chart:
  title: "AIツール利用率の推移"
  rows:
    - { label: "2023年", value: 44, display: "44%" }
    - { label: "2024年", value: 62, display: "62%" }
    - { label: "2025年", value: 79, display: "79%" }
  note: "各年の Stack Overflow 調査で「AIツールを使っている」と答えた割合。"
sources:
  - title: "Stack Overflow Blog「The results of the 2026 Developer Survey are here」"
    url: "https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/"
    date: "2026-10-06"
    kind: primary
  - title: "Stack Overflow Blog「Getting ready for 2026 results」"
    url: "https://stackoverflow.blog/2026/09/30/getting-ready-for-2026-results-a-look-back-on-developer-survey-findings/"
    date: "2026-09-30"
    kind: primary
  - title: "DEVOPSdigest「Developers Positive About AI - but Trust Remains Conditional」"
    url: "https://devopsdigest.com/developers-positive-about-ai-trust-remains-conditional"
    date: "2026-10"
    kind: secondary
---

## 何が分かったか

回答者の66%がコーディングアシスタントやエージェントを、63%が汎用のチャットAIを使っています。自動化されたエージェントのワークフローを使う人は26.2%で、AIツールを使っていないのは17.2%でした。コーディングアシスタントの利用者のうち73%は毎日使い、毎日使う人の約3割は1日4時間以上使っています。

## 信頼は「検証できるなら」

職場でのAIを好意的に見る人は約6割いますが、信頼には条件が付きます。出力を簡単に検証できるなら信頼するという人が半数近くいる一方、重要な判断で信頼すると答えたのは6.6%でした。78.7%は、AIが生成したコードや回答を評価するうえで出典の表示を重視しています。

## モデルとコスト

利用率は Anthropic が75%、OpenAI が74%でほぼ並びますが、来年も使いたいという回答は Anthropic が49%、OpenAI が32%と差が開きました。AIの利用増に伴い、トークンの費用を気にする開発者と企業が増え、モデルの使い分けや利用上限といった対策が広がっています。

> **このサイトの見解**
>
> - 「検証のしやすさ」が信頼の前提。レビューとテストの仕組みをAI導入とセットで整える
> - 費用管理(モデルの使い分け、上限設定)は導入初期から設計に入れる
