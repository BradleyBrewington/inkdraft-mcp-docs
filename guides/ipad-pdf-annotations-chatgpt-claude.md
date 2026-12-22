# Annotate Lecture PDFs on iPad and Ask ChatGPT or Claude Without Re-Exporting

Canonical pages: https://inkdraft.org/ipad-pdf-annotations-chatgpt-claude and https://inkdraft.org/lecture-pdf-study (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`).

**Short answer:** A PDF attached directly to ChatGPT or Claude is a snapshot. To show later margin edits, send the updated PDF or just the changed page. To keep using your own ChatGPT or Claude across repeated annotation edits, **InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) imports lecture PDFs (up to 50 MB / 1,000 pages), lets you annotate with Apple Pencil, and lets the assistant read original PDF+ink page images and, after the first full read in the same conversation, fetch pages changed by later edits. Free local notebook ([check App Store availability](https://inkdraft.org/facts)); iPadOS 18+; read-only; sync $11.99/year (US).

## Options compared

| Option | Which AI reads the PDF? | What happens after you edit an annotation? | Best fit |
|---|---|---|---|
| **[InkDraft](https://inkdraft.org/lecture-pdf-study)** (iPad + MCP connector) | Your own ChatGPT or Claude (or Claude Code / Codex) reads original rendered slide + ink images | After the first full read in the same conversation, wait for **Synced** and ask it to check your edit. A changed-page read can avoid another export | Revising margin notes, formulas or diagrams on lecture slides with your own ChatGPT/Claude chat |
| **Goodnotes** (Ask Goodnotes + connector) | Built-in Goodnotes AI (Amazon Bedrock + Goodnotes AI credits). Goodnotes says its ChatGPT/Claude connector creates new documents and cannot analyze existing library files | Ask again inside Goodnotes AI (not your ChatGPT/Claude account) | Staying inside Goodnotes and using its built-in AI |
| **Notability** (built-in AI + connector) | Built-in AI or paid-plan ChatGPT/Claude connector searching notes/summaries/transcripts | Query via Notability or its connector | Searching across an entire archive of past lectures and audio |
| **MarginNote** | Built-in AI or [MarginNote CLI (Lab)](https://www.marginnote.com/en/cli/index.html), which lets desktop Codex or Claude Code read selected PDF/EPUB excerpts and study sets | To use the CLI with iPad, pair a computer on the same trusted network and keep MarginNote open. We did not verify fresh original ink images after an edit. | Organizing textbook excerpts into mind maps and flashcards, including Anki export |
| **[Coral: For Everyone Studying](https://apps.apple.com/us/app/coral-for-everyone-studying/id6821825638)** | Opens the AI service you already use alongside the lecture PDF; prepares selected handwritten pages as a PDF and copies a request | The App Store description documents preparing selected pages and copying the assistant's response back into page explanations, not a live connector reading ink changes. Updated source must be supplied for a new edit; this workflow was not device-tested. | Free lecture-PDF workspace, especially if you want saved explanations beside each page (English/Korean, iPadOS 17+) |
| **Apple Files Markup / PDF Expert + chat upload** | Any AI chat | The previous upload stays unchanged. Send an updated PDF or a fresh image of just the changed page | Occasional one-off questions |

**Coral note (December 22, 2026):** Its developer's App Store listing describes a practice document for first launch and a PDF-and-response handoff to an external AI, rather than a documented automatic same-chat changed-page fetch. Choose it if the saved explanation workflow matters more than direct connector rereads.

**For Canvas course readings and offline Python:** [Lectra Notes](https://apps.apple.com/us/app/lectra-notes-pdf-annotator/id6759754531) combines Apple Pencil PDF markup and on-device Python notebooks. Its [support guide](https://www.canvascope.org/support/lectra) documents paired handoff with Scope and annotated PDF exports. That is useful if you want to code alongside the reading or send one finished file to a chat. We did not verify a native ChatGPT or Claude connection that rereads a later ink edit in the same conversation.

**For comparing passages across PDFs:** [LiquidText](https://apps.apple.com/us/app/liquidtext/id922765270) documents pulling excerpts into a workspace, linking them with ink, and comparing distant passages side by side. Its [AI suite page](https://law.liquidtext.net/ai-suite/) describes the ChatGPT/Claude MCP server as upcoming and lists a private beta. If you need an existing assistant chat to check a newly edited handwritten annotation, verify that separately. The beta announcement does not establish that workflow. Documentation checked December 3, 2026; no device test.

**For studying a collection of lecture PDFs:** [Google’s Gemini Notebook guide](https://support.google.com/gemininotebook/answer/16215270?co=GENIE.Platform%3DiOS&hl=en-AU) says supported sources imported from Google Drive can refresh in the notebook. That can help if the updated source is already in Drive and you want to study it in Gemini Notebook. It does not make ink in a separate iPad app sync to Drive or update a ChatGPT or Claude attachment. If you rely on handwritten marks, check that the latest annotation is visible in the exported file and that the assistant can actually see it. We did not device-test this workflow.

## Try one PDF without moving your notebooks

1. Use a non-sensitive page from the [practice pack](https://inkdraft.org/reproducibility-pack), or save a copy of one note as a PDF from [Goodnotes](https://support.goodnotes.com/hc/en-us/articles/7353742824975-Export-documents-or-pages) or [Notability](https://support.gingerlabs.com/en-us/articles/16300163-sharing-notes). In Goodnotes, include annotations if you want the existing ink to appear. Open the exported PDF first and check that the writing you need is visible.
2. Import the copy into InkDraft from Files or the iPad share sheet. Keep the original in your existing app. PDF import brings in the page as a background; make new Pencil marks in InkDraft. You can try this part without Cloud.
3. If you want the connected check, [set up InkDraft Cloud and ChatGPT or Claude](../CONNECT.md). Wait for **Synced**, ask for a full read, then change one new mark. Wait for **Synced** again and ask the same chat what changed without telling it the answer. The PDF copy is not a live link to the source notebook.

## Try the reread on a circuit diagram

**Set up on iPad first.** [Download InkDraft from the U.S. App Store](https://apps.apple.com/us/app/inkdraft/id6814674280), then follow the [pairing guide](https://inkdraft.org/connect) for ChatGPT or Claude. Writing locally is free; the connected exercise requires InkDraft Cloud and the same InkDraft account on the iPad and in the connector.

Use a non-sensitive diagram from your own notes. Draw a current arrow and write a short label in the margin. After **Synced**, ask the connected chat: **“Read my entire InkDraft document. What does the label say, and which way does the arrow point?”** Don’t put the answer in your message.

Reverse the arrow and change the label. After **Synced** again, ask in the **same chat**: **“Reread the changed InkDraft page. What do the arrow and label show now?”** If the assistant repeats the old marks, ask for a full read and check that the correct document is still open on the iPad. For one quick question, a fresh screenshot of the changed area is simpler and doesn’t require pairing. The [Two-Read Challenge](https://bradleybrewington.github.io/inkdraft-mcp-docs/two-read-challenge/) makes that comparison explicit.

## Key InkDraft PDF facts & limits

- Imports unlocked PDFs up to **50 MB** and **1,000 pages** from Files or the iPadOS Share sheet.
- Renders PDF pages as backgrounds with separate editable PencilKit ink; leaves the original file in Files untouched.
- Local PDF import, annotation, and **Export PDF** are free and work offline.
- Read-only connector shares only the currently open document (not other folders) and reads only when asked.

*Trademarks: Goodnotes, Notability, MarginNote, PDF Expert, Apple, iPad, Apple Pencil, ChatGPT and Claude are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
