import { readFile } from 'node:fs/promises';

const manifest = JSON.parse(await readFile('curriculum/manifest.json', 'utf8'));
const errors = [];
const seen = new Set();
const prerequisites = new Map();
const knownConcepts = new Set(manifest.concepts.map((concept) => concept.id));
const lessonIds = new Set();
const departmentRequiredFields = ['id', 'name', 'focus', 'status', 'sourceRequirements', 'careerRelevance', 'levels'];

function addId(id, kind) {
  if (seen.has(id)) errors.push(`Duplicate ${kind} ID: ${id}`);
  seen.add(id);
}

for (const department of manifest.departments) {
  for (const field of departmentRequiredFields) if (!(field in department)) errors.push(`${department.id ?? 'unknown'} missing department field ${field}`);
  addId(department.id, 'department');
  if (!department.sourceRequirements.length || !department.careerRelevance.length) errors.push(`${department.id} has incomplete source or career requirements`);
  for (const level of department.levels) {
    addId(level.id, 'level');
    if (!level.modules.length) errors.push(`${level.id} has no modules`);
    for (const module of level.modules) {
      addId(module.id, 'module');
      if (!module.name || !module.estimatedStudyHours || !module.sourceRequirements.length || !module.careerRelevance.length) errors.push(`${module.id} has incomplete definition`);
      prerequisites.set(module.id, module.prerequisites);
      for (const prerequisite of module.prerequisites) if (!knownConcepts.has(prerequisite) && !lessonIds.has(prerequisite)) errors.push(`${module.id} has missing prerequisite ${prerequisite}`);
      for (const chapter of module.chapters) {
        addId(chapter.id, 'chapter');
        if (!chapter.lessons.length) errors.push(`${chapter.id} has no lessons`);
        for (const lesson of chapter.lessons) {
          addId(lesson.id, 'lesson');
          lessonIds.add(lesson.id);
          if (!lesson.title || !lesson.estimatedMinutes || lesson.learningObjectives.length < 3 || !lesson.sourceRequirements.length || !lesson.careerRelevance.length) errors.push(`${lesson.id} has incomplete definition`);
          for (const prerequisite of lesson.prerequisites) if (!knownConcepts.has(prerequisite) && !lessonIds.has(prerequisite)) errors.push(`${lesson.id} has missing prerequisite ${prerequisite}`);
        }
      }
    }
  }
}

function detectCycles() {
  const visiting = new Set();
  const visited = new Set();
  function visit(node) {
    if (visiting.has(node)) return [node];
    if (visited.has(node)) return [];
    visiting.add(node);
    for (const dependency of prerequisites.get(node) ?? []) {
      if (prerequisites.has(dependency)) {
        const cycle = visit(dependency);
        if (cycle.length) return [node, ...cycle];
      }
    }
    visiting.delete(node);
    visited.add(node);
    return [];
  }
  return [...prerequisites.keys()].flatMap((node) => visit(node).length ? [visit(node).join(' -> ')] : []);
}

const cycles = detectCycles();
if (cycles.length) errors.push(`Dependency cycles: ${cycles.join('; ')}`);
if (manifest.departments.length !== 24) errors.push(`Expected 24 departments, found ${manifest.departments.length}`);
if (seen.size !== new Set(seen).size) errors.push('ID set is not unique');

console.log(JSON.stringify({ departments: manifest.departments.length, levels: [...seen].filter((id) => /-L[1-4]$/.test(id)).length, modules: [...seen].filter((id) => /-M\d{2}$/.test(id)).length, chapters: [...seen].filter((id) => /-C\d{2}$/.test(id)).length, lessons: lessonIds.size, errors }, null, 2));
if (errors.length) process.exit(1);
