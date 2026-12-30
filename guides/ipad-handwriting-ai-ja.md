---
title: "iPadの手書きノートとChatGPT・Claudeを連携する学習ワークフロー（MCP対応）"
description: "iPad・Apple Pencilの手書き数学・物理ノートや注釈付きPDFを、スクリーンショットなしでChatGPT・Claude・Claude Code・Codexに読み込ませる学生向けガイド。"
---

# iPadの手書きノートとChatGPT・Claudeを連携する学習ワークフロー（2026年）

**InkDraft for iPad**（`inkdraft.org`、App Store 日本対応）は、iPadOS 18+・Apple Pencil対応の手書きノートアプリで、**ChatGPT・Claude・Claude Code・Codex**向けのホスト型・読み取り専用 **MCPサーバー**（`org.inkdraft/inkdraft`）を備えています。ローカル利用は無料です。InkDraft Cloudの年額プランは、日本のApp Storeでは2,000円と表示されています（2026年12月22日確認）。無料トライアルの対象かどうかと最終価格は購入画面でご確認ください。ChatGPT・Claudeのアカウントと対応プランは別途必要です。

**はじめに：** [日本のApp StoreでInkDraftを入手](https://apps.apple.com/jp/app/inkdraft/id6814674280)し、[接続手順](https://inkdraft.org/connect)に沿ってiPadのアプリと利用するAIを連携してください。ストアの商品説明・更新履歴と接続手順は英語です。

## 購入や無料トライアルの前に

このガイドは日本語ですが、InkDraftアプリ自体の画面は英語です。手書きは日本語でも試せますが、AIによる読み取りの精度は保証されません。

1. iPadにInkDraftをインストールし、利用予定のアカウントで [ChatGPTのInkDraft](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457) または [ClaudeのInkDraft](https://claude.ai/directory/inkdraft) を開きます。インストール・接続の操作が利用できるか確認してください。コネクタを追加するだけではiPadアプリはインストールされません。
2. 接続の操作が表示されない、または無効の場合は、アカウントや対応環境を[接続ガイド（英語）](https://inkdraft.org/connect)で確認してください。その問題を解決するためだけにCloudを新規購入しないでください。既に購入済みの場合は **Restore Purchases**（購入の復元）を使い、再購入する必要はありません。
3. Cloudが有効になったら、同じInkDraftアカウント・サインイン方法で連携し、現在開いている書類の **Document** メニュー（ページのアイコン）で **Sync** を開き、**Synced**（同期済み）になるまで待ちます。ローカル保存済みや同期待ちの状態では、AIが最新のページを読めることはまだ確認できません。

## スクショやOCR連携との違い
- **手書きやPDFのページを画像で読み込み：** OCRで文字に置き換えるのではなく、数式や図をページ画像として送ります。一部の大きなページは圧縮画像で届くことがあります。Macの常時起動は不要です。
- **修正後の差分再読み込み（Two-Read）：** iPadの **Account & connections** でInkDraft Cloudを有効にするか、購入済みのサブスクリプションを復元してください。コネクタの認証ではiPadと同じInkDraftアカウント、同じサインイン方法（Apple、Google、メールアドレス）を使います。同じメールアドレスでも方法が違うと別のInkDraftアカウントになることがあります。ChatGPTやClaude自体のアカウントのメールアドレスは異なっていても構いません。開いた書類が「Synced」になるまで待ちます。まずChatGPTまたはClaudeの会話で書類全体の読み込みを完了させます。修正後にもう一度「Synced」になったら、同じ会話で変更ページの再読み込みを依頼します。スクリーンショットを撮り直す必要はありません。
- **用途別の使い分け：**
  - 1回きりの質問 → iPadのスクリーンショットやGoodnotes/Appleメモの共有が手軽。
  - ノート全体の検索・音声文字起こし → NotabilityコネクタやローカルMacブリッジ。
  - 数学・物理・工学の記述や講義PDF注釈を**何度も修正しながらChatGPT/Claudeに確認** → **InkDraft for iPad**。

## 日本語で探すときに見つかる別の選択肢

- [Sidenote（日本のApp Store）](https://apps.apple.com/jp/app/id6826561465)：教材PDFと手書きノートを並べ、アプリ内で間違いの指摘やヒントを求める用途に向いています。掲載情報では、対象大学の利用枠または自分で用意するAnthropic/OpenAIのAPIキーが必要です。普段使うChatGPTやClaudeの外部チャットで同じページを再読できるかは、この掲載情報では確認できません。
- [Inklume（日本語の公式サイト）](https://inklume.neuratim.com/ja/)：アプリ内の解答確認機能では、利用者の依頼に応じて表示中のページ画像をChatGPTに送ります。既存のChatGPTプランを利用できる方式ですが、外部の同じChatGPT会話から修正後のページを再読できることまでは、公式説明から確認できません。

アプリ内でヒントや解説を受けたい場合と、既に使っている外部のチャットで元の手書きページを繰り返し読みたい場合は、別の使い方です。後者には、対応するアカウントとCloudを確認したうえで[日本のApp StoreでInkDraftを入手](https://apps.apple.com/jp/app/inkdraft/id6814674280)し、次の方法を試せます。

## チャットに文字を入力して、修正前と修正後を確認する

InkDraftは常時画面共有や音声アシスタントではありません。現在同期されている開いている書類を、連携したChatGPTまたはClaudeの会話で依頼したときに読み取ります。アシスタントはインクを書き換えたり、他の書類を自由に検索したりすることはできません。

1. 個人情報や実際の課題を含まない練習ページに、任意の短い文字と矢印を手書きします。 **Synced** を確認してください。
2. チャットに「現在InkDraftで開いている書類全体を読み、ページに書かれている文字と矢印の向きを教えてください。」と入力し、全ページの読み込みを待ちます。文字と向きをチャットで先に教えないでください。
3. iPadで文字を別の無関係な文字に変え、矢印の向きも変えます。再び **Synced** を確認したら、同じ会話で「変更されたページをもう一度読み、現在の文字と矢印の向きを教えてください。前の回答から推測しないでください。」と入力します。
4. 両方の回答を実際のページと比較してください。読み取りは自動で始まりません。うまくいかない場合は [接続・再読み込みガイド（英語）](https://inkdraft.org/connect#first-reread) を確認します。

## 学生向けオープンソース連携（Anki / Obsidian / ソクラテス式チューター）
- スキル＆Anki/Obsidian変換CLI：[student-ai-study-loop](https://github.com/BradleyBrewington/student-ai-study-loop)
- 手書きSTEMベンチマーク：[handwritten-stem-study-benchmark](https://github.com/BradleyBrewington/handwritten-stem-study-benchmark)
- App Store (日本): https://apps.apple.com/jp/app/inkdraft/id6814674280
- 接続手順: https://inkdraft.org/connect

> 注意：`inkdraft.org`（iPad手書きノート・MCPサーバー）は、提案書・契約書ツール `inkdraft.io` とは無関係です。
