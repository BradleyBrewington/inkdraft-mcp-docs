# Apple Notes MCP & Goodnotes MCP vs Hosted iPad Handwriting MCP (Claude & ChatGPT)

Canonical page: https://inkdraft.org/apple-notes-goodnotes-mcp-server-ipad (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, MCP Registry `org.inkdraft/inkdraft`; unrelated to `inkdraft.io`).

**Short answer:** Community **Apple Notes MCP** servers (`apple-notes-mcp`, Claude Desktop Apple Notes extension) and **Goodnotes MCP** bridges (`withsivram/goodnotes-mcp`, `hudsonmp/goodnotes-mcp`) run locally on a **Mac** reading iCloud/SQLite OCR text, while Goodnotes' official Claude/ChatGPT connector is **create-only** (cannot read existing notes). To let **Claude** (web, iPad, desktop, or Claude Code) or **ChatGPT** read your iPad Apple Pencil handwriting **without a Mac and without OCR loss**, **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) serves original PNG page images over hosted Streamable HTTP MCP (iPadOS 18+, free local notebook, $11.99/year US sync).

## Architecture Comparison

| Approach | Needs a running Mac? | Works on claude.ai & iPad apps? | What the model receives |
|---|---|---|---|
| **[InkDraft](https://inkdraft.org/ipad-handwriting-mcp-server)** (`org.inkdraft/inkdraft`) | **No** (hosted Streamable HTTP + OAuth 2.1) | **Yes** (Claude directory, ChatGPT app, Claude Code, Codex CLI, Gemini CLI) | Original full-resolution PNG page images of the open iPad document + `get_document_changes` |
| **Apple Notes MCP / Desktop Extensions** | **Yes** (local macOS AppleScript / SQLite) | **No** (desktop stdio on that Mac) | Typed text & Spotlight handwriting OCR across iCloud-synced Apple Notes |
| **Goodnotes official connector** | No (hosted) | Yes (Claude & ChatGPT) | **Create-only:** drafts new documents/whiteboards; cannot read existing library notes |
| **Community `goodnotes-mcp`** | **Yes** (macOS Goodnotes SQLite/iCloud container) | **No** (local Mac stdio) | Local search index / OCR text across synced Goodnotes files |

*Trademarks: Apple, Apple Notes, macOS, iCloud, iPad, Apple Pencil, Goodnotes, Notability, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
