# PELAGOS — Design System

**Status:** Phase 30 shell, lesson, local-learning and audit surfaces implemented; scientific/accessibility review remains visible
**Version:** 0.30.0

## Experience modes

1. **Exploration mode:** cinematic landing, atlas and discovery experiences; restrained motion, strong orientation and clear controls.
2. **Reading mode:** calm, high-contrast, low-distraction lesson pages with persistent progress and references.

The mode is a user choice. Reading pages must not force cinematic effects, and reduced motion overrides both modes.

## Visual language

- Abyssal black and midnight navy provide depth without making long reading tiring.
- Cyan and restrained teal indicate active scientific data and navigation, not decoration.
- Warm white is the primary text surface; amber marks cautions, review status or attention.
- Panels feel like research instruments and field notebooks rather than generic SaaS cards.
- Avoid excessive glassmorphism, gratuitous gradients, dense dashboard grids and motion that competes with text.

## Tokens

```css
:root {
  --color-abyss: #06111b;
  --color-midnight: #0b1e2d;
  --color-surface: #102b3b;
  --color-surface-raised: #153a4e;
  --color-cyan: #5fe7f2;
  --color-teal: #31b7ad;
  --color-amber: #f2bd68;
  --color-warm-white: #f2f5f4;
  --color-muted: #a7bac1;
  --color-danger: #f17e77;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --radius-sm: 0.4rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.25rem;
  --shadow-instrument: 0 16px 48px rgba(0, 0, 0, 0.22);
}
```

The Phase 02 shell uses a bundled-system-font stack with readable fallbacks rather than a remote CDN. Future font bundling remains an asset-license task.

## Layout and responsive behavior

- Mobile: one column, bottom-safe controls, stacked bilingual content.
- Tablet: readable two-column comparison where useful.
- Desktop: content max width 72–84rem; lesson measure approximately 42–70rem; side navigation may remain visible.
- Wide scientific visualizations may scroll horizontally but never hide labels or controls.
- Keyboard focus must remain visible in every mode.

## Component vocabulary

`AppShell`, `SkipLink`, `DepartmentCard`, `LevelRail`, `Breadcrumbs`, `LessonHeader`, `ProgressMeter`, `PrerequisiteGraph`, `BilingualBlock`, `EquationCard`, `ScientificFigure`, `SimulationPanel`, `PlaybackControls`, `SourceList`, `ReviewBadge`, `AssessmentItem`, `Flashcard`, `NoteEditor`, `OfflinePackageCard`, `CareerRelevanceTable`, `EmptyState`, `ErrorState`.

Components must expose semantic states rather than accept arbitrary decoration-only props. A control that is visually present must work or be clearly disabled with an explanation.

Phase 03/04 additions include `LessonHeader`, `BilingualBlock`, `EquationCard`, `ScientificFigure`, `AnimationPlayer`, `AssessmentItem`, `Flashcard`, `StudyTools`, `DashboardMetric`, `OfflinePackageCard`, `PlannerGoal` and `DataSafetyPanel`. All learner-data surfaces are explicitly local; empty states are preferred to invented progress.

## Typography and scientific notation

Use a clear hierarchy with generous line height for long-form text. Use semantic headings in order. Equations, symbols and units must remain copyable and readable at zoom. Do not encode meaning by color alone.

## Motion

- Motion explains state or mechanism: current flow, acoustic ray path, survey line, orbital path or progress transition.
- Every animation has pause/restart and a static alternative where applicable.
- `prefers-reduced-motion: reduce` disables non-essential transforms and replaces continuous motion with step states.
- Keep landing-page motion short and interruptible; never auto-play a noisy or distracting simulation.

## Accessibility target

Target WCAG 2.2 AA practices: keyboard operation, focus order, contrast, labels, captions, alt text, semantic landmarks, screen-reader announcements for simulation state and no dependence on color or hover. Test at 200% zoom and with reduced motion.

