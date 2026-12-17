import katex from 'katex';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const lessonDirectory = path.join(root, 'content', 'lessons');
const projectDirectory = path.join(root, 'content', 'projects');
const departmentIds = Array.from({ length: 24 }, (_, index) => `D${String(index + 1).padStart(2, '0')}`);
const errors = [];
const warnings = [];
const seen = new Map();
let identicalLocalizedCount = 0;

function recordIssue(collection, message) {
  const previous = seen.get(`${collection}:${message}`);
  if (previous) return;
  seen.set(`${collection}:${message}`, true);
  if (collection === 'error') errors.push(message);
  else warnings.push(message);
}

function uniqueIds(items, kind, getId = (item) => item?.id) {
  const ids = new Set();
  for (const item of items) {
    const id = getId(item);
    if (typeof id !== 'string' || !id) recordIssue('error', `${kind}: missing ID`);
    else if (ids.has(id)) recordIssue('error', `${kind}: duplicate ID ${id}`);
    else ids.add(id);
  }
  return ids;
}

function stableReusableIds(items, kind, getId = (item) => item?.id) {
  const records = new Map();
  for (const item of items) {
    const id = getId(item);
    if (typeof id !== 'string' || !id) recordIssue('error', `${kind}: missing ID`);
    else if (records.has(id) && records.get(id) !== JSON.stringify(item)) recordIssue('error', `${kind}: reused ID ${id} has conflicting definitions`);
    else records.set(id, JSON.stringify(item));
  }
  return new Set(records.keys());
}

function checkLocalized(value, location) {
  if (!value || typeof value !== 'object') return;
  if ('en' in value || 'hinglish' in value) {
    const hasText = (candidate) => (typeof candidate === 'string' && Boolean(candidate.trim())) || (Array.isArray(candidate) && candidate.length > 0 && candidate.every((item) => typeof item === 'string' && item.trim())) || (candidate && typeof candidate === 'object' && Object.keys(candidate).length > 0);
    if (!hasText(value.en)) recordIssue('error', `${location}: missing English text`);
    if (!hasText(value.hinglish)) recordIssue('error', `${location}: missing Hinglish text`);
    if (JSON.stringify(value.en) === JSON.stringify(value.hinglish)) identicalLocalizedCount += 1;
  }
  if (Array.isArray(value)) value.forEach((item, index) => checkLocalized(item, `${location}[${index}]`));
  else Object.entries(value).forEach(([key, item]) => checkLocalized(item, `${location}.${key}`));
}

function checkUrl(value, location) {
  if (typeof value !== 'string') {
    recordIssue('error', `${location}: missing reference URL/DOI`);
    return;
  }
  try {
    const parsed = new URL(value);
    if (!['http:', 'https:'].includes(parsed.protocol)) recordIssue('error', `${location}: unsupported URL protocol`);
  } catch {
    if (!/^10\.\d{4,9}\//.test(value)) recordIssue('error', `${location}: invalid URL or DOI ${value}`);
  }
}

const manifest = readJson('curriculum/manifest.json');
const summary = readJson('curriculum/summary.json');
const catalog = summary.departments.flatMap((department) => department.levels.flatMap((level) =>
  level.modules.map((module) => ({ ...module, departmentId: department.id, levelId: level.id }))));
const schema = readJson('content/schema.json');
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);
const lessonFiles = fs.readdirSync(lessonDirectory).filter((file) => file.endsWith('.json')).sort();
const lessons = lessonFiles.map((file) => ({ file, record: readJson(path.join('content/lessons', file)) }));
const projectFiles = fs.readdirSync(projectDirectory).filter((file) => file.endsWith('.json')).sort();
const projects = projectFiles.map((file) => ({ file, record: readJson(path.join('content/projects', file)) }));

if (manifest.departments.length !== 24) recordIssue('error', `Curriculum manifest has ${manifest.departments.length} departments; expected 24.`);
uniqueIds(manifest.departments, 'manifest department');
const manifestLessonIds = [];
for (const department of manifest.departments) {
  if (!departmentIds.includes(department.id)) recordIssue('error', `Unknown department ${department.id}`);
  for (const level of department.levels ?? []) {
    for (const module of level.modules ?? []) {
      for (const chapter of module.chapters ?? []) {
        for (const lesson of chapter.lessons ?? []) {
          manifestLessonIds.push(lesson.id);
          if (!lesson.id.startsWith(chapter.id + '-') || !chapter.id.startsWith(module.id + '-') ||
              !module.id.startsWith(level.id + '-') || !level.id.startsWith(department.id + '-')) {
            recordIssue('error', 'Inconsistent hierarchy for ' + lesson.id);
          }
        }
      }
    }
  }
}
uniqueIds(manifestLessonIds.map((id) => ({ id })), 'manifest lesson');
const manifestLessonSet = new Set(manifestLessonIds);

const lessonIds = uniqueIds(lessons.map(({ record }) => record), 'authored lesson');
uniqueIds(catalog, 'catalogue lesson', (module) => module.lesson?.id);
if (catalog.length !== lessons.length || summary.policy.authoredLessonCount !== lessons.length ||
    manifest.policy.authoredLessonCount !== lessons.length) recordIssue('error', 'Stale lesson count. Regenerate curriculum.');
for (const id of manifestLessonSet) if (!lessonIds.has(id)) recordIssue('error', 'Missing authored lesson ' + id);

const prerequisites = new Map();
const shortTranslations = [];
let equationCount = 0;
for (const { file, record } of lessons) {
  const location = `content/lessons/${file}`;
  if (!validate(record)) recordIssue('error', `${location}: schema validation failed (${validate.errors?.length ?? 0} errors)`);
  if (!manifestLessonSet.has(record.id)) recordIssue('error', `${location}: lesson ID is absent from curriculum manifest`);
  if (record.file && record.file !== file) recordIssue('warning', `${location}: internal file metadata differs from filename`);
  for (const field of ['objectives', 'examples', 'media', 'animations', 'assessments', 'flashcards', 'references']) {
    if (!Array.isArray(record[field]) || record[field].length === 0) recordIssue('error', `${location}: missing ${field}`);
  }
  checkLocalized(record, location);
  const module = catalog.find((item) => item.lessonId === record.id);
  const requires = (record.prerequisites ?? []).filter((item) => item.kind === 'lesson').map((item) => item.id);
  prerequisites.set(record.id, requires);
  for (const id of [...requires, ...record.relatedLessonIds ?? []]) {
    if (!lessonIds.has(id) || id === record.id) recordIssue('error', location + ' invalid lesson link ' + id);
  }
  const { id, title, difficulty, estimatedMinutes, status } = record;
  const labs = (record.laboratories ?? []).map(({ id, kind, title }) => ({ id, kind, title }));
  const bytes = fs.statSync(path.join(lessonDirectory, file)).size;
  if (file !== id + '.json' || module?.id !== record.moduleId || module?.departmentId !== record.departmentId ||
      module?.chapterId !== record.chapterId || !module?.id.startsWith(module.levelId + '-') ||
      JSON.stringify(module?.lesson) !== JSON.stringify({ id, title, difficulty, estimatedMinutes, status, bytes, requires, labs })) {
    recordIssue('error', location + ' does not match the catalogue. Regenerate curriculum.');
  }
  const textSize = (language) => record.language?.[language]?.sections?.flatMap((section) => section.paragraphs).join(' ').length ?? 0;
  if (textSize('hinglish') < textSize('en') * 0.5) shortTranslations.push(id);
  for (const equation of record.equations ?? []) {
    equationCount++;
    try {
      if (Array.from(equation.latex).some((c) => c.charCodeAt(0) < 32)) throw new Error('Control character');
      katex.renderToString(equation.latex, { displayMode: true, throwOnError: true, trust: false, strict: 'ignore' });
    } catch (error) {
      recordIssue('error', location + ' equation ' + equation.id + ' ' + error.message);
    }
  }
  for (const reference of record.references ?? []) {
    checkUrl(reference.urlOrDoi, `${location} reference ${reference.id}`);
    if (!reference.reviewStatus) recordIssue('error', `${location} reference ${reference.id}: missing review status`);
  }
  const animationIds = uniqueIds(record.animations ?? [], `${record.id} animation`);
  for (const animation of record.animations ?? []) {
    if (!animation.staticFallback || !animation.limitations?.length) recordIssue('error', `${location} animation ${animation.id}: missing static fallback or limitations`);
    if (!animation.frames?.length) recordIssue('error', `${location} animation ${animation.id}: missing frames`);
    if (!animation.controls?.length) recordIssue('error', `${location} animation ${animation.id}: missing controls`);
    for (const frame of animation.frames ?? []) if (!frame.id || !frame.label || !frame.detail) recordIssue('error', `${location} animation ${animation.id}: incomplete frame`);
    if (animationIds.has(animation.id) === false) recordIssue('error', `${location} animation ${animation.id}: invalid local ID`);
  }
  const mediaAnimationIds = new Set((record.animations ?? []).map((animation) => animation.id));
  for (const media of record.media ?? []) {
    if (media.animationId && !mediaAnimationIds.has(media.animationId)) recordIssue('error', `${location} media ${media.id}: missing animation ${media.animationId}`);
    if (!media.staticFallback || !media.altText) recordIssue('error', `${location} media ${media.id}: missing accessible static alternative`);
  }
  for (const lab of record.laboratories ?? []) {
    if (!lab.staticFallback || !lab.assumptions?.length || !lab.limitations?.length || !lab.sourceRequirement) recordIssue('error', `${location} laboratory ${lab.id}: incomplete model boundary contract`);
  }
  for (const assessment of record.assessments ?? []) {
    if (assessment.type === 'single-choice' && (assessment.options ?? []).filter((option) => option.id === assessment.answer).length !== 1) {
      recordIssue('error', location + ' invalid choice key ' + assessment.id);
    }
    if (assessment.type === 'numeric' && (!Number.isFinite(assessment.answer) || !Number.isFinite(assessment.tolerance) || assessment.tolerance < 0 || !assessment.unit)) recordIssue('error', `${location} assessment ${assessment.id}: invalid numeric grading contract`);
  }
  for (const dataset of record.datasets ?? []) {
    if (dataset.assetPath && !fs.existsSync(path.join(root, dataset.assetPath))) recordIssue('error', `${location} dataset ${dataset.id}: missing asset ${dataset.assetPath}`);
    if (dataset.sourceUrl) {
      if (dataset.sourceUrl.startsWith('content/')) {
        if (!fs.existsSync(path.join(root, dataset.sourceUrl))) recordIssue('error', `${location} dataset ${dataset.id}: missing local source ${dataset.sourceUrl}`);
        else warnings.push(`${location} dataset ${dataset.id}: local source path is not an external citation; retain provenance and licence text.`);
      } else checkUrl(dataset.sourceUrl, `${location} dataset ${dataset.id}`);
    }
  }
}

const finished = new Set();
const visiting = new Set();
function checkPrerequisites(id) {
  if (visiting.has(id)) return recordIssue('error', 'Prerequisite cycle through ' + id);
  if (finished.has(id)) return;
  visiting.add(id);
  for (const next of prerequisites.get(id) ?? []) checkPrerequisites(next);
  visiting.delete(id);
  finished.add(id);
}
for (const id of lessonIds) checkPrerequisites(id);
if (shortTranslations.length) warnings.push('Hinglish explanation under half the English text length. Review ' + shortTranslations.join(', '));

for (const { file, record } of projects) {
  if (!validate(record)) recordIssue('error', `content/projects/${file}: schema validation failed`);
}

const allAnimations = lessons.flatMap(({ record }) => record.animations ?? []);
const allMedia = lessons.flatMap(({ record }) => record.media ?? []);
const allLabs = lessons.flatMap(({ record }) => record.laboratories ?? []);
const allAssessments = lessons.flatMap(({ record }) => record.assessments ?? []);
const allFlashcards = lessons.flatMap(({ record }) => record.flashcards ?? []);
uniqueIds(allAnimations, 'animation');
uniqueIds(allMedia, 'media');
stableReusableIds(allLabs, 'laboratory');
uniqueIds(allAssessments, 'assessment');
uniqueIds(allFlashcards, 'flashcard');

const routesSource = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const declaredRoutes = new Set([...routesSource.matchAll(/<Route\s+path="([^"]+)"/g)].map((match) => match[1]));
for (const route of ['/','/dashboard','/planner','/exams','/offline-assistant','/offline','/departments','/careers','/notes','/settings','/design-system','/curriculum','/labs','/library','/formulas']) if (!declaredRoutes.has(route)) recordIssue('error', `Missing application route ${route}`);
const sidebarSource = fs.readFileSync(path.join(root, 'src/components/AcademicSidebar.tsx'), 'utf8');
for (const link of [...sidebarSource.matchAll(/to="([^"]+)"/g)].map((match) => match[1])) if (!declaredRoutes.has(link)) recordIssue('error', `Sidebar link ${link} has no declared route`);

if (!fs.existsSync(path.join(root, 'public/offline-fallback.html'))) recordIssue('error', 'Missing offline fallback document');
if (!fs.existsSync(path.join(root, 'public/404.html'))) recordIssue('error', 'Missing GitHub Pages SPA fallback');
const serviceWorker = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
if (!serviceWorker.includes('pelagos-shell-v30') || !serviceWorker.includes('pelagos-content-v30')) recordIssue('error', 'Service worker cache version is not Phase 30');
if (!fs.existsSync(path.join(root, '.github/workflows/deploy-pages.yml'))) recordIssue('error', 'Missing GitHub Pages deployment workflow');

warnings.push(`Exact English/Hinglish matches are intentionally reported for review because technical labels and proper names may be valid: ${identicalLocalizedCount} localized nodes.`);
warnings.push(`Simulation audit covers ${allAnimations.length} animation instances and ${allLabs.length} laboratory instances across ${new Set(allLabs.map((lab) => lab.kind)).size} laboratory kinds. Inline UI models are not yet all extracted into independently testable pure functions.`);
warnings.push('Reference URL syntax was validated locally; live reachability, source passage verification and licence compatibility still require dated human review.');
warnings.push('Contrast, screen-reader announcement quality and real-device tablet testing require a manual accessibility pass in addition to automated route and keyboard checks.');

const audit = {
  status: errors.length ? 'FAIL' : 'PASS_WITH_REVIEW',
  counts: {
    departments: manifest.departments.length,
    levels: manifest.departments.reduce((sum, department) => sum + (department.levels?.length ?? 0), 0),
    manifestLessons: manifestLessonIds.length,
    authoredLessons: lessons.length,
    projects: projects.length,
    animations: allAnimations.length,
    laboratories: allLabs.length,
    laboratoryKinds: new Set(allLabs.map((lab) => lab.kind)).size,
    assessments: allAssessments.length,
    flashcards: allFlashcards.length,
    references: lessons.reduce((sum, { record }) => sum + (record.references?.length ?? 0), 0),
  },
  checks: {
    manifestLessonCoverage: manifestLessonIds.filter((id) => lessonIds.has(id)).length,
    schemaValidatedLessons: lessons.filter(({ record }) => validate(record)).length,
    routeDeclarations: declaredRoutes.size,
    parsedBlockEquations: equationCount,
    shortTranslationFlags: shortTranslations.length,
    uniqueEnglishPrompts: new Set(allAssessments.map((item) => item.prompt.en.trim())).size,
    uniqueReferenceTargets: new Set(lessons.flatMap(({ record }) => record.references.map((item) => item.urlOrDoi))).size,
  },
  errors: [...new Set(errors)],
  warnings: [...new Set(warnings)],
};
console.log(JSON.stringify(audit, null, 2));
if (errors.length) process.exitCode = 1;
