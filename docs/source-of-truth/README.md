# Source of truth

When anyone (person or AI assistant) says **"refer to the PRD"** or **"refer to the HTML / wireframe"**, use these two files. They are internal documents, so they are **not stored in Git** (they are git-ignored). Each contributor keeps them locally in this folder.

| Say | Save the file as | What it is |
|---|---|---|
| "the PRD" | `docs/source-of-truth/alpha-mvp-prd.pdf` | "Alpha MVP Scenario - Overview": story ID in, reviewed PR out, humans approve only at HITL gates. Defines the steps, the three HITL gates and the platform controls. |
| "the HTML" / "the wireframe" | `docs/source-of-truth/aava-unified-inbox-wireframe.html` | `AAVA-Unified-Inbox_New.html` (Wireframe 2, Concept 1, all 3 surfaces). Visual reference for the inbox, run view and gates. |

If either file is missing in this folder, ask the person to upload it before doing any scenario work, then save it under the name above.

Rules
- Every scenario is written up and diagrammed from the PRD first, agreed, then built. Mark HITL gates in the diagram.
- If the PRD and the wireframe disagree, the PRD wins for behaviour; the wireframe wins for layout intent. Raise it in the PR.
- Never commit these two files.
