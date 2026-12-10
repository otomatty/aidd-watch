---
title: "NBER「書く vs 出荷」: コードは増えたが、リリースの伸びは小さい"
date: "2026-05"
category: research
summary: "GitHub 開発者10万人超を分析。コーディング活動は最大+180%、リリース数は+30%"
lead: "AIコーディングツールの効果を3世代にわたって追った大規模な研究です。書く量は大きく増えた一方、完成したソフトウェアとして出荷される量の伸びは限られていました。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "コーディング活動は3世代累積で最大+180%"
  - "リリース数の伸びは+30%"
  - "後工程の人手が律速になっている"
stats:
  - { label: "コーディング活動", value: "+180", unit: "%", note: "3世代のツールの累積効果" }
  - { label: "リリース数", value: "+30", unit: "%", note: "プロジェクト数は+50%" }
  - { label: "分析対象", value: "10", unit: "万人超", note: "GitHub 上の開発者" }
chart:
  title: "ツールの世代ごとの累積効果"
  rows:
    - { label: "補完ツール", value: 40, display: "+40%" }
    - { label: "+ 同期エージェント", value: 140, display: "+140%" }
    - { label: "+ 非同期エージェント", value: 180, display: "+180%" }
  note: "コーディング活動量の増加率。出典の解説記事に基づく。"
sources:
  - title: "NBER Working Paper 35275「Writing Code vs. Shipping Code」"
    url: "https://nber.org/papers/w35275"
    date: "2026-05"
    kind: primary
  - title: "MIT Sloan による解説"
    url: "https://mitsloan.mit.edu/node/52475"
    date: "2026-09-02"
    kind: secondary
  - title: "Knowledge at Wharton による解説"
    url: "https://knowledge.wharton.upenn.edu/article/ai-is-producing-more-software-why-isnt-it-being-used/"
    date: "2026"
    kind: secondary
---

## 何を調べた研究か

GitHub 上の10万人を超える開発者について、AIの利用記録と活動データを突き合わせ、導入の前後を比較した研究です。ツールを3つの世代に分けています。入力中にコードを提案する補完ツール、開発者と並んでコードを書き換える同期エージェント、任された作業を自律的に進める非同期エージェントです。

## 何が分かったか

コーディング活動は世代を追うごとに大きく伸び、3世代の累積で最大180%増えました。一方、出荷に近い指標では、プロジェクト数が50%増、実際のリリース数が30%増にとどまります。AI導入後はアプリストアへの公開数も増えましたが、ダウンロード数やレビュー数に対応する伸びは見られませんでした。

研究者らは、コードを書く工程の後に残る人手の作業が全体の速度を決めていると説明しています。

## 読むときの注意

実験ではなく観測データの分析です。また、非同期エージェントは仕組み上リリースを直接行えないため、リリースへの効果は算出されていません。

> **このサイトの見解**
>
> - 生産性の目標を「書いた量」ではなく「出荷できた量」で置く
> - レビュー、テスト、リリース作業のどこが詰まっているかを先に測る
