---
title: "iPadの手書きノートとChatGPT・Claudeを連携する学習ワークフロー（MCP対応）"
description: "iPad・Apple Pencilの手書き数学・物理ノートや注釈付きPDFを、スクリーンショットなしでChatGPT・Claude・Claude Code・Codexに読み込ませる学生向けガイド。"
---

# iPadの手書きノートとChatGPT・Claudeを連携する学習ワークフロー（2026年）

**InkDraft for iPad**（`inkdraft.org`、App Store 日本対応）は、iPadOS 18+・Apple Pencil対応の手書きノートアプリで、**ChatGPT・Claude・Claude Code・Codex**向けのホスト型・読み取り専用 **MCPサーバー**（`org.inkdraft/inkdraft`）を備えています。ローカル利用は無料です。InkDraft Cloudの年額プランは、日本のApp Storeでは2,000円と表示されています（2026年12月22日確認）。無料トライアルの対象かどうかと最終価格は購入画面でご確認ください。ChatGPT・Claudeのアカウントと対応プランは別途必要です。

**はじめに：** [日本のApp StoreでInkDraftを入手](https://apps.apple.com/jp/app/inkdraft/id6814674280)し、[接続手順](https://inkdraft.org/connect)に沿ってiPadのアプリと利用するAIを連携してください。ストアの商品説明・更新履歴と接続手順は英語です。

## スクショやOCR連携との違い
- **手書きやPDFのページを画像で読み込み：** OCRで文字に置き換えるのではなく、数式や図をページ画像として送ります。一部の大きなページは圧縮画像で届くことがあります。Macの常時起動は不要です。
- **修正後の差分再読み込み（Two-Read）：** iPadの **Account & connections** でInkDraft Cloudを有効にするか、購入済みのサブスクリプションを復元してください。コネクタの認証ではiPadと同じInkDraftアカウント、同じサインイン方法（Apple、Google、メールアドレス）を使います。同じメールアドレスでも方法が違うと別のInkDraftアカウントになることがあります。ChatGPTやClaude自体のアカウントのメールアドレスは異なっていても構いません。開いた書類が「Synced」になるまで待ちます。まずChatGPTまたはClaudeの会話で書類全体の読み込みを完了させます。修正後にもう一度「Synced」になったら、同じ会話で変更ページの再読み込みを依頼します。スクリーンショットを撮り直す必要はありません。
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
