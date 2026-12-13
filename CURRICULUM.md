# PELAGOS — Curriculum Manifest

**Status:** Phase 01 blueprint remains canonical; 132 substantive lesson packages are authored but none are published
**Version:** 0.16.0
**Generated manifest:** [curriculum/manifest.json](curriculum/manifest.json)
**Generator:** [scripts/generate-curriculum.mjs](scripts/generate-curriculum.mjs)

## Purpose

This is the academic contract for all 24 departments. The machine-readable manifest contains stable department, learning-level, module, chapter and lesson IDs; prerequisite references; difficulty; estimated study time; learning-objective requirements; career relevance and source requirements.

The 264 lesson records in the generated manifest are **inventory blueprints**, not 264 authored lessons. Each module currently has one integrated lesson blueprint so the hierarchy and dependency graph are explicit without producing superficial definition pages. `authoredLessonCount` remains `0` until a substantive bilingual content package passes review.

The current authored set is deliberately smaller than the blueprint: five reference lessons plus eleven D01 Oceanography & Ocean Science lessons, eleven D02 Marine Geology & Geophysics lessons, eleven D03 Hydrography & Ocean Mapping lessons, eleven D04 GIS & Geospatial Engineering lessons, eleven D05 Satellite Remote Sensing lessons, eleven D06 Underwater Acoustics & Sonar lessons, eleven D07 Navigation & Positioning Systems lessons, eleven D08 Marine Robotics & Autonomous Systems lessons, eleven D09 Submarines & Manned Submersibles lessons, eleven D16 Engineering Mathematics lessons, eleven D17 Applied Physics & Fluid Mechanics lessons and eleven D18 Electronics, Control & Instrumentation lessons (132 packages total). All authored packages remain `needs-verification` until the human scientific, bilingual and accessibility review gate is recorded.

## Stable ID convention

- Department: `D01`–`D24`.
- Learning level: `Dxx-L1` through `Dxx-L4`.
- Module: `Dxx-Ly-Mnn`.
- Chapter: `Dxx-Ly-Mnn-Cnn`.
- Lesson: `Dxx-Ly-Mnn-Cnn-Lnn`.
- Concepts: named foundation IDs such as `FOUNDATION-QUANTITIES-UNITS`.
- Assessments and content records follow `content/schema.json`.

Module numbering is stable within a department and continues across L1–L4. IDs are never reused after retirement.

## Learning levels

| Level | Difficulty | Typical lesson time | Purpose |
|---|---|---:|---|
| L1 Explorer | Introductory | 25 minutes | Intuition, vocabulary, observation and safe boundaries |
| L2 Practitioner | Intermediate | 45 minutes | Undergraduate theory, equipment and practical interpretation |
| L3 Specialist | Advanced | 60 minutes | Deeper mathematics, uncertainty and systems integration |
| L4 Researcher | Research | 75 minutes | Literature, research design and advanced optional exploration |

Estimated hours in the manifest are planning estimates for a module, not promises of course credit. Actual study time is measured only after learner activity exists.

## Department coverage

| ID | Department | Track | Blueprint modules | Detailed source family |
|---|---|---|---:|---|
| D01 | Oceanography & Ocean Science | Ocean core | 11 | NOAA, UNESCO-IOC, open literature |
| D02 | Marine Geology & Geophysics | Ocean core | 11 | NOAA/NCEI, GEBCO, geophysics literature |
| D03 | Hydrography & Ocean Mapping | Ocean core | 11 | IHO, NOAA, GEBCO |
| D04 | GIS & Geospatial Engineering | Ocean core | 11 | OGC, mapping authorities, geospatial literature |
| D05 | Satellite Remote Sensing | Ocean core | 11 | NASA Earthdata, ESA, dataset documentation |
| D06 | Underwater Acoustics & Sonar | Ocean core | 11 | NOAA, instrument documentation, acoustics literature |
| D07 | Navigation & Positioning Systems | Ocean core | 11 | IHO, official positioning documentation, estimation literature |
| D08 | Marine Robotics & Autonomous Systems | Ocean core | 11 | WHOI/MBARI-style research sources, official documentation |
| D09 | Submarines & Manned Submersibles | Ocean core | 11 | Official research-submersible sources, engineering literature |
| D10 | Oceanographic Instruments & Sensors | Ocean core | 11 | Instrument documentation, observing guidance, metrology |
| D11 | Research Vessels & Maritime Operations | Ocean core | 11 | Official vessel/maritime sources, documented cases |
| D12 | Offshore & Subsea Engineering | Ocean core | 11 | Engineering guidance, standards, subsea literature |
| D13 | Marine Biology, Ecology & Conservation | Ocean core | 11 | NOAA, UNESCO-IOC/conservation authorities, ecology literature |
| D14 | Artificial Intelligence for Ocean Exploration | Technology core | 11 | Dataset documentation, ML literature, responsible-AI guidance |
| D15 | Marine Data Science & Scientific Computing | Technology core | 11 | Dataset documentation, NIST/ISO where relevant, methods literature |
| D16 | Engineering Mathematics | Technology core | 11 | NIST/BIPM, open university references, numerical methods |
| D17 | Applied Physics & Fluid Mechanics | Technology core | 11 | NIST/BIPM, open physics references, oceanography literature |
| D18 | Electronics, Control & Instrumentation | Technology core | 11 | Component documentation, IEC/IEEE context, engineering references |
| D19 | Diving, Safety & Expedition Readiness | Technology core | 11 | Official safety authorities, institutional systems, incident literature |
| D20 | Scientific Research & Expedition Planning | Technology core | 11 | Open-science guidance, methods literature, data/ethics docs |
| D21 | Astronomy & Astrophysics | Optional beyond-ocean | 11 | NASA, ESA, astronomy literature |
| D22 | Aviation & Aeronautical Science | Optional beyond-ocean | 11 | NASA aeronautics, aviation authorities, aeronautics literature |
| D23 | Space Science & Exploration Technology | Optional beyond-ocean | 11 | NASA, ESA, ISRO, space-science literature |
| D24 | Career, Higher Studies & Financial Growth | Career | 11 | Dated official university, employer and scholarship sources |

## Blueprint fields

Every module and lesson blueprint includes:

- stable ID and hierarchy path;
- difficulty and estimated study time;
- resolvable prerequisite concept references;
- three non-trivial learning-objective requirements;
- career relevance with `Essential`, `Recommended`, `Optional` or `Specialist-only` classification;
- authoritative source-family requirements;
- explicit `blueprint` status.

## Validation contract

Run:

```sh
node scripts/generate-curriculum.mjs
node scripts/validate-curriculum.mjs
node scripts/validate-dependency-graph.mjs
```

Validation rejects duplicate IDs, missing department definitions, missing prerequisite concepts, empty modules/chapters/lessons, incomplete source/career fields and dependency cycles. It does not mark content scientifically reviewed; that requires the source and human-review workflow in `SOURCES.md` and `CONTENT_STANDARDS.md`.

