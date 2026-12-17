import manifestUrl from '../../curriculum/manifest.json?url&no-inline';
import summary from '../../curriculum/summary.json';

export type CurriculumManifest = typeof import('../../curriculum/manifest.json');
export type Department = CurriculumManifest['departments'][number];
export type Level = Department['levels'][number];
export type CurriculumModule = Level['modules'][number];
export type CurriculumChapter = CurriculumModule['chapters'][number];
export type CurriculumLesson = CurriculumChapter['lessons'][number];
export type DepartmentSummary = (typeof summary)['departments'][number];

export const curriculum = summary;
export const departments = summary.departments;

export const levelLabels = [
  { id: 'L1', label: 'Explorer', description: 'Intuition and field vocabulary' },
  { id: 'L2', label: 'Practitioner', description: 'Undergraduate theory and application' },
  { id: 'L3', label: 'Specialist', description: 'Advanced systems and uncertainty' },
  { id: 'L4', label: 'Researcher', description: 'Literature and research exploration' },
] as const;

export const oceanCoreDepartments = departments.filter((department) => department.focus === 'ocean-core');
export const technologyCoreDepartments = departments.filter((department) => department.focus === 'technology-core');
export const optionalDepartments = departments.filter((department) => department.focus === 'optional-beyond-ocean');

export function findDepartmentSummary(id: string | undefined) {
  return departments.find((department) => department.id === id);
}

export async function loadCurriculumManifest(): Promise<CurriculumManifest> {
  const response = await fetch(manifestUrl);
  if (!response.ok) throw new Error('Unable to load the curriculum manifest');
  return response.json() as Promise<CurriculumManifest>;
}

export async function loadDepartment(id: string | undefined): Promise<Department | undefined> {
  if (!id) return undefined;
  const manifest = await loadCurriculumManifest();
  return manifest.departments.find((department) => department.id === id);
}

export const lessonIndex = departments.flatMap((department) =>
  department.levels.flatMap((level) => level.modules.map((module) => ({
    ...module.lesson, departmentId: department.id, level: level.name, moduleId: module.id,
  }))),
);
export type LessonSummary = (typeof lessonIndex)[number];
export const lessonRegistry = new Map(lessonIndex.map((lesson) => [lesson.id, lesson]));
export function getLesson(id?: string) {
  return id ? lessonRegistry.get(id) : undefined;
}
export function getLessonsForDepartment(id: string) {
  return lessonIndex.filter((lesson) => lesson.departmentId === id);
}

export function flattenSearchRecords() {
  return departments.flatMap((department) => [
    {
      id: department.id,
      title: department.name,
      eyebrow: `${department.id} · Department`,
      description: `${department.levels.length} levels · ${getLessonsForDepartment(department.id).length} lessons`,
      href: `/departments/${department.id}`,
      kind: 'department' as const,
      keywords: '',
    },
    ...department.levels.flatMap((level) => level.modules.flatMap(({ id, name, lesson }) => [{
      id, title: name, eyebrow: `${id} · Module`, keywords: '',
      description: level.name, href: `/modules/${id}`, kind: 'module' as const,
    }, {
      id: lesson.id, title: lesson.title.en, eyebrow: `${lesson.id} · Lesson`,
      description: `${level.name} · ${lesson.estimatedMinutes} min`,
      keywords: [lesson.title.hinglish, ...lesson.labs.map((lab) => lab.title.en)].join(' '),
      href: `/lessons/${lesson.id}`, kind: 'lesson' as const,
    }])),
  ]);
}
