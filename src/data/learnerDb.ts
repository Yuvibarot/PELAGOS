export const PELAGOS_DB_NAME = 'pelagos-learner-data';
export const PELAGOS_DB_VERSION = 3;

export const learnerStoreNames = [
  'progress',
  'studySessions',
  'quizResults',
  'examAttempts',
  'bookmarks',
  'notes',
  'flashcards',
  'goals',
  'offlinePackages',
  'backups',
  'meta',
] as const;

export type LearnerStoreName = typeof learnerStoreNames[number];

export interface LessonProgressRecord {
  lessonId: string;
  progressPercent: number;
  completed: boolean;
  lastOpenedAt: string;
  completedAt?: string;
  updatedAt: string;
}

export interface StudySessionRecord {
  id: string;
  lessonId?: string;
  startedAt: string;
  endedAt: string;
  durationSeconds: number;
}

export interface QuizResultRecord {
  id: string;
  lessonId: string;
  assessmentId: string;
  answer: string | number;
  correct: boolean;
  submittedAt: string;
  topicId?: string;
  mode?: 'lesson' | 'chapter' | 'department';
  selfAssessed?: boolean;
}

export interface ExamAttemptRecord {
  id: string;
  mode: 'chapter' | 'department' | 'mixed';
  departmentId?: string;
  chapterId?: string;
  questionIds: string[];
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  autoCorrect: number;
  autoGradable: number;
  selfAssessed: number;
}

export interface BookmarkRecord {
  id: string;
  lessonId: string;
  label?: string;
  createdAt: string;
}

export interface NoteRecord {
  id: string;
  lessonId: string;
  body: string;
  updatedAt: string;
}

export interface FlashcardStateRecord {
  id: string;
  lessonId: string;
  cardId: string;
  reviewCount: number;
  lastReviewedAt: string;
  dueAt?: string;
  intervalDays?: number;
  easeFactor?: number;
  lastQuality?: number;
}

export interface LearningGoalRecord {
  id: string;
  title: string;
  targetLessonIds: string[];
  targetDate?: string;
  createdAt: string;
  completed: boolean;
}

export interface OfflinePackageRecord {
  departmentId: string;
  packageVersion: string;
  status: 'ready' | 'downloading' | 'error';
  byteEstimate: number;
  lessonIds: string[];
  downloadedAt?: string;
  errorMessage?: string;
}

export interface LearnerBackup {
  id: string;
  createdAt: string;
  schemaVersion: number;
  stores: Partial<Record<Exclude<LearnerStoreName, 'backups' | 'meta'>, unknown[]>>;
}

export interface LearnerSnapshot {
  progress: LessonProgressRecord[];
  studySessions: StudySessionRecord[];
  quizResults: QuizResultRecord[];
  examAttempts: ExamAttemptRecord[];
  bookmarks: BookmarkRecord[];
  notes: NoteRecord[];
  flashcards: FlashcardStateRecord[];
  goals: LearningGoalRecord[];
  offlinePackages: OfflinePackageRecord[];
}

let databasePromise: Promise<IDBDatabase> | undefined;

function createSchema(database: IDBDatabase) {
  const progress = database.createObjectStore('progress', { keyPath: 'lessonId' });
  progress.createIndex('updatedAt', 'updatedAt');
  const studySessions = database.createObjectStore('studySessions', { keyPath: 'id' });
  studySessions.createIndex('lessonId', 'lessonId');
  studySessions.createIndex('startedAt', 'startedAt');
  const quizResults = database.createObjectStore('quizResults', { keyPath: 'id' });
  quizResults.createIndex('lessonId', 'lessonId');
  const examAttempts = database.createObjectStore('examAttempts', { keyPath: 'id' });
  examAttempts.createIndex('departmentId', 'departmentId');
  examAttempts.createIndex('startedAt', 'startedAt');
  const bookmarks = database.createObjectStore('bookmarks', { keyPath: 'id' });
  bookmarks.createIndex('lessonId', 'lessonId', { unique: true });
  const notes = database.createObjectStore('notes', { keyPath: 'id' });
  notes.createIndex('lessonId', 'lessonId', { unique: true });
  const flashcards = database.createObjectStore('flashcards', { keyPath: 'id' });
  flashcards.createIndex('lessonId', 'lessonId');
  const goals = database.createObjectStore('goals', { keyPath: 'id' });
  goals.createIndex('completed', 'completed');
  const offlinePackages = database.createObjectStore('offlinePackages', { keyPath: 'departmentId' });
  offlinePackages.createIndex('status', 'status');
  database.createObjectStore('backups', { keyPath: 'id' });
  database.createObjectStore('meta', { keyPath: 'key' });
}

function migrate(database: IDBDatabase, oldVersion: number) {
  if (oldVersion < 1) createSchema(database);
  if (oldVersion < 2 && !database.objectStoreNames.contains('backups')) database.createObjectStore('backups', { keyPath: 'id' });
  if (oldVersion < 2 && !database.objectStoreNames.contains('meta')) database.createObjectStore('meta', { keyPath: 'key' });
  if (oldVersion < 3 && !database.objectStoreNames.contains('examAttempts')) {
    const examAttempts = database.createObjectStore('examAttempts', { keyPath: 'id' });
    examAttempts.createIndex('departmentId', 'departmentId');
    examAttempts.createIndex('startedAt', 'startedAt');
  }
}

export function openLearnerDatabase(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB is unavailable in this browser context.'));
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(PELAGOS_DB_NAME, PELAGOS_DB_VERSION);
    request.onupgradeneeded = (event) => migrate(request.result, (event as IDBVersionChangeEvent).oldVersion);
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        databasePromise = undefined;
      };
      resolve(db);
    };
    request.onerror = () => reject(request.error ?? new Error('Unable to open learner data database.'));
    request.onblocked = () => reject(new Error('A previous PELAGOS data connection is blocking migration.'));
  });
  return databasePromise;
}

export async function closeLearnerDatabase(): Promise<void> {
  const pendingDatabase = databasePromise;
  databasePromise = undefined;
  if (!pendingDatabase) return;
  try {
    (await pendingDatabase).close();
  } catch {
    // A failed open is already surfaced to its caller; there is nothing to close.
  }
}

async function storeRequest<T>(storeName: LearnerStoreName, mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openLearnerDatabase();
  const transaction = database.transaction(storeName, mode);
  const request = action(transaction.objectStore(storeName));
  return new Promise<T>((resolve, reject) => {
    let result!: T;
    let requestFinished = false;
    let settled = false;
    const fail = (reason: unknown) => {
      if (settled) return;
      settled = true;
      reject(reason instanceof Error ? reason : new Error('IndexedDB transaction failed.'));
    };
    request.onsuccess = () => {
      result = request.result;
      requestFinished = true;
    };
    request.onerror = () => fail(request.error ?? new Error('IndexedDB request failed.'));
    transaction.oncomplete = () => {
      if (!requestFinished) {
        fail(new Error('IndexedDB transaction completed without a request result.'));
        return;
      }
      settled = true;
      resolve(result);
    };
    transaction.onerror = () => fail(transaction.error ?? new Error('IndexedDB transaction failed.'));
    transaction.onabort = () => fail(transaction.error ?? new Error('IndexedDB transaction aborted.'));
  });
}

export async function putLearnerRecord<T>(storeName: LearnerStoreName, record: T): Promise<void> {
  await storeRequest(storeName, 'readwrite', (store) => store.put(record));
}

export async function getLearnerRecord<T>(storeName: LearnerStoreName, key: IDBValidKey): Promise<T | undefined> {
  return storeRequest(storeName, 'readonly', (store) => store.get(key));
}

export async function getLearnerRecords<T>(storeName: LearnerStoreName): Promise<T[]> {
  return storeRequest(storeName, 'readonly', (store) => store.getAll());
}

export async function deleteLearnerRecord(storeName: LearnerStoreName, key: IDBValidKey): Promise<void> {
  await storeRequest(storeName, 'readwrite', (store) => store.delete(key));
}

export async function saveLessonProgress(record: LessonProgressRecord): Promise<void> {
  // Read and merge in a single transaction so another tab cannot undo completion.
  const database = await openLearnerDatabase();
  const transaction = database.transaction('progress', 'readwrite');
  const store = transaction.objectStore('progress');
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error ?? new Error('Could not save progress.'));
    const request = store.get(record.lessonId);
    request.onsuccess = () => {
      const prior: LessonProgressRecord | undefined = request.result;
      store.put({
        ...record,
        progressPercent: Math.min(100, Math.max(prior?.progressPercent ?? 0, record.progressPercent)),
        completed: prior?.completed || record.completed,
        completedAt: prior?.completedAt ?? record.completedAt,
      });
    };
  });
}

export async function saveQuizResult(record: QuizResultRecord): Promise<void> {
  await putLearnerRecord('quizResults', record);
}

export async function saveNote(lessonId: string, body: string): Promise<void> {
  const now = new Date().toISOString();
  await putLearnerRecord<NoteRecord>('notes', { id: lessonId, lessonId, body, updatedAt: now });
}

export async function toggleBookmark(lessonId: string, label?: string): Promise<boolean> {
  const existing = await getLearnerRecord<BookmarkRecord>('bookmarks', lessonId);
  if (existing) {
    await deleteLearnerRecord('bookmarks', lessonId);
    return false;
  }
  await putLearnerRecord<BookmarkRecord>('bookmarks', { id: lessonId, lessonId, label, createdAt: new Date().toISOString() });
  return true;
}

export async function saveFlashcardReview(lessonId: string, cardId: string, quality = 3): Promise<void> {
  const id = `${lessonId}:${cardId}`;
  const existing = await getLearnerRecord<FlashcardStateRecord>('flashcards', id);
  const now = new Date().toISOString();
  const safeQuality = Math.min(5, Math.max(0, Math.round(quality)));
  const previousEase = existing?.easeFactor ?? 2.5;
  const easeFactor = Math.max(1.3, previousEase + (0.1 - (5 - safeQuality) * (0.08 + (5 - safeQuality) * 0.02)));
  const previousInterval = existing?.intervalDays ?? 0;
  const intervalDays = safeQuality < 3 ? 1 : previousInterval <= 0 ? 1 : previousInterval === 1 ? 3 : Math.max(1, Math.round(previousInterval * easeFactor));
  const dueAt = new Date(Date.now() + intervalDays * 24 * 60 * 60 * 1000).toISOString();
  await putLearnerRecord<FlashcardStateRecord>('flashcards', { id, lessonId, cardId, reviewCount: (existing?.reviewCount ?? 0) + 1, lastReviewedAt: now, dueAt, intervalDays, easeFactor, lastQuality: safeQuality });
}

export async function saveExamAttempt(record: ExamAttemptRecord, results: QuizResultRecord[] = []): Promise<void> {
  const db = await openLearnerDatabase();
  const transaction = db.transaction(['examAttempts', 'quizResults'], 'readwrite');
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error ?? new Error('Attempt could not be saved.'));
    try {
      transaction.objectStore('examAttempts').put(record);
      for (const result of results) transaction.objectStore('quizResults').put(result);
    } catch (error) {
      transaction.abort();
      reject(error);
    }
  });
}

export async function saveStudySession(record: StudySessionRecord): Promise<void> {
  if (record.durationSeconds <= 0) return;
  await putLearnerRecord('studySessions', record);
}

export async function createLearningGoal(title: string, targetLessonIds: string[], targetDate?: string): Promise<LearningGoalRecord> {
  const goal: LearningGoalRecord = { id: `goal-${crypto.randomUUID()}`, title, targetLessonIds, targetDate, createdAt: new Date().toISOString(), completed: false };
  await putLearnerRecord('goals', goal);
  return goal;
}

export async function getLearnerSnapshot(): Promise<LearnerSnapshot> {
  const [progress, studySessions, quizResults, examAttempts, bookmarks, notes, flashcards, goals, offlinePackages] = await Promise.all([
    getLearnerRecords<LessonProgressRecord>('progress'),
    getLearnerRecords<StudySessionRecord>('studySessions'),
    getLearnerRecords<QuizResultRecord>('quizResults'),
    getLearnerRecords<ExamAttemptRecord>('examAttempts'),
    getLearnerRecords<BookmarkRecord>('bookmarks'),
    getLearnerRecords<NoteRecord>('notes'),
    getLearnerRecords<FlashcardStateRecord>('flashcards'),
    getLearnerRecords<LearningGoalRecord>('goals'),
    getLearnerRecords<OfflinePackageRecord>('offlinePackages'),
  ]);
  return { progress, studySessions, quizResults, examAttempts, bookmarks, notes, flashcards, goals, offlinePackages };
}

export async function createLearnerBackup(): Promise<LearnerBackup> {
  const snapshot = await getLearnerSnapshot();
  const backup: LearnerBackup = { id: `backup-${crypto.randomUUID()}`, createdAt: new Date().toISOString(), schemaVersion: PELAGOS_DB_VERSION, stores: snapshot };
  await putLearnerRecord('backups', backup);
  return backup;
}

export async function listLearnerBackups(): Promise<LearnerBackup[]> {
  return getLearnerRecords<LearnerBackup>('backups');
}

export async function restoreLearnerBackup(backupId: string): Promise<void> {
  const backup = await getLearnerRecord<LearnerBackup>('backups', backupId);
  if (!backup) throw new Error('Backup not found.');
  const database = await openLearnerDatabase();
  const storeNames = learnerStoreNames.filter((name) => name !== 'backups' && name !== 'meta');
  const transaction = database.transaction(storeNames, 'readwrite');
  for (const storeName of storeNames) {
    const store = transaction.objectStore(storeName);
    store.clear();
    for (const record of backup.stores[storeName] ?? []) store.put(record);
  }
  await new Promise<void>((resolve, reject) => { transaction.oncomplete = () => resolve(); transaction.onerror = () => reject(transaction.error); transaction.onabort = () => reject(transaction.error ?? new Error('Backup restore aborted.')); });
}

export function validateLearnerBackup(input: unknown): input is LearnerBackup {
  if (!input || typeof input !== 'object') return false;
  const candidate = input as Partial<LearnerBackup>;
  if (typeof candidate.id !== 'string' || typeof candidate.createdAt !== 'string' || typeof candidate.schemaVersion !== 'number' || !Number.isInteger(candidate.schemaVersion) || candidate.schemaVersion < 1 || candidate.schemaVersion > PELAGOS_DB_VERSION || !candidate.stores || typeof candidate.stores !== 'object' || Array.isArray(candidate.stores)) return false;
  const stores = candidate.stores as Record<string, unknown>;
  const validStoreNames = new Set<LearnerStoreName>(learnerStoreNames.filter((name) => name !== 'backups' && name !== 'meta'));
  return Object.entries(stores).every(([storeName, records]) => validStoreNames.has(storeName as LearnerStoreName) && Array.isArray(records) && records.every((record) => isValidBackupRecord(storeName as Exclude<LearnerStoreName, 'backups' | 'meta'>, record)));
}

function isValidBackupRecord(storeName: Exclude<LearnerStoreName, 'backups' | 'meta'>, record: unknown): boolean {
  if (!record || typeof record !== 'object' || Array.isArray(record)) return false;
  const candidate = record as Record<string, unknown>;
  const strings = (...keys: string[]) => keys.every((key) => typeof candidate[key] === 'string');
  switch (storeName) {
    case 'progress': return strings('lessonId', 'lastOpenedAt', 'updatedAt') && typeof candidate.progressPercent === 'number' && candidate.progressPercent >= 0 && candidate.progressPercent <= 100 && typeof candidate.completed === 'boolean';
    case 'studySessions': return strings('id', 'startedAt', 'endedAt') && typeof candidate.durationSeconds === 'number' && Number.isFinite(candidate.durationSeconds) && candidate.durationSeconds >= 0;
    case 'quizResults': return strings('id', 'lessonId', 'assessmentId', 'submittedAt') && typeof candidate.correct === 'boolean' && (typeof candidate.answer === 'string' || typeof candidate.answer === 'number') && (candidate.selfAssessed === undefined || typeof candidate.selfAssessed === 'boolean');
    case 'examAttempts': return strings('id', 'mode', 'startedAt', 'completedAt') && ['chapter', 'department', 'mixed'].includes(String(candidate.mode)) && Array.isArray(candidate.questionIds) && candidate.questionIds.every((id) => typeof id === 'string') && typeof candidate.durationSeconds === 'number' && typeof candidate.autoCorrect === 'number' && typeof candidate.autoGradable === 'number' && typeof candidate.selfAssessed === 'number';
    case 'bookmarks': return strings('id', 'lessonId', 'createdAt');
    case 'notes': return strings('id', 'lessonId', 'body', 'updatedAt');
    case 'flashcards': return strings('id', 'lessonId', 'cardId', 'lastReviewedAt') && typeof candidate.reviewCount === 'number';
    case 'goals': return strings('id', 'title', 'createdAt') && Array.isArray(candidate.targetLessonIds) && candidate.targetLessonIds.every((id) => typeof id === 'string') && typeof candidate.completed === 'boolean';
    case 'offlinePackages': return strings('departmentId', 'packageVersion') && ['ready', 'downloading', 'error'].includes(String(candidate.status)) && typeof candidate.byteEstimate === 'number' && Array.isArray(candidate.lessonIds) && candidate.lessonIds.every((id) => typeof id === 'string');
  }
}

export async function exportLearnerData(): Promise<LearnerBackup> {
  return createLearnerBackup();
}

export async function importLearnerData(input: unknown): Promise<void> {
  if (!validateLearnerBackup(input)) throw new Error('This file is not a valid PELAGOS learner backup.');
  await createLearnerBackup();
  const database = await openLearnerDatabase();
  const storeNames = learnerStoreNames.filter((name) => name !== 'backups' && name !== 'meta');
  const transaction = database.transaction(storeNames, 'readwrite');
  for (const storeName of storeNames) {
    const store = transaction.objectStore(storeName);
    for (const record of input.stores[storeName] ?? []) store.put(record);
  }
  await new Promise<void>((resolve, reject) => { transaction.oncomplete = () => resolve(); transaction.onerror = () => reject(transaction.error); transaction.onabort = () => reject(transaction.error ?? new Error('Import aborted.')); });
}
