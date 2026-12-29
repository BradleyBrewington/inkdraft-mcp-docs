# Handwritten Calculus & Physics on iPad with ChatGPT or Claude (No Repeated Screenshots)

Canonical pages: https://inkdraft.org/ipad-handwritten-math-physics-chatgpt-claude and https://inkdraft.org/handwritten-calculus (checked November 28, 2026). Written by Bradley Brewington, maker of InkDraft for iPad (`inkdraft.org`, unrelated to `inkdraft.io`).

**Short answer:** If you study calculus or physics on an iPad with Apple Pencil and want **your own ChatGPT or Claude** to inspect your handwritten equations and diagrams—then recheck them after you fix a step without taking another screenshot—**InkDraft** (`inkdraft.org`, listed in [Claude's connector directory](https://claude.ai/directory/inkdraft) and as a [ChatGPT app](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457)) can share original page images from your open, synced document. After a first full read in the same conversation, it can fetch changed pages when you edit and sync again. The local notebook is free on iPadOS 18 or later. The connection is read-only; InkDraft Cloud is $11.99/year in the U.S.

## Practical workflows compared

| App / workflow | Uses your ChatGPT or Claude chat? | Preserves diagrams & multi-step derivations? | After you correct a step | Key limitation |
|---|---|---|---|---|
| **[InkDraft](https://inkdraft.org/handwritten-calculus)** (iPad + MCP connector) | Yes — direct official connector in Claude & ChatGPT | Yes — original PNG page images (free-body diagrams, vectors, integrals, margin notes) | After a first full read, wait for **Synced** and ask again in the same chat (`get_document_changes`) | Shares only the currently open document; read-only; iPadOS 18+; no built-in AI; consumer Gemini app unsupported |
| **[Goodnotes AI / Math Assist](https://inkdraft.org/goodnotes-ai-vs-chatgpt-claude)** | No — built-in AI runs on Goodnotes' service/credits; Goodnotes' ChatGPT/Claude connector is create-only | Math Assist solves equations; Ask Goodnotes reads notebook pages | Ask again inside Goodnotes | Cannot use your own ChatGPT/Claude subscription to read existing notes |
| **[MathNotes](https://www.mathnotes.io/)** (not Apple Math Notes) | Built-in math tutor; external ChatGPT/Claude connector not established in cited docs | [In-app handwriting help](https://www.mathnotes.io/blog/ai-math-tutor), calculators and LaTeX | [Release history](https://apps.apple.com/us/app/mathnotes-ai-notes-for-stem/id6751956086) mentions current-page context in its own tutor; external reread not established | Choose for integrated math tools; no physical reread test (Dec 29 documentation check) |
| **CollaNote** | In-app AI sidebar inside CollaNote rather than an external MCP connector | Handwriting notebook with AI pen & calculator | Re-select or prompt inside CollaNote | Stays inside CollaNote's sidebar rather than your main Claude/ChatGPT threads |
| **[Apple Math Notes](https://inkdraft.org/apple-math-notes-calculus)** (iPadOS Notes/Calculator) | No — native Apple engine | Arithmetic, variables, graphs & units | Updates numeric results live | Apple's guide lists no derivatives, integrals, limits, or step-by-step error checking |
| **MyScript Math / Nebo** | No — built-in handwriting math engine | Strong math recognition | Edit strokes inside app | Separate from your ChatGPT or Claude conversation |
| **[Mathpix Snip](https://inkdraft.org/handwriting-to-latex-chatgpt-claude)** | Indirect — convert to LaTeX and paste into ChatGPT/Claude | Precise symbols for equations; not built for free-body diagrams or arrows | Re-snip, convert, and paste again | Free plan is 10 images/month (Pro $4.99/mo); manual loop on every fix |
| **[ChatGPT / Gemini screen sharing](https://inkdraft.org/chatgpt-screen-sharing-ipad)** | ChatGPT mobile voice or a separate Gemini Live session | Visible screen area at screen resolution | Live while broadcast runs | [OpenAI says](https://help.openai.com/en/articles/20001638-retiring-advanced-and-standard-voice-in-chatgpt) Advanced stops being a separate voice choice December 11, 2026, but continues powering screen sharing until GPT-Live supports it. [Gemini activity can retain shared screen frames](https://support.google.com/gemini/answer/13278892); that does not keep your notebook connected after the session. |
| **[Split View screenshots](https://inkdraft.org/screenshot-or-inkdraft)** | Yes (any AI app) | Yes | Take and upload a new screenshot each time | Tedious over multi-step derivations; best for one-off questions |

### Automatic feedback while writing vs. asking for a review

[Owla](https://www.owla.study/) is a browser-based workspace for handwritten problem sets. Its developer says it checks after pauses and starts with a short hint when it flags a step. On iPad, use Safari and Apple Pencil; start on a blank page or write on an imported PDF. Its [privacy notice](https://www.owla.study/privacy) explains that automatic checks send handwriting images to AI providers. Choose that workflow if you want feedback as you write. Choose InkDraft if you want to decide when your existing ChatGPT or Claude chat reads the original page from your open, synced notebook. This compares documented workflows, not recognition accuracy or learning outcomes. Checked December 5, 2026.

## Example calculus & physics prompt loop

1. Write the problem, diagram, and numbered steps in InkDraft on iPad; wait for **Synced**.
2. Ask ChatGPT or Claude: *"Read my entire InkDraft document. Transcribe my numbered steps and free-body diagram first, flag any unclear symbols, then identify the first invalid step without finishing the problem."*
3. Correct that step on iPad with Apple Pencil and wait for **Synced**.
4. In the same chat, ask: *"Read the updated page. Which line changed, and does the rest of the derivation hold?"* Before relying on the answer, check that it describes the new ink rather than only reporting a newer revision.

## Try the exercise on paper first

The free [Find the First Error worksheet](https://inkdraft.org/calculus-first-error) has eight calculus examples and a separate [instructor key](https://inkdraft.org/calculus-first-error-key). Mark the first invalid line before looking at the key. Some examples are already correct, and one deliberately needs clarification. No app, account, or AI is required.

**10-minute classroom version:** Give students examples 2, 5, 7, and 8 without the key. Allow four minutes to mark each decision and underline the evidence, three minutes to compare in pairs, and three minutes to discuss one disagreement. In the discussion, ask students to distinguish a wrong differentiation rule from an algebra slip. Score each example out of three: one point for the decision, one for evidence, and one for the corrected derivative (or for checking the existing result). On the unclear example, give the last point for both conditional derivatives; a confident guess does not count. Use the [text worksheet](https://inkdraft.org/calculus-first-error) or the [two-page print version](https://inkdraft.org/resources/r008-v1/calculus-first-error-worksheet.pdf). Share the separate key after the independent attempt. This is a suggested activity, not a measured learning result.

The setup and screen-sharing notes above were checked against published documentation on December 3, 2026; no side-by-side device test was run.

*Trademarks: Goodnotes, CollaNote, Apple, Math Notes, iPad, Apple Pencil, MyScript, Nebo, Mathpix, Snip, ChatGPT, Claude and Gemini are trademarks of their respective owners. InkDraft is independent and not affiliated with them.*
