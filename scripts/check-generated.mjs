import { execFileSync } from 'node:child_process';
import { constants, copyFile, mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Run generators in an isolated output tree to detect drift in either direction.
const scripts = fileURLToPath(new URL('.', import.meta.url));
const root = join(scripts, '..');
const scratch = await mkdtemp(join(tmpdir(), 'pelagos-check-'));
// These nine records are authored directly. They have no generator and are
// validated by audit:production. Only the lessons feed the catalogue.
const standalone = new Set([
  'content/lessons/D07-L1-M01-C01-L01.json',
  'content/lessons/D09-L1-M02-C01-L01.json',
  'content/projects/D14-MARINE-AI-PRACTICAL-SPECIALIZATION.json',
  'content/projects/D15-MARINE-DATA-SCIENCE-PRACTICAL-SPECIALIZATION.json',
  'content/projects/D20-SCIENTIFIC-RESEARCH-EXPEDITION-PORTFOLIO.json',
  'content/projects/D21-ASTRONOMY-ASTROPHYSICS-PRACTICAL-SPECIALIZATION.json',
  'content/projects/D22-AVIATION-AERONAUTICAL-SCIENCE-PRACTICAL-SPECIALIZATION.json',
  'content/projects/D23-SPACE-SCIENCE-EXPLORATION-TECHNOLOGY-PRACTICAL-SPECIALIZATION.json',
  'content/projects/D24-CAREER-HIGHER-STUDIES-FINANCIAL-GROWTH-PORTFOLIO.json',
]);
const files = [];
const mismatches = [];
try {
  const generators = (await readdir(scripts)).filter((file) => /^generate-.*\.mjs$/.test(file));
  for (const file of generators.filter((name) => name !== 'generate-curriculum.mjs').sort()) {
    execFileSync(process.execPath, [join(scripts, file)], { cwd: scratch });
  }
  for (const name of standalone) {
    await copyFile(join(root, name), join(scratch, name), constants.COPYFILE_EXCL);
  }
  execFileSync(process.execPath, [join(scripts, 'generate-curriculum.mjs')], { cwd: scratch });
  for (const folder of ['content/lessons', 'content/projects']) {
    const paths = new Set([...await readdir(join(scratch, folder)), ...await readdir(join(root, folder))]);
    for (const name of paths) if (name.endsWith('.json') && !standalone.has(folder + '/' + name)) files.push(join(folder, name));
  }
  files.push('curriculum/manifest.json', 'curriculum/summary.json');
  for (const name of files) {
    const [actual, expected] = await Promise.all([root, scratch].map((dir) =>
      readFile(join(dir, name)).catch((error) => { if (error.code !== 'ENOENT') throw error; })));
    if (!actual || !expected || !actual.equals(expected)) mismatches.push(name);
  }
  console.log(`Compared ${files.length} generated files. ${mismatches.length} mismatches.`);
  if (mismatches.length) {
    console.error(mismatches.join('\n'));
    process.exitCode = 1;
  }
} finally {
  await rm(scratch, { recursive: true, force: true });
}
