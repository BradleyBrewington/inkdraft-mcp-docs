---
title: "iPad Handwriting to Clean LaTeX for Dysgraphia & Motor Accommodations in STEM"
description: "Task-fit guide for university Assistive Technology (AT) specialists and STEM students with dysgraphia or motor accommodations: zooming in with Apple Pencil and converting rough handwritten math to verified LaTeX, Obsidian, and Anki."
---

# iPad Handwriting to Clean LaTeX for Dysgraphia & Motor Accommodations in STEM

STEM students with **dysgraphia, dyspraxia, fine-motor accommodations, or visual-tracking challenges** frequently find live keyboard entry of nested LaTeX (`\frac{\sqrt{x^2+1}}{2x}`) exhausting, yet large or uneven Apple Pencil handwriting often breaks rigid single-line OCR tools and requires constant screenshot cropping after edits.

See the full open-source **[Assistive Technology STEM Guide](https://github.com/BradleyBrewington/student-ai-study-loop/blob/main/docs/assistive-technology-dysgraphia-stem.md)** for prompts and comparison tables across **Mathpix Snip**, **Notability / Goodnotes / OneNote**, **Glean (Genio) / Jamworks**, and **[InkDraft for iPad](https://inkdraft.org)**.

---

## Where InkDraft Fits in an Assistive Technology Toolkit

- **Write large at high zoom without cropping regions:** InkDraft is a native iPadOS 18+ PencilKit notebook (free local writing & PDF annotation; optional $11.99/yr US Cloud sync after an eligible 1-week trial). When connected via its read-only remote MCP server to [Claude](https://claude.ai/directory/inkdraft) or [ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457), the assistant reads the rendered full-page PNGs of the currently open document on request.
- **Explicit ambiguity flagging (`[Verify Symbol]`):** Paired with the open-source [`handwritten-notes-to-anki-obsidian`](https://github.com/BradleyBrewington/student-ai-study-loop/blob/main/skills/handwritten-notes-to-anki-obsidian/SKILL.md) skill, the assistant transcribes steps into clean LaTeX while listing any unclear subscripts or symbols for student confirmation instead of silently guessing.
- **Zero-screenshot revision loop:** After erasing and rewriting a term on the iPad, asking the assistant to recheck fetches only the modified page (`get_document_changes`).

**Important boundaries:** InkDraft is iPadOS 18+ only (English UI), does not record lecture audio (pair with Glean/Notability for audio accommodations), and syncs only the one active open document rather than a full semester archive. *InkDraft for iPad (`inkdraft.org`) is unrelated to `inkdraft.io`.*
