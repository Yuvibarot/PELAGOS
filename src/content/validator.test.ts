import { contentIntegrity, lessonRegistry } from './registry';
import { validateContentRecord } from './validator';

describe('PELAGOS lesson registry', () => {
  it('loads every authored reference lesson through the schema validator', () => {
    expect(contentIntegrity.valid).toBe(true);
    expect(contentIntegrity.recordCount).toBe(5);
    expect(lessonRegistry.size).toBe(5);
  });

  it('rejects malformed content instead of allowing a silent render failure', () => {
    const malformed = { contentType: 'lesson', id: 'D01-L1-M02-C01-L01' };
    const errors = validateContentRecord(malformed, 'fixture.json');
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].file).toBe('fixture.json');
  });
});
