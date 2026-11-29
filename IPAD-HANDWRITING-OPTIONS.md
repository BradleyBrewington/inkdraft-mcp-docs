# Getting iPad handwriting to ChatGPT or Claude: screenshots, screen sharing, Visual Intelligence, or a connector

Checked November 28, 2026. Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`); the canonical, dated version is https://inkdraft.org/ipad-handwriting-chatgpt-claude.

**Short answer:** for one question about a page, attach a screenshot. To talk it through live, use screen sharing (ChatGPT on supported mobile plans or Gemini Live). If you keep correcting the same handwritten math, physics diagram, or annotated lecture PDF and asking again without re-exporting, a read connector such as **InkDraft** lets ChatGPT or Claude read the original page images of your open iPad document and reread only changed pages after each fix.

| Approach | What the assistant sees | After you correct the page | Notes |
|---|---|---|---|
| **[InkDraft connector](https://inkdraft.org/)** (`org.inkdraft/inkdraft`) | Original PNG images of every synced page of the open iPad document (handwriting, diagrams, annotated PDFs) | Wait for Synced and ask again; `get_document_changes` fetches only changed pages, no screenshot or PDF export | Listed in Claude's connector directory & ChatGPT app directory; iPadOS 18+, read-only, open document only; free local notebook, sync $11.99/year (US); App Store in 147 countries |
| Screenshot or PDF attached to the chat | One frozen image or PDF you chose | Take/export and upload a new copy | Free, any notes app |
| [ChatGPT screen sharing (Advanced voice)](https://inkdraft.org/chatgpt-screen-sharing-ipad) | Your full screen during a voice session | Visible while the session runs | [OpenAI says](https://help.openai.com/en/articles/20001638-retiring-advanced-and-standard-voice-in-chatgpt) Advanced stops being selectable December 11, 2026, but continues to power screen sharing until GPT-Live gains it |
| [Gemini Live screen sharing](https://inkdraft.org/gemini-live-screen-sharing-ipad) | Your full screen during a Live session | Visible while the session runs | The screen is not a live notebook source after sharing ends; [Gemini History can save shared screen frames](https://support.google.com/gemini/answer/13278892) when enabled |
| [Visual Intelligence screenshot → ChatGPT (iPadOS 26)](https://inkdraft.org/visual-intelligence-screenshot-chatgpt-ipad) | One screenshot, via Apple Intelligence | Take a new screenshot | Short answers; not your ChatGPT thread |

InkDraft is listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457). Consumer Gemini app compatibility has not been established. The separate legacy Gemini CLI setup recipe does not establish a verified end-to-end InkDraft connection. Limits and setup: [CONNECT.md](CONNECT.md), https://inkdraft.org/facts.
