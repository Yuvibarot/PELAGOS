import 'fake-indexeddb/auto';
import { saveLessonProgress, closeLearnerDatabase, createLearnerBackup, getLearnerRecords, openLearnerDatabase, PELAGOS_DB_NAME, putLearnerRecord, validateLearnerBackup, type LessonProgressRecord } from './learnerDb';

function deleteDatabase(): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(PELAGOS_DB_NAME);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error ?? new Error('Could not delete test database.'));
    request.onblocked = () => reject(new Error('Test database deletion was blocked.'));
  });
}

function createVersionOneDatabase(progress: LessonProgressRecord): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(PELAGOS_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      database.createObjectStore('progress', { keyPath: 'lessonId' });
      database.createObjectStore('studySessions', { keyPath: 'id' });
      database.createObjectStore('quizResults', { keyPath: 'id' });
      database.createObjectStore('bookmarks', { keyPath: 'id' });
      database.createObjectStore('notes', { keyPath: 'id' });
      database.createObjectStore('flashcards', { keyPath: 'id' });
      database.createObjectStore('goals', { keyPath: 'id' });
      database.createObjectStore('offlinePackages', { keyPath: 'departmentId' });
    };
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction('progress', 'readwrite');
      transaction.objectStore('progress').put(progress);
      transaction.oncomplete = () => { database.close(); resolve(); };
      transaction.onerror = () => reject(transaction.error ?? new Error('Could not seed v1 test database.'));
    };
    request.onerror = () => reject(request.error ?? new Error('Could not create v1 test database.'));
  });
}

describe('PELAGOS learner data repository', () => {
  beforeEach(async () => {
    await closeLearnerDatabase();
    await deleteDatabase();
  });

  afterEach(async () => {
    await closeLearnerDatabase();
    await deleteDatabase();
  });

  it('creates the versioned stores and preserves a progress record in a backup', async () => {
    const database = await openLearnerDatabase();
    expect(database.version).toBe(3);
    expect(database.objectStoreNames.contains('progress')).toBe(true);
    expect(database.objectStoreNames.contains('backups')).toBe(true);
    expect(database.objectStoreNames.contains('examAttempts')).toBe(true);
    const progress: LessonProgressRecord = { lessonId: 'D01-L1-M02-C01-L01', progressPercent: 42, completed: false, lastOpenedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    await putLearnerRecord('progress', progress);
    expect(await getLearnerRecords<LessonProgressRecord>('progress')).toEqual([progress]);
    const backup = await createLearnerBackup();
    expect(validateLearnerBackup(backup)).toBe(true);
    expect(backup.stores.progress).toEqual([progress]);
  });

  it('migrates a v1 learner database without discarding progress', async () => {
    const progress: LessonProgressRecord = { lessonId: 'D01-L1-M02-C01-L01', progressPercent: 73, completed: false, lastOpenedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    await createVersionOneDatabase(progress);
    const database = await openLearnerDatabase();
    expect(database.version).toBe(3);
    expect(database.objectStoreNames.contains('backups')).toBe(true);
    expect(database.objectStoreNames.contains('meta')).toBe(true);
    expect(database.objectStoreNames.contains('examAttempts')).toBe(true);
    expect(await getLearnerRecords<LessonProgressRecord>('progress')).toEqual([progress]);
  });

  it('preserves the highest reading position and first completion across tabs and reopens', async () => {
    const completedAt = '2026-12-15T08:00:00Z';
    const progress = { lessonId: 'D01-L1-M01-C01-L01', progressPercent: 96, completed: true, completedAt,
      lastOpenedAt: completedAt, updatedAt: completedAt };
    await saveLessonProgress(progress);
    await Promise.all([
      saveLessonProgress({ ...progress, progressPercent: 98, completedAt: new Date().toISOString() }),
      saveLessonProgress({ ...progress, progressPercent: 0, completed: false, completedAt: undefined }),
    ]);
    expect(await getLearnerRecords('progress')).toEqual([{ ...progress, progressPercent: 98 }]);
  });

  it('rejects future-version and malformed backups before touching learner data', () => {
    expect(validateLearnerBackup({ id: 'future', createdAt: new Date().toISOString(), schemaVersion: 99, stores: {} })).toBe(false);
    expect(validateLearnerBackup({ id: 'malformed', createdAt: new Date().toISOString(), schemaVersion: 2, stores: { progress: [{ lessonId: 4 }] } })).toBe(false);
    expect(validateLearnerBackup({ id: 'malformed', createdAt: new Date().toISOString(), schemaVersion: 2, stores: { progress: 'not-an-array' } })).toBe(false);
  });
});
