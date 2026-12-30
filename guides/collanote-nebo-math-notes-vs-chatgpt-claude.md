# CollaNote AI & MyScript Notes (Nebo) vs Your Own ChatGPT or Claude for iPad Handwritten Math

Canonical page: https://inkdraft.org/collanote-nebo-math-notes-vs-chatgpt-claude (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`).

**Short answer:** For handwritten math homework on iPad, **CollaNote** embeds an AI chat sidebar and AI Pen selection tool inside CollaNote, while **MyScript Notes (Nebo)** converts ink into digital math/LaTeX to solve in-app or copy-paste. If you want **your own ChatGPT or Claude chat** (with your existing subscription, memory, and prompt instructions) to inspect original Apple Pencil pages and diagrams—and recheck after fixes without re-pasting—**InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) serves original PNG page images via read-only MCP (iPadOS 18+, free local notebook, $11.99/year US sync).

**Start on iPad:** [Download InkDraft on the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280) and follow the [connection guide](../CONNECT.html). On the open document, tap the Document menu (page icon), select Sync, and wait for **Synced** before asking your connected assistant to read it. After the first full read, edit the page, wait for **Synced**, and ask again in the same conversation.

## Comparison

| App | Where AI chat happens | Equations, free-body diagrams & PDF context | After you erase and fix step 3 |
|---|---|---|---|
| **CollaNote** | Embedded AI Chat sidebar inside CollaNote | Circle selection with AI Pen + built-in handwriting calculator | Re-circle and send inside CollaNote's panel |
| **MyScript Notes (Nebo) / MyScript Math** | In-app solver or manual copy-paste to ChatGPT/Claude | Clean handwriting-to-LaTeX math recognition; free-form physics diagrams don't convert to LaTeX | Re-convert and copy-paste into external chat |
| **[InkDraft](https://inkdraft.org/)** (`org.inkdraft/inkdraft`) | Your normal ChatGPT or Claude thread (plus Claude Code, Codex CLI, Gemini CLI) | Full-resolution PNG page images of the open iPad document (equations, vectors, circuits & PDF slides together, no OCR) | Wait for **Synced** and ask to recheck (`get_document_changes` fetches only changed pages) |

*Trademarks: CollaNote, MyScript, Nebo, Goodnotes, Mathpix, Apple, Math Notes, iPad, Apple Pencil, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
