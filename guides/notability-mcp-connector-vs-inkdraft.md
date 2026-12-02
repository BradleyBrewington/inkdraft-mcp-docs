# Notability ChatGPT/Claude Connector vs InkDraft MCP Server

Canonical page: https://inkdraft.org/notability-mcp-connector-vs-inkdraft (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, MCP Registry `org.inkdraft/inkdraft`; unrelated to `inkdraft.io`).

**Short answer:** **Notability** offers a paid-plan connected-apps integration to search and read notes, summaries, and audio transcripts across your whole Notability library, alongside Notability Learn quizzes/flashcards. **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) shares **only the one document currently open on your iPad** as **original full-resolution PNG page images** (rather than an OCR transcript) and supports changed-page reads after a full first read in the same conversation—built for math derivations, physics diagrams, sketches, and annotated PDFs ($11.99/year US sync; free local notebook).

## Comparison

| Dimension | Notability (Learn + connector) | InkDraft (`org.inkdraft/inkdraft`) |
|---|---|---|
| **Shared scope** | Searches & reads across your Notability library, summaries & audio transcripts | Strictly the **single currently open document** on your iPad (other folders stay local) |
| **Handwriting representation** | [Notability documents](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps) recognized handwriting and text in PDFs and images. The help page does not specify whether the connector returns original page images. | Guaranteed **original full-resolution PNG page images** (`image/png` MCP blocks, no OCR) |
| **Iterative edits** | Notability says new or edited notes may take a few minutes to become searchable. | Wait for **Synced**, then ask for a fresh read. Reading only the changed pages requires a full read of the same document in that conversation. |
| **Audio & flashcards** | Built-in audio recording synced to ink, transcripts, quizzes & flashcards | None — plain PencilKit notebook; your own ChatGPT/Claude does the reasoning |
| **CLI MCP support** | Community `notability-mcp` requires a local Mac | Published setup for Claude Code and Codex CLI; the separate Gemini CLI recipe has not been verified for an end-to-end InkDraft page read. Consumer Gemini is not supported. |
| **Best fit** | Lecture audio recording & searching semesters of notes | Interactive STEM problem sets, diagrams, website sketches & annotated PDFs |

*Trademarks: Notability, Ginger Labs, Goodnotes, Apple, iPad, Apple Pencil, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
