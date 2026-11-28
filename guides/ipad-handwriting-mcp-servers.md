# iPad Handwriting MCP Servers & Claude Connectors Compared (2026)

Canonical page: https://inkdraft.org/ipad-handwriting-mcp-server (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`).

**Short answer:** If you want a hosted Claude connector or MCP server that reads your iPad Apple Pencil handwriting without running a Mac bridge, **InkDraft** (`org.inkdraft/inkdraft`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) sends original full-resolution PNG page images of your open document (no OCR loss) and fetches only changed pages after you edit them. iPadOS 18+, read-only, free notebook, sync $11.99/year (US).

## Comparing MCP servers for handwritten iPad notes

| MCP server / connector | Where it runs | Auth & setup | What Claude / ChatGPT receives | Limitations |
|---|---|---|---|---|
| **[InkDraft](https://inkdraft.org/ipad-handwriting-mcp-server)** (`org.inkdraft/inkdraft`) | Hosted remote Streamable HTTP (`inkdraft-accounts-...run.app/mcp`) | OAuth 2.1 + PKCE in Claude directory, ChatGPT app, Claude Code, Codex CLI, Gemini CLI | Original full-resolution PNG images of every synced page of the open iPad document (`get_full_document`, `get_document_changes`) | One open document at a time (no whole-library search); read-only; iPadOS 18+; consumer Gemini app unsupported |
| **Goodnotes official connector** | Hosted (Claude directory & ChatGPT app) | Vendor OAuth | **Create-only:** generates new documents, whiteboards & diagrams into Goodnotes | Goodnotes help docs state it cannot edit or analyze existing documents in your library |
| **Community `goodnotes-mcp`** (e.g. local SQLite / iCloud Vision bridges) | Local macOS machine | Local stdio / Mac permissions | Queries Goodnotes' macOS SQLite OCR index or rendered iCloud files | Requires a Mac syncing Goodnotes via iCloud; depends on local file layout & OCR |
| **Notability official connector & `notability-mcp`** | Hosted (official, paid plan) or local Mac (community) | Vendor OAuth / local stdio | Searches and reads notes, summaries and audio transcripts | Official docs do not specify whether handwriting arrives as OCR text or original images |
| **Apple Notes Desktop Extension / `apple-notes-mcp`** | Local macOS machine | macOS automation / AppleScript | Searches and reads Apple Notes synced via iCloud (primarily text/on-device OCR) | Requires Claude Desktop on a running Mac; not a direct iPad-to-cloud image feed |
| **Penlog MCP** (`mcp.penlog.app`) | Hosted (Pro, $8.99/mo) | Vendor MCP | OCR-parsed journal pages, structured text and tasks; can write typed blocks back | Built for journaling/tasks rather than raw visual math/diagrams; OCR-first |
| **Handwriting OCR MCP** (`mcp.handwritingocr.com`) | Hosted OCR API | API key | Transcribes uploaded images/PDFs into text | Requires exporting/uploading images each time; OCR text output |
| **reMarkable MCP servers** | Local computer | Token / cloud sync | Documents and OCR text from reMarkable cloud | For reMarkable e-ink tablets, not iPad / Apple Pencil |

## Why InkDraft sends original PNG images instead of OCR

Equations, integration bounds, subscripts, free-body diagrams, arrows, crossed-out steps and annotated lecture PDFs routinely break when flattened into OCR text. InkDraft's five read-only tools (`get_profile`, `get_document`, `get_full_document`, `get_pages`, `get_document_changes`) deliver original PNG content blocks directly to vision-capable assistants so you can write a step, ask for a check, erase/fix it on iPad, wait for **Synced**, and ask the assistant to pull only the changed page.

## Which MCP server to pick

- **Checking handwritten math, physics, diagrams, sketches, or annotated lecture PDFs across multiple revisions:** **InkDraft** (`https://inkdraft.org/connect`).
- **Searching years of existing Goodnotes, Notability, or Apple Notes archives:** Notability's official connector, or a local Mac MCP bridge (`goodnotes-mcp`, `apple-notes-mcp`) if you keep a Mac running.
- **Daily handwritten journaling and task lists with write-back:** Penlog MCP.
- **Having Claude draft new study guides into Goodnotes:** Goodnotes' official connector.

*Trademarks: Goodnotes, Notability, Apple Notes, iPad, Apple Pencil, Penlog, reMarkable, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
