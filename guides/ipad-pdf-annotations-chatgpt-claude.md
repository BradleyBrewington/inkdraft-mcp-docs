# Annotate Lecture PDFs on iPad and Ask ChatGPT or Claude Without Re-Exporting

Canonical pages: https://inkdraft.org/ipad-pdf-annotations-chatgpt-claude and https://inkdraft.org/lecture-pdf-study (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`).

**Short answer:** Uploading a PDF into ChatGPT or Claude freezes that copy, so every margin annotation edit requires re-exporting and re-uploading. To keep using your own ChatGPT or Claude across repeated annotation edits, **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) imports lecture PDFs (up to 50 MB / 1,000 pages), lets you annotate with Apple Pencil, and lets the assistant read original PDF+ink page images and, after the first full read in the same conversation, fetch pages changed by later edits. Free local notebook (App Store, 147 countries); iPadOS 18+; read-only; sync $11.99/year (US).

## Options compared

| Option | Which AI reads the PDF? | What happens after you edit an annotation? | Best fit |
|---|---|---|---|
| **[InkDraft](https://inkdraft.org/lecture-pdf-study)** (iPad + MCP connector) | Your own ChatGPT or Claude (or Claude Code / Codex) reads original rendered slide + ink images | After the first full read in the same conversation, wait for **Synced** and ask it to check your edit. A changed-page read can avoid another export | Revising margin notes, formulas or diagrams on lecture slides with your own ChatGPT/Claude chat |
| **Goodnotes** (Ask Goodnotes + connector) | Built-in Goodnotes AI (Amazon Bedrock + Goodnotes AI credits). Goodnotes says its ChatGPT/Claude connector creates new documents and cannot analyze existing library files | Ask again inside Goodnotes AI (not your ChatGPT/Claude account) | Staying inside Goodnotes and using its built-in AI |
| **Notability** (built-in AI + connector) | Built-in AI or paid-plan ChatGPT/Claude connector searching notes/summaries/transcripts | Query via Notability or its connector | Searching across an entire archive of past lectures and audio |
| **MarginNote** | Built-in AI or [MarginNote CLI (Lab)](https://www.marginnote.com/en/cli/index.html), which lets desktop Codex or Claude Code read selected PDF/EPUB excerpts and study sets | To use the CLI with iPad, pair a computer on the same trusted network and keep MarginNote open. We did not verify fresh original ink images after an edit. | Organizing textbook excerpts into mind maps and flashcards, including Anki export |
| **Apple Files Markup / PDF Expert + chat upload** | Any AI chat | Uploaded copy stays stale; re-export and re-upload after every change | Occasional one-off questions |

**For comparing passages across PDFs:** [LiquidText](https://apps.apple.com/us/app/liquidtext/id922765270) documents pulling excerpts into a workspace, linking them with ink, and comparing distant passages side by side. Its [AI suite page](https://law.liquidtext.net/ai-suite/) describes the ChatGPT/Claude MCP server as upcoming and lists a private beta. If you need an existing assistant chat to check a newly edited handwritten annotation, verify that separately. The beta announcement does not establish that workflow. Documentation checked December 3, 2026; no device test.

## Key InkDraft PDF facts & limits

- Imports unlocked PDFs up to **50 MB** and **1,000 pages** from Files or the iPadOS Share sheet.
- Renders PDF pages as backgrounds with separate editable PencilKit ink; leaves the original file in Files untouched.
- Local PDF import, annotation, and **Export PDF** are free and work offline.
- Read-only connector shares only the currently open document (not other folders) and reads only when asked.

*Trademarks: Goodnotes, Notability, MarginNote, PDF Expert, Apple, iPad, Apple Pencil, ChatGPT and Claude are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
