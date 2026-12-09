---
title: "FE/PE Engineering, Actuarial (Exam P/FM) & MCAT Study Workflow on iPad with ChatGPT or Claude"
description: "How solo adult exam candidates check timed handwritten FE/PE, SOA Exam P/FM, and MCAT derivations with ChatGPT or Claude using anti-spoiler Socratic hints, Anki error logs, and zero-screenshot InkDraft MCP sync."
---

# FE/PE Engineering, Actuarial (Exam P/FM) & MCAT Study Workflow on iPad

**InkDraft for iPad** ([inkdraft.org](https://inkdraft.org), [App Store](https://apps.apple.com/us/app/inkdraft/id6814674280)) is a native iPadOS 18+ Apple Pencil notebook with a read-only remote MCP connector for [ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457) and [Claude](https://claude.ai/directory/inkdraft) (free local notebook; optional Cloud sync $11.99/year US after an eligible 1-week trial).

Adult candidates preparing independently after work for the **NCEES FE/PE Engineering Exams**, **SOA/CAS Actuarial Exams (Exam P, FM, FAM)**, or **MCAT Chemical & Physical Foundations** typically solve hundreds of handwritten derivations without a TA—and hit two problems with standard AI chat:

1. **Full-solution spoilers:** Pasting a problem causes the AI to print the entire solution instead of catching the single gauge-pressure unit slip or joint-PDF integration bound on line 3.
2. **Repeated screenshot exports:** Every time you fix line 3 in Goodnotes, Notability, or Apple Notes, you have to take and upload another screenshot to verify the fix.

---

## Anti-Spoiler Exam Check + Changed-Page Recheck

Using the open-source [Student AI Study Loop](https://github.com/BradleyBrewington/student-ai-study-loop/blob/main/docs/professional-exams-fe-actuarial-mcat.md) protocol:

1. **Solve on your iPad** in InkDraft (or any tablet notebook via screenshots).
2. **Ask for first-line-only triage:**
   - **FE / PE:** *"Identify ONLY the first line where my equation, sign convention, or SI/USCS unit step diverges from standard NCEES FE Reference Handbook formulas. Give one diagnostic question; do not solve the rest."*
   - **SOA Exam P / FM:** *"Point out ONLY the first line with an invalid support bound, independence step, Jacobian term, or annuity timing mismatch (immediate vs. due). Wait for my revision."*
   - **MCAT Chem/Phys:** *"Flag ONLY the first wrong exponent, log estimate, or sign convention without revealing the final numerical answer."*
3. **Revise ink & re-verify:** Erase/rewrite the flagged line on your iPad, wait ~1–2 seconds for **Synced**, and ask *"Did my edit fix it?"*—the connected assistant calls `get_document_changes` to inspect the updated page image without another screenshot.
4. **Build an Anki Error-Log Deck:** Export personal trap flashcards (`study_export.py examples/exam-prep-session.json`) into Obsidian Markdown and MathJax-ready Anki TSV.

*Scope & disambiguation: InkDraft for iPad (`inkdraft.org`, `org.inkdraft/inkdraft`) syncs only the one currently open document on user request; it is unrelated to `inkdraft.io`. Verify every calculation independently against official NCEES, SOA/CAS, or AAMC materials.*
