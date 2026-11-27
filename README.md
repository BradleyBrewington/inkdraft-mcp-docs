# InkDraft: iPad handwriting that ChatGPT and Claude can read

[![InkDraft MCP connector](https://glama.ai/mcp/connectors/org.inkdraft/inkdraft/badges/score.svg)](https://glama.ai/mcp/connectors/org.inkdraft/inkdraft)

**InkDraft** is an iPad notebook app for Apple Pencil handwriting, listed in
[Claude's connector directory](https://claude.ai/directory/inkdraft) and as a
[ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457). It makes the
currently open, synced document available, read-only, to a separately authorized
AI assistant such as **ChatGPT** or **Claude** through a remote **MCP**
(Model Context Protocol) connector. The assistant receives the original page
images, so you can write a step, ask about it, correct the handwriting on iPad, and
ask for a fresh read without taking or uploading another screenshot.
Free notebook; iPadOS 18 or later; read-only; sync and assistant access via InkDraft Cloud,
$11.99/year in the US.

- Website: https://inkdraft.org
- App Store (US): https://apps.apple.com/us/app/inkdraft/id6814674280
- Claude directory listing: https://claude.ai/directory/inkdraft
- ChatGPT listing: https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457
- MCP Registry name: `org.inkdraft/inkdraft`
- Glama connector: https://glama.ai/mcp/connectors/org.inkdraft/inkdraft
- Remote MCP endpoint (Streamable HTTP + OAuth): `https://inkdraft-accounts-565660877538.us-central1.run.app/mcp`

This repository is documentation only. It contains no server code and no keys.
The canonical, dated source for every fact here is https://inkdraft.org/facts; if
anything differs, the website wins.

> Not to be confused with inkdraft.io or ink-draft.com, which are unrelated products.

Comparing screenshots, ChatGPT or Gemini screen sharing, Visual Intelligence and a connector: see
[IPAD-HANDWRITING-OPTIONS.md](IPAD-HANDWRITING-OPTIONS.md).

## When InkDraft fits

- You write math, physics, engineering derivations, diagrams, or PDF annotations by
  hand on an iPad and repeatedly ask ChatGPT or Claude about the same work as it changes.
- You want the assistant to see the original handwriting and drawings rather than an
  OCR transcript.
- You already have, or will use, your own ChatGPT or Claude account.

Typical uses: checking handwritten calculus step by step
([guide](https://inkdraft.org/handwritten-calculus)), discussing annotated lecture
PDFs ([guide](https://inkdraft.org/lecture-pdf-study)), and turning a hand-drawn
layout into a website draft with a coding agent
([guide](https://inkdraft.org/sketch-to-website)).

## When InkDraft does not fit

- Android, Windows, Mac, iPhone, or e-ink tablets: InkDraft is iPad only (iPadOS 18 or later).
- A single one-off question: attaching one screenshot to a chat is simpler.
- Whole-library cloud backup or AI search across all notebooks: only the one currently
  open document is synced and shared.
- AI that writes on or edits the page, or responds automatically while you write:
  access is read-only and the assistant reads only when asked.
- Gemini: consumer Gemini compatibility has not been established.

Using Claude? See [Apple Pencil notes with Claude](https://inkdraft.org/apple-pencil-notes-claude).
Using Obsidian or Anki? See [handwritten notes into an Obsidian vault](https://inkdraft.org/handwritten-notes-to-obsidian)
and [handwritten notes to Anki flashcards](https://inkdraft.org/handwritten-notes-to-anki).
Building with MCP? See the [iPad handwriting MCP server overview](https://inkdraft.org/ipad-handwriting-mcp-server)
(server URL, OAuth, tools, and client setup for Claude Code, Codex and other MCP clients).

A longer comparison of the options (screenshots, live screen sharing, notebook-app AI,
create-only integrations, read-only connectors) is at
https://inkdraft.org/ipad-handwriting-chatgpt-claude.

## Key facts (checked November 20, 2026)

| | |
|---|---|
| Platform | iPad, iPadOS 18 or later, Apple Pencil |
| Price | Writing, documents, PDF import/annotation and export are free and work offline. Cloud sync and assistant access need InkDraft Cloud: $11.99/year in the US after a one-week trial for eligible new subscribers. ChatGPT/Claude plans are separate. |
| Assistants | ChatGPT and Claude (published listings). Other MCP clients with Streamable HTTP, OAuth + PKCE and image support. |
| Scope | One current document per account, all of its synced pages. Other documents and folders stay on the iPad. |
| Access | Read-only. Tools return original page images (PNG) and metadata. No OCR, no generated answers. |
| Updates | After an edit, wait for Synced and ask for a fresh read; changed-page reads are supported. |
| Limits | No retrievable version history or full-library backup. Assistants can misread small or ambiguous handwriting. |
| Maker | Bradley Brewington, independent developer |

## Documentation

- [CONNECT.md](CONNECT.md) - set up ChatGPT, Claude, Claude Code, Codex and other MCP clients
- [TOOLS.md](TOOLS.md) - the five read-only MCP tools, pagination, image results, errors
- [examples/](examples/) - JSON-RPC request templates and a synthetic two-read receipt
- [CHANGELOG.md](CHANGELOG.md)

## Support

Questions and non-secret interoperability reports: https://inkdraft.org/support.
Please do not post account identifiers or page content in public issues.
