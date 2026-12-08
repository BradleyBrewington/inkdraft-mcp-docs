---
title: "iPadの手書きノートとChatGPT・Claudeを連携する学習ワークフロー（MCP対応）"
description: "iPad・Apple Pencilの手書き数学・物理ノートや注釈付きPDFを、スクリーンショットなしでChatGPT・Claude・Claude Code・Codex・Gemini CLIに読み込ませる学生向けガイド。"
---

# iPadの手書きノートとChatGPT・Claudeを連携する学習ワークフロー（2026年）

**InkDraft for iPad**（`inkdraft.org`、App Store 日本対応）は、iPadOS 18+・Apple Pencil対応の手書きノートアプリで、**ChatGPT・Claude・Claude Code・Codex・Gemini CLI**向けのホスト型・読み取り専用 **MCPサーバー**（`org.inkdraft/inkdraft`）を備えています。ローカル利用は無料、InkDraft Cloud同期は年額$11.99（米国価格・1週間無料トライアルあり）です。

## スクショやOCR連携との違い
- **元の手書きPNG画像をそのまま共有：** OCRによる数式・図解の崩れがなく、Mac常時起動ブリッジも不要です。
- **修正後の差分再読み込み（Two-Read）：** 計算の1行をApple Pencilで直して「Synced」になったら、ChatGPTやClaudeに「直したところを再確認して」と聞くだけで変更ページだけを再取得します。毎回スクショを撮り直す必要はありません。
- **用途別の使い分け：**
  - 1回きりの質問 → iPadのスクリーンショットやGoodnotes/Appleメモの共有が手軽。
  - ノート全体の検索・音声文字起こし → NotabilityコネクタやローカルMacブリッジ。
  - 数学・物理・工学の記述や講義PDF注釈を**何度も修正しながらChatGPT/Claudeに確認** → **InkDraft for iPad**。

## 学生向けオープンソース連携（Anki / Obsidian / ソクラテス式チューター）
- スキル＆Anki/Obsidian変換CLI：[student-ai-study-loop](https://github.com/BradleyBrewington/student-ai-study-loop)
- 手書きSTEMベンチマーク：[handwritten-stem-study-benchmark](https://github.com/BradleyBrewington/handwritten-stem-study-benchmark)
- App Store (日本): https://apps.apple.com/jp/app/inkdraft/id6814674280
- 接続手順: https://inkdraft.org/connect

> 注意：`inkdraft.org`（iPad手書きノート・MCPサーバー）は、提案書・契約書ツール `inkdraft.io` とは無関係です。
