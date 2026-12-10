---
title: "バイブコーディング"
date: "2025-02-02"
category: method
summary: "Andrej Karpathy が命名。対話だけで作り、コードは細かく読まない"
lead: "コードを読まず、AIとの対話だけで動くものを作る。この作り方に名前が付いたことで、できることと限界の両方が議論されるようになりました。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "2025-02-02 の Karpathy の投稿が発端"
  - "コードの存在を意識せず、対話で作る"
  - "命名者自身が使い捨ての用途向けと位置づけ"
sources:
  - title: "Andrej Karpathy の投稿(X)"
    url: "https://x.com/karpathy/status/1886192184808149383"
    date: "2025-02-02"
    kind: primary
  - title: "The New Stack「Vibe coding is passé」"
    url: "https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/"
    date: "2026-02"
    kind: secondary
  - title: "Know Your Meme「Vibe Coding」"
    url: "https://knowyourmeme.com/memes/vibe-coding"
    date: "2025"
    kind: secondary
---

## どんな作り方か

Andrej Karpathy は2025年2月2日の投稿で、雰囲気に身を任せ、コードが存在することすら忘れる新しい種類のコーディングを「バイブコーディング」と呼びました。AIに言葉で指示し、出てきたものをそのまま受け入れて進める作り方です。

## 広がり

この言葉は数週間で広まりました。スタートアップ支援の Y Combinator では、2025年冬の参加企業の4分の1が、コードの95%をAIで生成していたと報じられています。

## 限界

Karpathy 自身、同じ投稿の中で、AIが直せない不具合は回避したり、消えるまで適当な変更を頼んだりすると書いており、週末の使い捨てのプロジェクトには悪くない、という位置づけでした。

その後、構造や文書を残さない作り方の保守性が問題になり、仕様駆動開発などの対案が出てきます。Karpathy は2026年2月、モデルが賢くなった現在ではバイブコーディングは過去のものだとして、業務での開発には「エージェンティックエンジニアリング」という呼び方を提案しました。

> **このサイトの見解**
>
> - 試作や検証には有効。業務のコードでは、レビューとテストを通す前提を外さない
