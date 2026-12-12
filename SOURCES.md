# PELAGOS — Scientific Sources and Verification Strategy

**Status:** Phase 01 verification framework and source requirements established; individual lesson claims not yet reviewed
**Version:** 0.2.0
**Date:** 2026-12-12

This document is a source registry, not a claim that every listed institution has reviewed PELAGOS. Source records must be completed with the exact page/document title, stable URL or DOI, access date, version/publication date and the claims they support before content is marked `Scientifically reviewed`.

## Source hierarchy

1. Primary official standards, observations, technical documentation and institutional education pages.
2. Peer-reviewed open-access papers and datasets with stable DOI/repository records.
3. University or professional educational material used only when scope and authorship are clear.
4. Secondary explainers only for orientation, never as sole support for safety, standards, quantitative claims, careers or admissions.

No source is accepted solely because it appears in a search result. Claims must be traceable to a specific passage, table, equation, dataset or standard section.

## Priority source families

The initial registry follows the project specification:

- NOAA — ocean observations, ocean science, hydrography and education.
- IHO — hydrographic standards and charting context.
- UNESCO-IOC — ocean science and observing context.
- GEBCO — global bathymetry and seafloor mapping datasets.
- NASA and ESA — Earth observation, astronomy and space science.
- ISRO — Indian space science and mission context.
- NIOT and INCOIS — Indian ocean technology, observing and ocean information context.
- WHOI, MBARI, Schmidt Ocean Institute and OceanX — research technology and expedition examples, subject to exact-source verification.
- Official instrument documentation — model/version-specific equipment behavior and specifications.

## Claim record

Future source records should conform to:

```ts
interface SourceRecord {
  id: string;
  authority: string;
  title: string;
  urlOrDoi: string;
  sourceType: 'standard' | 'official-data' | 'technical-doc' | 'peer-reviewed' | 'educational';
  publicationOrVersionDate?: string;
  accessedDate: string;
  supportsClaimIds: string[];
  scopeAndLimitations: string;
  reviewStatus: 'candidate' | 'checked' | 'approved' | 'superseded';
}
```

## Verification procedure

1. Record the claim in the review queue with a stable claim ID.
2. Locate a primary or peer-reviewed source and record the exact citation.
3. Check units, definitions, dates, geographic scope, model assumptions and version.
4. Compare the English and Hinglish wording for scientific parity.
5. Record reviewer, date and any uncertainty or disagreement.
6. Link the source to lessons, simulations or career records.
7. Reopen time-sensitive claims on the documented review date.

## Time-sensitive evidence

Careers, salaries, scholarships, admissions, professional requirements, equipment availability and current missions require publication/access dates, eligibility limitations and a review reminder. They must never be presented as universal or permanent facts.

## Current registry status

No individual scientific claim is marked approved in this foundation phase. The curriculum manifest assigns source-family requirements to every department, module and lesson blueprint. Those requirements are an authoring queue, not a citation or a scientific review.

## Phase 01 source decisions

- The manifest requires authoritative source families appropriate to each discipline rather than copying one generic source list to every department.
- Exact URLs, document versions, access dates and claim mappings belong in content reference records when a lesson is authored.
- Current, time-sensitive career and funding information remains explicitly date-bound and is not represented in the blueprint as a factual claim.

