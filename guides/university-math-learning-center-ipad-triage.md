---
title: "5-Minute Pre-Tutor Queue Triage for University Math & STEM Learning Centers (iPad + Socratic AI)"
description: "An academic-integrity-safe workflow for university Mathematics, Statistics, Physics, and Engineering drop-in tutoring centers: students catch first-line sign or unit slips while waiting in queue without AI solution spoilers."
---

# 5-Minute Pre-Tutor Queue Triage for University Math & STEM Learning Centers

University drop-in **Mathematics, Statistics, Physics, and Engineering Learning Centers** regularly experience 20–40 minute peak queues where paid peer tutors spend half of a 10-minute table visit tracking down an early negative-sign or parenthesis slip on a student's iPad scratchpad.

The open-source **[Pre-Tutor Queue Triage protocol](https://github.com/BradleyBrewington/student-ai-study-loop/blob/main/docs/tutoring-center-queue-triage.md)** gives students waiting in a drop-in queue a strict **hint-first, anti-spoiler self-check** that works with ordinary screenshots or with **[InkDraft for iPad](https://inkdraft.org)** (free local Apple Pencil notebook on iPadOS 18+; optional $11.99/yr read-only ChatGPT/Claude MCP sync after a 1-week trial).

---

## How Drop-In Students Use It While Waiting for a Peer Tutor

Use this workflow only where the course and tutoring center permit AI assistance. For the optional connected workflow, [download InkDraft on the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280) and follow the [connection guide](../CONNECT.html). On the open document, tap the Document menu (page icon), select Sync, and wait for **Synced** before asking your connected assistant to read it. Ask for a full read once before requesting a changed-page reread in that conversation.

1. **Attempt required first:** The student must have at least 2–3 handwritten lines or a labeled diagram before asking for triage.
2. **Copy-paste the non-spoiler queue prompt** (or load [`socratic-handwriting-tutor`](https://github.com/BradleyBrewington/student-ai-study-loop/blob/main/skills/socratic-handwriting-tutor/SKILL.md)):
   > *"I am waiting for a human peer tutor at my university learning center. Read my handwritten attempt and identify ONLY the first line number where an algebraic, sign, unit, or setup assumption goes off track, or tell me if every written line so far is valid and state what concept comes next. Do NOT solve the problem or write corrected equations—give me one short hint question so I can try fixing that line before my tutor arrives."*
3. **Fix & recheck (or hand off to the human tutor):**
   - If it was a simple sign/arithmetic slip, the student fixes the ink on their iPad (then waits for **Synced** and asks for a changed-page reread in the same chat, or shares a second photo).
   - If it is a genuine conceptual block, the peer tutor arrives to see both the original attempt and the exact line where the student got stuck—spending the entire 10-minute session on conceptual teaching.

---

## Pilot & Evaluation Inquiries for Learning Center Directors

Learning center directors and head TAs evaluating iPad study workflows can review the MIT-licensed prompts at [`BradleyBrewington/student-ai-study-loop`](https://github.com/BradleyBrewington/student-ai-study-loop), check canonical technical facts at [`https://inkdraft.org/facts`](https://inkdraft.org/facts), or contact **The InkDraft team** at `hello@inkdraft.org`.
