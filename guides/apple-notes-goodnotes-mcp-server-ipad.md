# Apple Notes MCP & Goodnotes MCP vs Hosted iPad Handwriting MCP (Claude & ChatGPT)

Canonical page: https://inkdraft.org/apple-notes-goodnotes-mcp-server-ipad (checked November 28, 2026; Goodnotes Siri AI and cloud-copy scope rechecked December 26, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, MCP Registry `org.inkdraft/inkdraft`; unrelated to `inkdraft.io`).

**Short answer:** Community **Apple Notes MCP** servers (`apple-notes-mcp`, Claude Desktop Apple Notes extension) and **Goodnotes MCP** bridges (`withsivram/goodnotes-mcp`, `hudsonmp/goodnotes-mcp`) run locally on a **Mac** reading iCloud/SQLite OCR text, while Goodnotes' official Claude/ChatGPT connector is **create-only** (cannot read existing notes). To let **Claude** or **ChatGPT** see your synced Apple Pencil pages without running a Mac bridge, **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) sends rendered page images (PNG or same-size JPEG for some large pages) over hosted Streamable HTTP MCP (iPadOS 18+, free local notebook, $11.99/year US sync).

[Get InkDraft for iPad from the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280). Then follow the [InkDraft setup guide](https://inkdraft.org/connect) to connect ChatGPT or Claude.

## Architecture Comparison

| Approach | Needs a running Mac? | Works on claude.ai & iPad apps? | What the model receives |
|---|---|---|---|
| **[InkDraft](https://inkdraft.org/ipad-handwriting-mcp-server)** (`org.inkdraft/inkdraft`) | **No** (hosted Streamable HTTP + OAuth 2.1) | Published consumer setup for Claude and ChatGPT, subject to eligibility. See the [separate CLI recipes](https://bradleybrewington.github.io/inkdraft-mcp-docs/CONNECT.html); Gemini CLI page reads have not been verified. | Rendered PNG or JPEG pages from the current synced document. Changed-page reads follow a complete read in the same conversation. |
| **Apple Notes MCP / Desktop Extensions** | **Yes** (local macOS AppleScript / SQLite) | **No** (desktop stdio on that Mac) | Typed text & Spotlight handwriting OCR across iCloud-synced Apple Notes |
| **Goodnotes official connector** | No (hosted) | Yes (Claude & ChatGPT) | **Create-only:** drafts new documents/whiteboards; cannot read existing library notes |
| **Community `goodnotes-mcp`** | **Yes** (macOS Goodnotes SQLite/iCloud container) | **No** (local Mac stdio) | Local search index / OCR text across synced Goodnotes files |

## Separate Goodnotes Siri AI option

[Goodnotes's Siri AI guide](https://support.goodnotes.com/hc/en-us/articles/18537009047311--Apple-only-Use-Siri-AI-with-Goodnotes) describes asking about handwriting already in notebooks and whiteboards on compatible Apple devices running iPadOS 27 with Siri AI enabled. It can add Quick Notes but cannot change or remove existing notes. It is unavailable in the EU and for Goodnotes Education. This is a separate Apple feature, not a read connector for your ChatGPT or Claude conversation. If that already answers the occasional question you have, you may not need to move to another notebook.

## Another route: Goodnotes Auto Backup to Drive

[Goodnotes Auto Backup](https://support.goodnotes.com/hc/en-us/articles/7352786555279-How-to-Set-Up-Auto-Backup-in-Goodnotes) can update a flattened PDF in Google Drive through one-way backup. This produces a separate copy, not direct access to the open Goodnotes page; confirm that backup or export has completed before asking the assistant. This is separate from the official create-only connector. [Anthropic says](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) that Claude's Drive connector extracts text and does not process images embedded in documents. An updated file in Drive does not show that Claude saw a handwritten arrow or changed dimension; attach a fresh image directly when those marks matter. This route has not been tested here for image-only edits.

*Trademarks: Apple, Apple Notes, macOS, iCloud, iPad, Apple Pencil, Goodnotes, Notability, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
