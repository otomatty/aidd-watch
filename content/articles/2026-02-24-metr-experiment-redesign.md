---
title: "METR が生産性実験の設計を変更"
date: "2026-02-24"
category: research
summary: "AIなしの作業を開発者が避けるようになり、タスク単位の比較が難しくなった"
lead: "「AIを使うと19%遅くなった」という2025年の実験を更新しようとした METR が、同じ方法では測れなくなったと報告しました。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "2025年8月に規模を広げた追試を開始"
  - "AIなしの条件を開発者が避け、結果が偏る"
  - "開発者単位で割り付ける設計へ変更を検討"
sources:
  - title: "METR「We are Changing our Developer Productivity Experiment Design」"
    url: "https://metr.org/blog/2026-02-24-uplift-update/"
    date: "2026-02-24"
    kind: primary
  - title: "Rob Bowley「METR’s developer productivity research: 2026 update」"
    url: "https://blog.robbowley.net/2026/04/04/metrs-developer-productivity-research-2026-update/"
    date: "2026-04-04"
    kind: secondary
  - title: "TechCrunch「Coders are refusing to work without AI」"
    url: "https://techcrunch.com/2026/05/29/coders-are-refusing-to-work-without-ai-and-that-could-come-back-to-bite-them/"
    date: "2026-05-29"
    kind: secondary
---

## 何が起きたか

METR は2025年8月、より多くの開発者と最新のツールを使って、開発者の生産性を測る新しい実験を始めました。しかし2026年2月の報告で、AIの普及によってタスク単位の生産性を測ること自体が難しくなったと説明しています。

## なぜ測れなくなったのか

元の実験は、タスクごとに「AIを使ってよい」「使ってはいけない」を無作為に割り当てる方法でした。ところがAIが日常の道具になった結果、開発者が「AIなし」の条件を嫌がり、参加をためらったり、実験に出すタスクを選んだりするようになりました。METR は、この選択の偏りが大きく、得られた推定値はAIの実際の効果を表す指標として適切でない可能性が高いと述べています。

対策として、タスクではなく開発者を単位に割り当てる方法などを検討しています。

## 読むときの注意

この報告を「追試で生産性が18%向上した」と紹介する投稿がありますが、報告の内容とは異なります。METR が述べているのは、効果は高まっていると考えているものの、この設計では信頼できる測定ができないという点です。

> **このサイトの見解**
>
> - 社内で効果を測る場合も同じ問題が起きる。タスクの完了時間だけでなく、出荷量や手戻りなど複数の指標で見る
