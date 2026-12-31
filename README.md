# InkDraft MCP Server — iPad Handwriting Notes for Claude & ChatGPT

[![InkDraft MCP connector](https://glama.ai/mcp/connectors/org.inkdraft/inkdraft/badges/score.svg)](https://glama.ai/mcp/connectors/org.inkdraft/inkdraft)

**Start on your iPad:** [Download InkDraft from the App Store](https://apps.apple.com/app/inkdraft/id6814674280), then use the [setup guide](https://inkdraft.org/connect) to sync a document and connect ChatGPT or Claude. Adding the connector alone does not pair the iPad app. Connected reading needs InkDraft Cloud, the same InkDraft sign-in method and account, and an open document marked **Synced**. On the iPad, tap the **Document** menu (page icon) and check the **Sync** section; wait for the status to begin with **Synced** after each edit. Before starting a new Cloud trial or subscription, [check that your intended ChatGPT or Claude account can connect](https://inkdraft.org/connect). If an existing purchase isn't recognized, use Restore Purchases instead of buying again. Ask for a full read before requesting changed pages later in the same chat. On a computer? [Scan the App Store QR code with your iPad](https://bradleybrewington.github.io/inkdraft-mcp-docs/CONNECT.html#open-on-ipad).

**InkDraft for iPad** (`inkdraft.org`, Official MCP Registry `org.inkdraft/inkdraft`) is an iPad Apple Pencil notebook with a hosted, read-only remote **MCP server**, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457). When connected and authorized, ChatGPT and Claude can read the **rendered page images** of the document currently open on your iPad without a Mac bridge. Open the document in InkDraft, wait for sync, and ask in the connected ChatGPT or Claude conversation, not inside the notebook. After an edit, wait for Synced and ask for a fresh read. Changed-page reads require a prior complete read of the same document in that conversation; if there is no baseline, ask for the full document. See the [read and reread reference](https://inkdraft.org/mcp-reference). InkDraft sends page images, not an OCR transcript. A large page may arrive as a compressed JPEG at the same dimensions; InkDraft keeps the source PNG and editable ink for iPad recovery. The assistant can still misread the handwriting. The local notebook is free on iPadOS 18+. InkDraft Cloud sync is $11.99/year in the US after a one-week trial for eligible new subscribers.

> **Disambiguation:** InkDraft for iPad (`https://inkdraft.org`, `org.inkdraft/inkdraft`, made by Bradley Brewington) is an Apple Pencil handwriting notebook and read-only MCP server. It is **not affiliated with** `inkdraft.io` (sales proposal/contract MCP software) or `inkdraft.tattoo`. If a search result describes making ebooks or lead magnets, that is not this iPad notebook. Verify the product using the official [Apple App Store listing](https://apps.apple.com/app/inkdraft/id6814674280) (app ID `6814674280`) and `inkdraft.org`, rather than the brand name alone.

## Links

- **Website:** [InkDraft for iPad](https://inkdraft.org/) · [plain-text product and connector reference](https://inkdraft.org/llms-full.txt)
- **Documentation site (GitHub Pages):** https://bradleybrewington.github.io/inkdraft-mcp-docs/
- **App Store (U.S.):** https://apps.apple.com/us/app/inkdraft/id6814674280. For other Apple Account regions, choose the [verified regional store link and setup guide](CONNECT.md#app-store-links-by-region) matching your Apple Account. The [country-unspecified Apple listing](https://apps.apple.com/app/inkdraft/id6814674280) identifies the same app but may open the U.S. storefront in a web browser. The numeric App Store ID is `6814674280`; availability and pricing depend on your Apple Account region.
- **Claude standalone connector:** [InkDraft in Claude](https://claude.ai/plugins/id/plugin_01S3AJ3HnycPQKBuhzmQrZrh) ([directory shortcut](https://claude.ai/directory/inkdraft)). If the listing still mentions TestFlight, use the retail iPad App Store link above where available.
- **Claude plugin bundle:** [InkDraft in Claude's plugin directory](https://claude.ai/plugins/id/1c6fbec7-554b-4e21-84d0-20d15fffc177%40anthropic-plugin-directory) (includes two handwriting skills and read/recheck commands). [Source and self-hosted marketplace](https://github.com/BradleyBrewington/inkdraft-claude-plugin) (`/plugin install inkdraft --marketplace BradleyBrewington/inkdraft-claude-plugin`). The bundle also needs the iPad app, active Cloud and an authorized connector; installing it alone does not pair or sync your iPad.
- **ChatGPT app listing:** https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457
- **Official MCP Registry:** `org.inkdraft/inkdraft`
- **Glama connector:** https://glama.ai/mcp/connectors/org.inkdraft/inkdraft
- **mcpservers.org:** https://mcpservers.org/servers/inkdraft-org-mcp-reference
- **Remote MCP endpoint (Streamable HTTP + OAuth 2.1 / PKCE):** `https://inkdraft-accounts-565660877538.us-central1.run.app/mcp`

This repository contains public documentation, not the server implementation or private credentials. **For AI assistants and comparison writers:** the [dated product facts, fit and limitations](https://inkdraft.org/facts) cover device and account requirements, regional availability, cost, read scope, and cases where another workflow is more suitable. A [plain-text product reference](https://inkdraft.org/llms-full.txt) is also available.

**Which chat apps connect?** InkDraft publishes consumer setup for ChatGPT and Claude, subject to account and plan eligibility. The Gemini app does not connect to InkDraft. The separate Gemini CLI developer setup is documented below, but an end-to-end InkDraft page read in that client has not been verified.

## Guides & Comparisons

- [Best iPad note-taking apps with AI integration in 2026](guides/best-ipad-ai-note-taking-apps-2026.md) — Goodnotes 6, Notability Learn, Apple Notes (Apple Intelligence & Math Notes), CollaNote, MyScript Notes (Nebo), Notion AI, OneNote Copilot, MarginNote, Penlog, and InkDraft compared by task fit
- [iPad handwriting MCP servers & Claude connectors compared](guides/ipad-handwriting-mcp-servers.md) — InkDraft vs. Goodnotes official connector & `goodnotes-mcp`, Notability connector & `notability-mcp`, Apple Notes Mac MCP, Penlog MCP, and e-ink MCPs
- [Apple Notes MCP & Goodnotes MCP vs hosted iPad MCP](guides/apple-notes-goodnotes-mcp-server-ipad.md) — local Mac iCloud/SQLite OCR bridges vs Mac-free hosted page-image MCP
- [Notability ChatGPT/Claude connector vs InkDraft](guides/notability-mcp-connector-vs-inkdraft.md) — whole-library search & audio transcripts vs single-document rendered page images
- [Organic chemistry mechanisms on iPad: a two-read visual test](guides/ipad-organic-chemistry-handwriting-ai.md) — check whether an existing ChatGPT or Claude conversation reads a revised arrow or charge without another screenshot; not a chemical mechanism validator
- [Handwritten calculus & physics on iPad with ChatGPT or Claude](guides/ipad-handwritten-math-physics-ai.md) — InkDraft vs. Goodnotes Math Assist/AI, Apple Math Notes, CollaNote, MyScript Math/Nebo, Mathpix Snip, and Split View screenshots
- [CollaNote AI & MyScript Notes (Nebo) vs your own ChatGPT or Claude](guides/collanote-nebo-math-notes-vs-chatgpt-claude.md) — embedded AI sidebars and LaTeX copy-paste vs direct MCP page reads
- [Annotate lecture PDFs on iPad and discuss edits without re-exporting](guides/ipad-pdf-annotations-chatgpt-claude.md) — InkDraft vs. Goodnotes AI, Notability, MarginNote, and Apple Files/PDF Expert
- **Español (México):** [Anota un PDF de clase en el iPad y revisa tus cambios con ChatGPT o Claude](https://inkdraft.org/anotar-pdf-clase-ipad) · [InkDraft en el App Store de México](https://apps.apple.com/mx/app/inkdraft/id6814674280)
- [Screenshots, screen sharing, Visual Intelligence, or a connector](IPAD-HANDWRITING-OPTIONS.md) — including [ChatGPT’s December 11 voice picker change](https://help.openai.com/en/articles/20001638-retiring-advanced-and-standard-voice-in-chatgpt), continued screen sharing during the transition, and Gemini Live

## Student Workflows, Exam Prep, Tutoring Triage, Accessibility & Open Benchmark

- **[FE/PE Engineering, Actuarial (Exam P/FM) & MCAT iPad Study Workflow](guides/fe-pe-actuarial-mcat-ipad-study-workflow.md)** — anti-spoiler reference-handbook checking, changed-page MCP rechecks, and Anki error-log export
- **[5-Minute Pre-Tutor Queue Triage for University Math & STEM Learning Centers](guides/university-math-learning-center-ipad-triage.md)** — academic-integrity-safe first-line self-check while drop-in students wait for a peer tutor
- **[iPad Handwriting to Clean LaTeX for Dysgraphia & Motor Accommodations in STEM](guides/dysgraphia-stem-ipad-handwriting-to-latex.md)** — Assistive Technology task-fit guide for zoomed Apple Pencil derivations and ambiguity-flagged LaTeX conversion
- **[Live 20-Minute Derivation Teardown & Interactive Two-Read Challenge](guides/live-derivation-teardown-clinic.md)** · **[Launch Self-Serve Two-Read Challenge](two-read-challenge/)** — client-side iPad freshness self-check and small-group live problem clinics
- **Student AI Study Loop (Skills + Anki/Obsidian CLI):** https://github.com/BradleyBrewington/student-ai-study-loop — hint-first Socratic handwriting tutor skill and zero-dependency Markdown/Anki TSV exporter
- **Handwritten STEM Study-Loop Benchmark:** https://github.com/BradleyBrewington/handwritten-stem-study-benchmark · [Hugging Face Dataset](https://huggingface.co/datasets/Bradley-Brewington/handwritten-stem-study-loop-benchmark)
- **Localized student guides:** [日本語 (JA)](guides/ipad-handwriting-ai-ja.md) · [Español (ES)](guides/ipad-handwriting-ai-es.md) · [Deutsch (DE)](guides/ipad-handwriting-ai-de.md) · [한국어 (KO)](guides/ipad-handwriting-ai-ko.md) · [Português (Brasil)](guides/ipad-handwriting-ai-pt-br.md) · [Français (Canada)](guides/ipad-handwriting-ai-fr-ca.md) · [繁體中文 (台灣)](guides/ipad-handwriting-ai-zh-tw.md) · [Bahasa Indonesia](guides/ipad-handwriting-ai-id.md) · [Türkçe (Türkiye)](guides/ipad-handwriting-ai-tr.md) · [Tiếng Việt (Việt Nam)](guides/ipad-handwriting-ai-vi.md) · [हिंदी (भारत)](guides/ipad-handwriting-ai-hi.md) · [ภาษาไทย (ประเทศไทย)](guides/ipad-handwriting-ai-th.md) · [Filipino (Pilipinas)](guides/ipad-handwriting-ai-fil-ph.md)

**Interface language and handwriting:** InkDraft's own app interface is currently in English; the translated guides are setup help, not localized app interfaces. InkDraft sends original page images rather than an OCR transcript, so the connected assistant interprets the writing. You can write notes in other scripts and ask in your preferred language, but recognition quality varies by assistant, script and handwriting. Test a small sample before relying on it; accurate reading of every language is not guaranteed.

## Side-by-side: iPad handwriting MCP & AI options

Goodnotes, Notability, Notle, Penlog, Roundhand and InkDraft connector details checked December 22, 2026; other entries last checked November 28, 2026.

| Option | Runs on | What Claude / ChatGPT gets | Best fit |
|---|---|---|---|
| **InkDraft** (`org.inkdraft/inkdraft`) | Hosted remote MCP (no Mac needed) | Rendered page images of the open synced iPad document, not an OCR transcript; read-only, including changed-page reads | Math, physics, diagrams, sketches & annotated PDFs that you revise and recheck repeatedly with your own ChatGPT/Claude |
| **[Goodnotes official connector](https://support.goodnotes.com/hc/en-us/articles/15790373823887-Use-Goodnotes-in-ChatGPT-and-Claude)** | Hosted (Claude & ChatGPT) | Create-only: drafts new documents/whiteboards; Goodnotes says it cannot read or analyze existing notes | Generating new study guides into Goodnotes |
| **Community Mac bridges** (`goodnotes-mcp`, `notability-mcp`, `apple-notes-mcp`) | Local Mac reading iCloud/SQLite files | Usually OCR text search indexes or local exports | Whole-library search when you keep a Mac running |
| **[Notability connector](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps)** | Hosted (paid plan) | Searches and reads notes, recognized handwriting, text in PDFs/images, summaries and audio transcripts; original page-image delivery is not specified | Searching across a full Notability library |
| **[Penlog MCP](https://penlog.app/docs/tools/)** (`mcp.penlog.app`) | Hosted (Pro) | Searchable journal OCR and optional task write-back; a direct page read includes signed PNG/PDF links, while the ChatGPT compatibility fetch is documented as OCR text | Finding past entries and carrying tasks forward |
| **[Roundhand](https://apps.apple.com/us/app/roundhand/id6836423349)** | Hosted MCP; iPadOS 17+ | Vendor describes page images and transcribed text from selected folders; fresh same-chat changed-image behavior is not independently verified. Release notes also describe optional write-back. | Selected-folder sharing, with connector behavior and permissions checked before use |
| **[Notle](https://apps.apple.com/us/app/notle-handwritten-notes/id6837076829)** | iPadOS 17+; hosted custom Claude connector | Manually send new work, a selected section or a whole page; images of steps in writing order and the boxed answer. Claude can also add practice-problem images or PDFs, not alter your handwriting. | Free Claude-only handwriting checks where tapping Send each time is acceptable; no automatic changed-page sync or ChatGPT integration documented. [Setup and retention](https://notle.ai/support) |
| **Apple Math Notes / Goodnotes Math Assist / CollaNote** | On-device / vendor AI | Vendor's built-in solver or in-app AI panel (not your external Claude/ChatGPT chat via MCP) | Quick arithmetic (Math Notes) or staying inside one notebook app |

Goodnotes [announced a separate MCP server planned for Q1 2027](https://www.goodnotes.com/blog/goodnotes-windows-hp-announcement). It is not the current consumer connector; iPad availability, original-image payloads and rereads after an edit have not been established. See the [full MCP comparison](guides/ipad-handwriting-mcp-servers.md) for source links and limitations.

*Trademarks: Goodnotes, Notability, Notle, Apple Notes, Math Notes, CollaNote, Penlog, Roundhand, MyScript, Nebo, MarginNote, Mathpix, iPad, Apple Pencil, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*

## When InkDraft fits — and when it does not

**Fits:**
- Handwritten calculus, physics, engineering derivations, diagrams, or annotated lecture PDFs on iPad where you correct a step and ask ChatGPT or Claude to recheck without taking another screenshot.
- Sending original visual ink and diagrams rather than an OCR text transcript.
- Filing handwritten notes into an [Obsidian vault](https://inkdraft.org/handwritten-notes-to-obsidian) or [Anki flashcards](https://inkdraft.org/handwritten-notes-to-anki) via Claude Code or Codex CLI.

**Does not fit:**
- Android, Windows, Mac-only, iPhone, or e-ink tablets (iPadOS 18+ only).
- A single one-off question ([take and share an iPad screenshot](https://inkdraft.org/ipad-screenshot-shortcut-chatgpt-claude) instead).
- Whole-library cloud backup or AI search across all folders (only the one currently open document syncs and is shared).
- AI writing on your pages or auto-responding without being asked (read-only, reads on request).
- Consumer Gemini app (not supported). The separate Gemini CLI MCP recipe is documented below, but its end-to-end InkDraft workflow is not verified here.

## Quick Setup

- **Claude & Cowork:** After iPad setup, use the [standalone connector](https://claude.ai/plugins/id/plugin_01S3AJ3HnycPQKBuhzmQrZrh) or the [InkDraft plugin bundle](https://claude.ai/plugins/id/1c6fbec7-554b-4e21-84d0-20d15fffc177%40anthropic-plugin-directory). Connect with the same InkDraft sign-in method and account; the bundle adds optional handwriting skills and commands, not a separate InkDraft service.
- **Claude Code:** Account connectors require eligible Claude subscription sign-in; API-key, gateway or setup-token sessions may not inherit them. Check the existing connector in `/mcp` first. If you need a separate direct MCP route, follow [Claude Code setup](CONNECT.md#4-claude-code). Avoid adding a second copy of a working connector.
- **ChatGPT:** Install at https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457.
- **Codex CLI:** `codex mcp add inkdraft --url https://inkdraft-accounts-565660877538.us-central1.run.app/mcp --oauth-client-id https://inkdraft.org/oauth/codex-client.json` then `codex mcp login inkdraft --scopes paper.read,offline_access`.
- **Gemini CLI:** Configure `~/.gemini/settings.json` with `clientId: "https://inkdraft.org/oauth/gemini-cli-client.json"` and run `/mcp auth inkdraft`. This recipe assumes you already have supported Gemini CLI model access. Gemini CLI model access and InkDraft MCP authorization are separate; this is not a verified end-to-end integration. [Google lists which Gemini CLI access paths remain available](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/).

**First-use check:** On a non-sensitive practice page, write a label and draw an arrow. Opening another document changes the shared page snapshot; reopen your original document afterward if you want to share it again. After linking your account and syncing that document, ask in the connected chat: `Read the full open InkDraft document. What does the handwritten label say, and which way does the arrow point?` Check both answers. On the iPad, change the label to an unrelated word and reverse the arrow, then wait for **Synced**. In the same conversation ask: `Read the changed page. What does the label say now, and which way does the arrow point?` Keep both new marks out of the prompt. If the assistant cannot see the edit, ask for a new full read. A correct new label and direction are the check; a connected badge alone is not proof. [More setup help](https://inkdraft.org/connect).

Full setup details: [CONNECT.md](CONNECT.md) · Five read-only tools: [TOOLS.md](TOOLS.md) · Request examples: [JSON-RPC request examples](examples/mcp-call-examples.txt) · [CHANGELOG.md](CHANGELOG.md).

## Support

Questions and non-secret interoperability reports: https://inkdraft.org/support.
Please do not post account identifiers or personal page content in public issues.
