import 'fake-indexeddb/auto';
import { createLearnerBackup, getLearnerRecords, openLearnerDatabase, putLearnerRecord, validateLearnerBackup, type LessonProgressRecord } from './learnerDb';

describe('PELAGOS learner data repository', () => {
  it('creates the versioned stores and preserves a progress record in a backup', async () => {
    const database = await openLearnerDatabase();
    expect(database.version).toBe(2);
    expect(database.objectStoreNames.contains('progress')).toBe(true);
    expect(database.objectStoreNames.contains('backups')).toBe(true);
    const progress: LessonProgressRecord = { lessonId: 'D01-L1-M02-C01-L01', progressPercent: 42, completed: false, lastOpenedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    await putLearnerRecord('progress', progress);
    expect(await getLearnerRecords<LessonProgressRecord>('progress')).toEqual([progress]);
    const backup = await createLearnerBackup();
    expect(validateLearnerBackup(backup)).toBe(true);
    expect(backup.stores.progress).toEqual([progress]);
  });
});
