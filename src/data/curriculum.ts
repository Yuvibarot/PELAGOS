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
  const module = await import('../../curriculum/manifest.json');
  return module.default as CurriculumManifest;
}

export async function loadDepartment(id: string | undefined): Promise<Department | undefined> {
  if (!id) return undefined;
  const manifest = await loadCurriculumManifest();
  return manifest.departments.find((department) => department.id === id);
}

export function flattenSearchRecords() {
  return departments.flatMap((department) => [
    {
      id: department.id,
      title: department.name,
      eyebrow: `${department.id} · Department`,
      description: `${department.levels.length} learning levels · ${department.levels.flatMap((level) => level.modules).length} blueprint modules`,
      href: `/departments/${department.id}`,
      kind: 'department' as const,
    },
    ...department.levels.flatMap((level) => level.modules.flatMap((module) => [{
      id: module.id,
      title: module.name,
      eyebrow: `${department.id} · ${level.id} · Module blueprint`,
      description: `Lesson blueprint ${module.lessonId} · ${level.difficulty}`,
      href: `/departments/${department.id}`,
      kind: 'module' as const,
    }, {
      id: module.lessonId,
      title: `${module.name}: foundations and evidence`,
      eyebrow: `${department.id} · ${level.id} · Lesson blueprint`,
      description: 'Blueprint learning objectives, prerequisites and source requirements.',
      href: `/departments/${department.id}`,
      kind: 'lesson' as const,
    }])),
  ]);
}
