---
title: "MCP(Model Context Protocol)"
date: "2024-11-25"
category: method
summary: "AIと外部ツール・データをつなぐ共通規格を Anthropic が公開"
lead: "AIを社内のデータや開発ツールにつなぐたびに個別の実装が必要になる。この問題に対して、共通の接続規格が公開されました。"
status: confirmed
checked: "2026-12-10"
keyPoints:
  - "AIとデータ源をつなぐ共通の公開規格"
  - "仕様・SDK・サーバー実装をオープンソースで公開"
  - "開発ツール各社が早期に対応"
sources:
  - title: "Anthropic「Introducing the Model Context Protocol」"
    url: "https://www.anthropic.com/news/model-context-protocol"
    date: "2024-11-25"
    kind: primary
  - title: "TechCrunch「Anthropic proposes a way to connect data to AI chatbots」"
    url: "https://techcrunch.com/2024/11/25/anthropic-proposes-a-way-to-connect-data-to-ai-chatbots/"
    date: "2024-11-25"
    kind: secondary
  - title: "InfoWorld「Anthropic introduces the Model Context Protocol」"
    url: "https://www.infoworld.com/article/3613143/anthropic-launches-model-context-protocol-to-connect-ai-with-data-sources.html"
    date: "2024-11-26"
    kind: secondary
---

## どんな規格か

Model Context Protocol(MCP)は、AIアシスタントと、データのある場所(コンテンツの保管先、業務ツール、開発環境など)を接続するための公開規格です。Anthropic が2024年11月25日にオープンソースとして公開しました。自社のモデル専用ではなく、どのAIシステムでも使えます。

データを公開する側が「MCPサーバー」を、利用する側のアプリが「MCPクライアント」を実装し、両者が共通の手順でやり取りします。

## 公開されたもの

- 規格の仕様と SDK
- Claude のデスクトップアプリでのローカルMCPサーバー対応
- MCPサーバーのオープンソース実装集(Google Drive、Slack、GitHub、Git、Postgres など)

## 背景

Anthropic は、モデルの能力が上がっても、データから切り離されていることが制約になっていると説明しました。新しいデータ源のたびに個別の実装が必要で、つながったシステムを広げにくい、という課題です。公開時点で Block や Apollo が導入し、Zed、Replit、Codeium、Sourcegraph といった開発ツールも対応を進めていました。

> **このサイトの見解**
>
> - 社内の資料や課題管理をエージェントにつなぐ際は、まずMCPでの接続を検討する。ツールを替えても接続を使い回せる
