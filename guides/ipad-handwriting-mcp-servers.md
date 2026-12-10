# iPad Handwriting MCP Servers & Claude Connectors Compared (2026)

Canonical page: https://inkdraft.org/ipad-handwriting-mcp-server (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`).

**Short answer:** If you want a hosted Claude connector or MCP server that reads your iPad Apple Pencil handwriting without running a Mac bridge, **InkDraft** (`org.inkdraft/inkdraft`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) sends rendered PNG or JPEG page images of your current synced document, not an OCR transcript. After a full read in the same conversation, you can ask for changed pages once your edit is synced. iPadOS 18+, read-only, free notebook, sync $11.99/year (US).

[Get InkDraft for iPad from the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280). Then follow the [InkDraft setup guide](https://inkdraft.org/connect) to connect ChatGPT or Claude.

## Comparing MCP servers for handwritten iPad notes

| MCP server / connector | Where it runs | Auth & setup | What Claude / ChatGPT receives | Limitations |
|---|---|---|---|---|
| **[InkDraft](https://inkdraft.org/ipad-handwriting-mcp-server)** (`org.inkdraft/inkdraft`) | Hosted remote Streamable HTTP (`inkdraft-accounts-...run.app/mcp`) | [ChatGPT or Claude setup](https://inkdraft.org/connect), subject to eligibility. CLI setup is separate; Gemini CLI page reads have not been verified. | Rendered page images (PNG or JPEG). Complete the full read before asking for changes in that chat. | One open document at a time (no whole-library search); read-only; iPadOS 18+; consumer Gemini app unsupported |
| **Goodnotes official connector** | Hosted (Claude directory & ChatGPT app) | Vendor OAuth | **Create-only:** generates new documents, whiteboards & diagrams into Goodnotes | Goodnotes help docs state it cannot edit or analyze existing documents in your library |
| **Community `goodnotes-mcp`** (e.g. local SQLite / iCloud Vision bridges) | Local macOS machine | Local stdio / Mac permissions | Queries Goodnotes' macOS SQLite OCR index or rendered iCloud files | Requires a Mac syncing Goodnotes via iCloud; depends on local file layout & OCR |
| **Notability official connector & `notability-mcp`** | Hosted (official, paid plan) or local Mac (community) | Vendor OAuth / local stdio | Searches and reads notes, summaries and audio transcripts | Official docs do not specify whether handwriting arrives as OCR text or original images |
| **Apple Notes Desktop Extension / `apple-notes-mcp`** | Local macOS machine | macOS automation / AppleScript | Searches and reads Apple Notes synced via iCloud (primarily text/on-device OCR) | Requires Claude Desktop on a running Mac; not a direct iPad-to-cloud image feed |
| **Penlog MCP** (`mcp.penlog.app`) | Hosted (Pro, $8.99/mo) | Vendor MCP | ChatGPT compatibility fetch returns OCR text; native [`get_page`](https://penlog.app/docs/tools/#get_page) also exposes structured lines and signed PNG/PDF links | Calendar-based journaling; image access differs by client |
| **Handwriting OCR MCP** (`mcp.handwritingocr.com`) | Hosted OCR API | API key | Transcribes uploaded images/PDFs into text | Requires exporting/uploading images each time; OCR text output |
| **reMarkable MCP servers** | Local computer | Token / cloud sync | Documents and OCR text from reMarkable cloud | For reMarkable e-ink tablets, not iPad / Apple Pencil |

## Why InkDraft sends page images instead of OCR

Equations, integration bounds, subscripts, free-body diagrams, arrows, crossed-out steps and annotated lecture PDFs routinely break when flattened into OCR text. InkDraft's page reads return rendered images as PNG or, for some large pages, JPEG at the same dimensions. The connector does not produce an OCR transcript. Ask a vision-capable assistant for a complete read, make a correction on iPad, wait for **Synced**, and then ask for the changed pages in that same conversation. A new conversation needs its own full read.

## Which MCP server to pick

- **Checking handwritten math, physics, diagrams, sketches, or annotated lecture PDFs across multiple revisions:** **InkDraft** (`https://inkdraft.org/connect`).
- **Searching years of existing Goodnotes, Notability, or Apple Notes archives:** Notability's official connector, or a local Mac MCP bridge (`goodnotes-mcp`, `apple-notes-mcp`) if you keep a Mac running.
- **Daily handwritten journaling and task lists with write-back:** Penlog MCP.
- **Having Claude draft new study guides into Goodnotes:** Goodnotes' official connector.

*Trademarks: Goodnotes, Notability, Apple Notes, iPad, Apple Pencil, Penlog, reMarkable, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
