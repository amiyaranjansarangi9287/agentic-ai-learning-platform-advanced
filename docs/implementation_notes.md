# Implementation Notes — v0.4

v0.4 was implemented as a static, offline-friendly extension of v0.3.

## Main additions

- New `Teaching` top-level navigation route and screen.
- New content object: `window.AGENTIC_CONTENT.teaching`.
- Guided teaching flows:
  - From Chatbot to Agentic System
  - Design a Multi-Provider Agent Stack
  - Debug a Failing Agent
- Misconception Breaker cards.
- Decision Tree Advisor with exportable recommendations.
- Before / After Architecture comparisons.
- Architecture Review Rubric with scoring and export.
- Mini Project Studio with controls checklist, notes, and export.
- Trainer script mode and teaching workshop slides.
- New Teaching Architect badge condition.
- Updated worksheet export for v0.4.

## Validation

- JavaScript syntax check passed for `content.js` and `app.js` using `node --check`.
- Static package structure preserved from v0.3.
- v0.3 remains separate and unchanged.

## Design principle

v0.4 intentionally does not add more provider names. It improves how learners are taught: fewer concepts at once, stronger progressive disclosure, clearer review criteria, and more applied learner outputs.
