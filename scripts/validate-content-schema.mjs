import { readFile } from 'node:fs/promises';

const schema = JSON.parse(await readFile('content/schema.json', 'utf8'));
const errors = [];
const requiredDefinitions = ['lesson', 'equation', 'visual', 'simulation', 'assessment', 'flashcardSet', 'reference', 'practicalProject'];
if (schema.$schema !== 'https://json-schema.org/draft/2020-12/schema') errors.push('Schema is not declared as JSON Schema 2020-12.');
for (const definition of requiredDefinitions) if (!schema.$defs?.[definition]) errors.push(`Missing schema definition: ${definition}`);
if (!Array.isArray(schema.oneOf) || schema.oneOf.length !== requiredDefinitions.length) errors.push('Schema oneOf does not cover all required content types.');
console.log(JSON.stringify({ definitions: Object.keys(schema.$defs ?? {}).length, contentTypes: schema.oneOf?.length ?? 0, errors }, null, 2));
if (errors.length) process.exit(1);
