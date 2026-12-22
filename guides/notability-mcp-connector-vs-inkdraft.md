# Notability ChatGPT/Claude Connector vs InkDraft MCP Server

Canonical page: https://inkdraft.org/notability-mcp-connector-vs-inkdraft. This repository comparison was checked December 22, 2026. Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, MCP Registry `org.inkdraft/inkdraft`; unrelated to `inkdraft.io`).

**Short answer:** **Notability** offers a paid-plan connected-apps integration to search and read notes, summaries, and audio transcripts across your whole Notability library, alongside Notability Learn quizzes/flashcards. **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) shares **only the open, synced iPad document** as **rendered page images** (PNG or same-dimension JPEG, rather than an OCR-only transcript) and supports changed-page reads after a full first read in the same conversation—built for math derivations, physics diagrams, sketches, and annotated PDFs ($11.99/year US sync; free local notebook). [Get InkDraft for iPad](https://apps.apple.com/us/app/inkdraft/id6814674280).

Notability's [current first-party setup guide](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps) lists Plus, Pro, Business and Business Pro as eligible and provides setup directly in ChatGPT or Claude. For finding and summarizing previously saved notes, that connection is a reasonable first choice. The docs do not establish whether the original handwriting image is exposed by the connector; neither workflow was device-tested for this comparison.

## Comparison

| Dimension | Notability (Learn + connector) | InkDraft (`org.inkdraft/inkdraft`) |
|---|---|---|
| **Shared scope** | Searches and reads the entire library, including shared/team notes; the vendor says folder-limited access is not available yet | Strictly the **single currently open document** on your iPad (other folders stay local) |
| **Handwriting representation** | [Notability documents](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps) recognized handwriting and text in PDFs and images. The help page does not specify whether the connector returns original page images. | [Rendered page image blocks](https://inkdraft.org/mcp-reference) (`image/png` or `image/jpeg`; large pages may use same-dimension JPEG) |
| **Iterative edits** | Notability says new or edited notes may take a few minutes to become searchable. | Wait for **Synced**, then ask for a fresh read. Reading only the changed pages requires a full read of the same document in that conversation. |
| **Audio & flashcards** | Built-in audio recording synced to ink, transcripts, quizzes & flashcards | None — plain PencilKit notebook; your own ChatGPT/Claude does the reasoning |
| **CLI MCP support** | [Official remote MCP setup](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps) works with compatible clients such as Claude Code or Cursor, subject to plan; community bridge is separate | Published setup for Claude Code and Codex CLI; the separate Gemini CLI recipe has not been verified for an end-to-end InkDraft page read. Consumer Gemini compatibility has not been established. |
| **Best fit** | Lecture audio recording & searching semesters of notes | Interactive STEM problem sets, diagrams, website sketches & annotated PDFs |

*Trademarks: Notability, Ginger Labs, Goodnotes, Apple, iPad, Apple Pencil, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
