# PELAGOS Content Packages

Content is separated from React components and scientific model code. `../content/schema.json` is the presentation-independent contract for lessons, formulas, diagrams, simulations, assessments, flashcards, references and practical projects. Five Phase 03 lesson packages currently live in `lessons/`; they are learner-facing but remain `needs-verification` until human review.

## Authoring rules

- Inventory records in `curriculum/manifest.json` are blueprints, not lessons.
- A lesson must have complete English and natural Roman-script Hinglish, objective parity, source links, assumptions, limitations, career relevance and at least one meaningful visual record.
- A simplified model must identify its variables, units, assumptions and limitations.
- `scientifically-reviewed` requires an identified human reviewer and approved source records; a checked URL is not the same as scientific review.
- Subjective assessments are self-assessed or reviewer-assessed. They must not be presented as automatically judged with human-level accuracy.
- Invalid lesson JSON is excluded from the runtime registry and shown as a content-integrity error; it is never silently treated as an empty lesson.
