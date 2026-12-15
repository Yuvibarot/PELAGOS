import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonDirectory = path.join(root, 'content', 'lessons');
const projectDirectory = path.join(root, 'content', 'projects');
const departmentIds = Array.from({ length: 24 }, (_, index) => `D${String(index + 1).padStart(2, '0')}`);
const lessonFiles = fs.readdirSync(lessonDirectory).filter((file) => file.endsWith('.json')).sort();
const projectFiles = fs.readdirSync(projectDirectory).filter((file) => file.endsWith('.json')).sort();
const lessons = lessonFiles.map((file) => JSON.parse(fs.readFileSync(path.join(lessonDirectory, file), 'utf8')));
const projects = projectFiles.map((file) => ({ file, record: JSON.parse(fs.readFileSync(path.join(projectDirectory, file), 'utf8')) }));
const errors = [];
const questionIds = new Set();

for (const lesson of lessons) {
  const file = `${lesson.id}.json`;
  if (!departmentIds.includes(lesson.departmentId)) errors.push(`${file}: unknown department ${lesson.departmentId}`);
  if (!lesson.assessments?.length) errors.push(`${file}: no lesson-level assessment questions`);
  if (!lesson.flashcards?.length) errors.push(`${file}: no flashcards`);
  if (!lesson.examples?.length) errors.push(`${file}: no worked/practice example`);
  for (const item of lesson.assessments ?? []) {
    if (questionIds.has(item.id)) errors.push(`${file}: duplicate assessment ID ${item.id}`);
    questionIds.add(item.id);
    if (!item.explanation?.en || !item.explanation?.hinglish) errors.push(`${file}: ${item.id} has no bilingual explanation`);
    if (item.type === 'numeric' && (!Number.isFinite(item.tolerance) || item.tolerance < 0)) errors.push(`${file}: ${item.id} needs a non-negative numeric tolerance`);
  }
}

const chapterIds = new Set(lessons.map((lesson) => lesson.chapterId));
const departmentProjectIds = new Set();
for (const { file, record } of projects) {
  const departmentId = file.match(/D\d{2}/)?.[0] ?? record.prerequisites?.map((item) => item.id).join(' ').match(/D\d{2}/)?.[0];
  if (record.contentType !== 'practical-project') errors.push(`${file}: not a practical project record`);
  if (!departmentId || !departmentIds.includes(departmentId)) errors.push(`${file}: cannot resolve a valid department`);
  else departmentProjectIds.add(departmentId);
  if (!record.deliverables?.length || !record.rubric?.length) errors.push(`${file}: missing deliverables or rubric`);
}

const missingCapstones = departmentIds.filter((id) => !departmentProjectIds.has(id));
if (missingCapstones.length) errors.push(`missing capstone project for ${missingCapstones.join(', ')}`);

const audit = {
  departments: departmentIds.length,
  lessons: lessons.length,
  lessonsWithQuestions: lessons.filter((lesson) => lesson.assessments?.length).length,
  lessonsWithFlashcards: lessons.filter((lesson) => lesson.flashcards?.length).length,
  lessonsWithPractice: lessons.filter((lesson) => lesson.examples?.length).length,
  chapterTests: chapterIds.size,
  departmentExams: departmentIds.length,
  capstones: departmentProjectIds.size,
  questionCount: questionIds.size,
  missingCapstones,
  errors,
};

console.log(JSON.stringify(audit, null, 2));
if (errors.length) process.exitCode = 1;
