import { contentIntegrity, lessonRegistry } from './registry';
import { validateContentRecord } from './validator';

describe('PELAGOS lesson registry', () => {
  it('loads every authored lesson through the schema validator', () => {
    expect(contentIntegrity.valid).toBe(true);
    expect(contentIntegrity.recordCount).toBe(59);
    expect(lessonRegistry.size).toBe(59);
    expect(lessonRegistry.get('D01-L1-M01-C01-L01')?.animations[0].type).toBe('ocean-cross-section');
    expect(lessonRegistry.get('D01-L1-M02-C01-L01')?.datasets?.[0].dataStatus).toBe('observed');
    expect(lessonRegistry.get('D01-L1-M03-C01-L01')?.animations[0].type).toBe('wave-tide');
    expect(lessonRegistry.get('D01-L3-M08-C01-L01')?.animations[0].type).toBe('circulation-map');
    expect(lessonRegistry.get('D02-L1-M01-C01-L01')?.animations[0].type).toBe('geologic-cross-section');
    expect(lessonRegistry.get('D02-L1-M02-C01-L01')?.animations[0].type).toBe('sediment-deposition');
    expect(lessonRegistry.get('D02-L1-M03-C01-L01')?.animations[0].type).toBe('trench-formation');
    expect(lessonRegistry.get('D02-L2-M04-C01-L01')?.animations[0].type).toBe('plate-tectonics');
    expect(lessonRegistry.get('D02-L2-M06-C01-L01')?.animations[0].type).toBe('seabed-terrain');
    expect(lessonRegistry.get('D02-L2-M06-C01-L01')?.datasets?.[0].dataStatus).toBe('illustrative');
    expect(lessonRegistry.get('D02-L3-M07-C01-L01')?.animations[0].type).toBe('geophysical-survey');
    expect(lessonRegistry.has('D16-L4-M11-C01-L01')).toBe(true);
    expect(lessonRegistry.get('D16-L1-M03-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['vector-addition', 'coordinate-transform']);
    expect(lessonRegistry.get('D16-L2-M04-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['differentiation', 'integration']);
    expect(lessonRegistry.get('D16-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('regression');
    expect(lessonRegistry.get('D17-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('rotational-motion');
    expect(lessonRegistry.get('D17-L1-M02-C01-L01')?.laboratories?.map((lab) => lab.kind)).toEqual(['hydrostatic-pressure', 'buoyancy']);
    expect(lessonRegistry.get('D17-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('fluid-flow');
    expect(lessonRegistry.get('D17-L3-M07-C01-L01')?.laboratories?.[0].kind).toBe('drag');
    expect(lessonRegistry.get('D17-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('waves');
    expect(lessonRegistry.get('D17-L4-M10-C01-L01')?.laboratories?.[0].kind).toBe('refraction');
    expect(lessonRegistry.get('D18-L1-M01-C01-L01')?.laboratories?.[0].kind).toBe('circuit');
    expect(lessonRegistry.get('D18-L2-M04-C01-L01')?.laboratories?.[0].kind).toBe('sensor-calibration');
    expect(lessonRegistry.get('D18-L2-M05-C01-L01')?.laboratories?.[0].kind).toBe('sampling');
    expect(lessonRegistry.get('D18-L2-M06-C01-L01')?.laboratories?.[0].kind).toBe('pid-control');
    expect(lessonRegistry.get('D18-L3-M08-C01-L01')?.laboratories?.[0].kind).toBe('filtering');
  });

  it('rejects malformed content instead of allowing a silent render failure', () => {
    const malformed = { contentType: 'lesson', id: 'D01-L1-M02-C01-L01' };
    const errors = validateContentRecord(malformed, 'fixture.json');
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].file).toBe('fixture.json');
  });
});
