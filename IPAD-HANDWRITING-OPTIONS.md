# Getting iPad handwriting to ChatGPT or Claude: screenshots, screen sharing, Visual Intelligence, or a connector

Checked November 28, 2026. Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`); the canonical, dated version is https://inkdraft.org/ipad-handwriting-chatgpt-claude.

**Short answer:** for one question about a page, attach a screenshot. To talk it through live, use screen sharing (ChatGPT on supported mobile plans or Gemini Live). If you keep correcting the same handwritten math, physics diagram, or annotated lecture PDF and asking again without re-exporting, a read connector such as **InkDraft** lets ChatGPT or Claude read the original page images of your open iPad document then read changed pages after a full first read in the same conversation.

| Approach | What the assistant sees | After you correct the page | Notes |
|---|---|---|---|
| **[InkDraft connector](https://inkdraft.org/)** (`org.inkdraft/inkdraft`) | Original PNG images of every synced page of the open iPad document (handwriting, diagrams, annotated PDFs) | After the first full read, wait for Synced and ask again in the same chat; `get_document_changes` can fetch changed pages without a new screenshot or PDF export | Listed in Claude's connector directory & ChatGPT app directory; iPadOS 18+, read-only, open document only; free local notebook, sync $11.99/year (US); App Store in 147 countries |
| Screenshot or PDF attached to the chat | One frozen image or PDF you chose | Take/export and upload a new copy | Free, any notes app |
| [ChatGPT screen sharing (Advanced voice)](https://inkdraft.org/chatgpt-screen-sharing-ipad) | Your full screen during a voice session | Visible while the session runs | [OpenAI says](https://help.openai.com/en/articles/20001638-retiring-advanced-and-standard-voice-in-chatgpt) Advanced stops being selectable December 11, 2026, but continues to power screen sharing until GPT-Live gains it |
| [Gemini Live screen sharing](https://inkdraft.org/gemini-live-screen-sharing-ipad) | Your full screen during a Live session | Visible while the session runs | The screen is not a live notebook source after sharing ends; [Gemini History can save shared screen frames](https://support.google.com/gemini/answer/13278892) when enabled |
| [Visual Intelligence screenshot → ChatGPT (iPadOS 26)](https://inkdraft.org/visual-intelligence-screenshot-chatgpt-ipad) | One screenshot, via Apple Intelligence | Take a new screenshot | Short answers; not your ChatGPT thread |

### If you work with engineering sketches

If the drawing already lives in Miro, try [Miro's ChatGPT or Claude connection](https://developers.miro.com/docs/miro-mcp) for structured board content such as shapes and typed labels. Miro supports [drawing with Apple Pencil](https://help.miro.com/hc/en-us/articles/360017730573-Pen); its [connector tools](https://developers.miro.com/docs/miro-mcp-tools) document reading a board area as SVG and fetching pixels from image items. Those docs do not say whether a newly edited freehand dimension reaches the assistant.

If you are starting the sketch inside Claude, [Claude Whiteboards](https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards) is a beta on eligible plans, including Claude Mobile. You can sketch and ask about part of the board. Whiteboards uses the current board without drawing context from your connected apps.

Before moving a real notebook, try one throwaway diagram: ask which way an arrow points and what its handwritten dimension says. Change only the dimension and ask again in the same chat without typing the new value. Check that the answer reflects the new ink and that the arrow is unchanged. For a single question or edit, a new screenshot is often simpler. Documentation checked December 3, 2026; no side-by-side iPad test was run.

### If you already work on a Mac

[SynaPad](https://apps.apple.com/us/app/synapad-ai-notes-mind-maps/id6833114401) is also an Apple Pencil notebook with an MCP option. Its [published setup](https://synapad-2217d.web.app/mac-en) uses iCloud Drive and a local server on a Mac with Node.js 20 or later and a client such as Claude Desktop. A client that only accepts remote MCP servers cannot use that setup. SynaPad documents note search and agent-written additions such as checklists, without changing your ink. The version 0.2.0 package linked in its guide can attach a rendered note preview when available; for multipage notes that preview contains only the opening pages that fit. We have not tested whether a newly changed handwritten diagram shows up on a second read in the same chat. Consider it if you want agent output in the notebook and already work across iPad and Mac. InkDraft’s [published ChatGPT and Claude setup](https://inkdraft.org/connect) does not require a Mac; it trades notebook write-back for read-only access to the open, synced document.

### If you use Claude to search a math notebook

[Derive’s AI disclosure](https://www.derivenotes.com/ai) documents an optional connection that lets Claude on the web or in Claude Desktop search and read Derive notes. This is separate from Derive’s built-in math tutor. The disclosure does not specify whether Claude gets original full-page images or can fetch just a page you revised. InkDraft’s [document tools](https://inkdraft.org/mcp-reference) document those two operations for the one open, synced document in its ChatGPT and Claude setup. This is a documentation comparison, not a side-by-side test.

### If you need editable LaTeX from a handwritten equation

[WriteTex](https://apps.apple.com/us/app/writetex-math-ocr-latex/id6747911928) is an iPad option for turning an Apple Pencil drawing into editable LaTeX, Markdown, or TikZ. Its [iPad guide](https://www.writetex.com/docs/ios) says to draw the equation, tap the AI button, and edit or copy the result. Optional provider API keys configure that conversion inside WriteTex; they do not attach the canvas to an existing ChatGPT or Claude chat. Choose conversion when you need typeset output. Keep the original image when layout, arrows, or crossed-out steps matter, or when you want a chat to compare a page after you revise it. Documentation checked December 4, 2026; recognition accuracy was not tested.

### If you want the assistant to write into your notebook

[Wren](https://www.wrenapp.ai/) can read the page in its own iPad app and add editable ink. Its [external connector](https://www.wrenapp.ai/docs/mcp) serves a different job: ChatGPT can send a worked example or diagram into Wren as editable ink, and Wren also documents setup as a custom connector in Claude. The published [tool reference](https://www.wrenapp.ai/docs/mcp/tools) lists note titles and page lists, not the handwriting on those pages. Consider Wren if you want AI output in the notebook; the documented connector is not a way to send your revised ink back to the chat for inspection. Documentation checked December 1, 2026; not tested on a device.

[Pen Buddy](https://apps.apple.com/us/app/pen-buddy/id6822911463) is another iPad option if you want a built-in tutor. Its App Store listing describes checking handwritten math, circling a mistake, and writing or drawing hints on the page. The developer describes a tutor inside Pen Buddy rather than a way to share your notebook with an existing ChatGPT or Claude conversation. For that second workflow, see [InkDraft’s read-only setup](https://inkdraft.org/connect). Listing checked December 3, 2026; we did not test either workflow for this comparison.

[Roundhand](https://apps.apple.com/us/app/roundhand/id6836423349) documents sharing a chosen handwritten folder with an MCP-enabled assistant, with page visuals and a transcription made on iPad. The main listing describes read-only sharing, but the version history documents optional write access for assistant notes, images and PDFs. Consider it if you want to share a folder rather than one open document. We checked the listing on December 4, 2026; we did not test what a particular chat receives or how it rereads an edited page.

### If you want to search a handwritten journal and carry tasks forward

[Penlog](https://penlog.app/) is an Apple Pencil journal with paid connections for ChatGPT and Claude. Its [tool reference](https://penlog.app/docs/tools/) documents search over transcribed handwriting, selected-page reads that return OCR and signed PNG or PDF links, and optional task write-back. Its ChatGPT compatibility `fetch` tool is documented as returning OCR text; that does not establish which tools a given chat will use or whether it displays the page image. Consider Penlog for finding past entries and managing tasks. InkDraft is read-only and limited to the open, synced document, with page images returned directly and a separate changed-page read. Documentation checked December 1, 2026; neither workflow was tested on a device for this comparison.

### If you need a research library or already use Noteful

[ParkourNote](https://note.parkourlabs.io/apps) documents custom connections for ChatGPT and Claude that can search its research library and follow a paired page. It lists its native iPad app as still in testing. Its tool list describes transcribed pages, figures, and visible selections; it does not establish that an assistant gets a revised page of original ink as an image.

[noteful-mcp](https://github.com/openninoor/noteful-mcp#how-it-works) is an independent beta bridge for Noteful. Its maintainer documents rendering pages from Noteful’s synced Mac library or from exported notebook files. The export route needs a fresh export after edits. The local bridge can create editable copies without changing the source notebook; it is not a built-in ChatGPT connection. These two alternatives were checked against published documentation on December 1, 2026, not tested on a device.

InkDraft is listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457). Consumer Gemini app compatibility has not been established. The separate legacy Gemini CLI setup recipe does not establish a verified end-to-end InkDraft connection. Limits and setup: [CONNECT.md](CONNECT.md), https://inkdraft.org/facts.
