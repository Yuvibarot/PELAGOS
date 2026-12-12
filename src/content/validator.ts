import Ajv2020, { type ErrorObject, type ValidateFunction } from 'ajv/dist/2020';
import addFormats from 'ajv-formats';
import schema from '../../content/schema.json';
import type { ContentValidationError, LessonRecord } from './types';

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema) as ValidateFunction;

function formatError(error: ErrorObject): string {
  const path = error.instancePath || 'record';
  return `${path} ${error.message ?? 'is invalid'}`;
}

export function validateContentRecord(record: unknown, file = 'unknown'): ContentValidationError[] {
  if (validate(record)) return [];
  const candidate = typeof record === 'object' && record !== null ? record as { id?: unknown } : undefined;
  return (validate.errors ?? []).map((error) => ({
    file,
    id: typeof candidate?.id === 'string' ? candidate.id : undefined,
    message: formatError(error),
    path: error.instancePath || undefined,
  }));
}

export function assertLesson(record: unknown, file = 'unknown'): LessonRecord {
  const errors = validateContentRecord(record, file);
  if (errors.length > 0) {
    throw new Error(errors.map((error) => `${error.file}: ${error.message}`).join('\n'));
  }
  return record as LessonRecord;
}

export function validateLessonCollection(records: unknown[], files: string[]): ContentValidationError[] {
  return records.flatMap((record, index) => validateContentRecord(record, files[index] ?? 'unknown'));
}
