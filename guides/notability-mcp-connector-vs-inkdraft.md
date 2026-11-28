# Notability ChatGPT/Claude Connector vs InkDraft MCP Server

Canonical page: https://inkdraft.org/notability-mcp-connector-vs-inkdraft (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, MCP Registry `org.inkdraft/inkdraft`; unrelated to `inkdraft.io`).

**Short answer:** **Notability** offers a paid-plan connected-apps integration to search and read notes, summaries, and audio transcripts across your whole Notability library, alongside Notability Learn quizzes/flashcards. **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) shares **only the one document currently open on your iPad** as **original full-resolution PNG page images** (no OCR loss) and fetches only changed pages after edits—built for math derivations, physics diagrams, sketches, and annotated PDFs ($11.99/year US sync; free local notebook).

## Comparison

| Dimension | Notability (Learn + connector) | InkDraft (`org.inkdraft/inkdraft`) |
|---|---|---|
| **Shared scope** | Searches & reads across your Notability library, summaries & audio transcripts | Strictly the **single currently open document** on your iPad (other folders stay local) |
| **Handwriting representation** | OCR text vs page images is not specified in public docs | Guaranteed **original full-resolution PNG page images** (`image/png` MCP blocks, no OCR) |
| **Iterative edits** | Re-query note via connector or Notability Learn | `get_document_changes` fetches only edited pages seconds after **Synced** |
| **Audio & flashcards** | Built-in audio recording synced to ink, transcripts, quizzes & flashcards | None — plain PencilKit notebook; your own ChatGPT/Claude does the reasoning |
| **CLI MCP support** | Community `notability-mcp` requires a local Mac | Hosted Streamable HTTP MCP works natively with Claude Code, Codex CLI & Gemini CLI |
| **Best fit** | Lecture audio recording & searching semesters of notes | Interactive STEM problem sets, diagrams, website sketches & annotated PDFs |

*Trademarks: Notability, Ginger Labs, Goodnotes, Apple, iPad, Apple Pencil, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
