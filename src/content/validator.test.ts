import { contentIntegrity, lessonRegistry } from './registry';
import { validateContentRecord } from './validator';

describe('PELAGOS lesson registry', () => {
  it('loads every authored lesson through the schema validator', () => {
    expect(contentIntegrity.valid).toBe(true);
    expect(contentIntegrity.recordCount).toBe(16);
    expect(lessonRegistry.size).toBe(16);
    expect(lessonRegistry.has('D16-L4-M11-C01-L01')).toBe(true);
    expect(lessonRegistry.get('D16-L1-M03-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['vector-addition', 'coordinate-transform']);
    expect(lessonRegistry.get('D16-L2-M04-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['differentiation', 'integration']);
    expect(lessonRegistry.get('D16-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('regression');
  });

  it('rejects malformed content instead of allowing a silent render failure', () => {
    const malformed = { contentType: 'lesson', id: 'D01-L1-M02-C01-L01' };
    const errors = validateContentRecord(malformed, 'fixture.json');
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].file).toBe('fixture.json');
  });
});
