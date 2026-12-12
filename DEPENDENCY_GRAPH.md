# PELAGOS — Academic Dependency Graph

**Status:** Phase 01 blueprint; graph validated 2026-12-12

The machine-readable graph is [curriculum/dependency-graph.json](curriculum/dependency-graph.json). An edge `A → B` means that A supplies prerequisite knowledge for B; it is not a claim that the two departments must be taken as a rigid timetable.

## Foundational spine

```text
Engineering Mathematics (D16)
├── Applied Physics & Fluid Mechanics (D17)
│   ├── Oceanography (D01)
│   ├── Marine Geology & Geophysics (D02)
│   ├── Underwater Acoustics & Sonar (D06)
│   ├── Submersibles (D09)
│   └── Offshore & Subsea Engineering (D12)
├── Electronics, Control & Instrumentation (D18)
│   ├── Oceanographic Instruments (D10)
│   ├── Navigation & Positioning (D07)
│   └── Marine Robotics (D08)
├── GIS & Geospatial Engineering (D04)
├── Navigation & Positioning (D07)
├── Underwater Acoustics & Sonar (D06)
├── Marine AI (D14)
└── Marine Data Science (D15)

Oceanography (D01) → Hydrography (D03) → GIS (D04) → Remote Sensing (D05)
Underwater Acoustics (D06) → Navigation (D07) → Robotics (D08)
Instruments (D10) + Robotics (D08) + Data Science (D15) → Marine AI (D14)
Research & Expedition Planning (D20) + Data Science (D15) → Career/Higher Studies (D24)
```

## Graph rules

- Department edges are explanatory learning dependencies, not accreditation requirements.
- Lesson prerequisites may reference a concept, lesson, module or skill; every reference must resolve in the relevant manifest/package.
- Cycles are rejected. A learner may still revisit earlier departments for reinforcement.
- Safety and evidence boundaries remain prerequisites for operationally adjacent topics.
- D21–D23 are optional tracks and do not block the ocean core.
