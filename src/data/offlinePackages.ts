import { departments } from '../data/curriculum';
import { getLessonsForDepartment } from './curriculum';
import { fetchLesson, lessonUrl } from '../content/lessonLoader';
import { deleteLearnerRecord, getLearnerRecord, putLearnerRecord, type OfflinePackageRecord } from './learnerDb';

const CACHE_NAME = 'pelagos-content-v30:' + import.meta.env.BASE_URL;
export const OFFLINE_PACKAGE_VERSION = 'reader-v2';

export interface OfflinePackageCatalogItem {
  departmentId: string;
  departmentName: string;
  lessonCount: number;
  byteEstimate: number;
  lessonIds: string[];
  record?: OfflinePackageRecord;
}

export function getOfflineCatalog(): OfflinePackageCatalogItem[] {
  return departments.map((department) => {
    const lessons = getLessonsForDepartment(department.id);
    const size = lessons.reduce((sum, lesson) => sum + lesson.bytes, 0);
    return { departmentId: department.id, departmentName: department.name, lessonCount: lessons.length, byteEstimate: size, lessonIds: lessons.map((lesson) => lesson.id) };
  });
}

export async function readOfflineCatalog(): Promise<OfflinePackageCatalogItem[]> {
  const catalog = getOfflineCatalog();
  const records = await Promise.all(catalog.map((item) => getLearnerRecord<OfflinePackageRecord>('offlinePackages', item.departmentId)));
  const cache = 'caches' in globalThis ? await caches.open(CACHE_NAME) : undefined;
  const urls = new Set((await cache?.keys() ?? []).map((key) => key.url));
  return catalog.map((item, index) => {
    const record = records[index];
    const missing = record?.status === 'ready' && item.lessonIds.some((id) =>
      !urls.has(new URL(lessonUrl(id), location.href).href));
    return { ...item, record: record && missing ? { ...record, packageVersion: 'stale' } : record };
  });
}

export async function downloadDepartmentPackage(departmentId: string): Promise<OfflinePackageRecord> {
  const item = getOfflineCatalog().find((candidate) => candidate.departmentId === departmentId);
  if (!item) throw new Error('Department package not found.');
  const downloading: OfflinePackageRecord = { departmentId, packageVersion: OFFLINE_PACKAGE_VERSION, status: 'downloading', byteEstimate: item.byteEstimate, lessonIds: item.lessonIds };
  await putLearnerRecord('offlinePackages', downloading);
  try {
    if (!('caches' in globalThis)) throw new Error('Offline storage requires HTTPS or localhost.');
    if ('storage' in navigator && typeof navigator.storage.estimate === 'function') {
      const estimate = await navigator.storage.estimate();
      if (estimate.quota && (estimate.usage ?? 0) + item.byteEstimate > estimate.quota) throw new Error('Not enough browser storage is available for this package.');
    }
    const cache = await caches.open(CACHE_NAME);
    // Validate every record before announcing success. An interrupted retry
    // leaves the prior files usable until the new package is complete.
    for (const id of item.lessonIds) {
      const { response } = await fetchLesson(id);
      await cache.put(lessonUrl(id), response);
    }
    await clearObsolete(cache, departmentId, item.lessonIds);
    const ready: OfflinePackageRecord = { ...downloading, status: 'ready', downloadedAt: new Date().toISOString() };
    await putLearnerRecord('offlinePackages', ready);
    return ready;
  } catch (error) {
    const failed: OfflinePackageRecord = { ...downloading, status: 'error', errorMessage: error instanceof Error ? error.message : 'Package download failed.' };
    await putLearnerRecord('offlinePackages', failed);
    throw error;
  }
}

async function clearObsolete(cache: Cache, departmentId: string, keep: string[]) {
  const current = new Set(keep.map((id) => new URL(lessonUrl(id), location.href).href));
  for (const key of await cache.keys()) {
    const filename = new URL(key.url).pathname.split('/').pop();
    if (filename?.startsWith(departmentId + '-') && !current.has(key.url)) await cache.delete(key);
  }
}

export async function removeDepartmentPackage(departmentId: string): Promise<void> {
  if ('caches' in globalThis) {
    await clearObsolete(await caches.open(CACHE_NAME), departmentId, []);
    if (await caches.has('pelagos-content-v30')) {
      const legacy = await caches.open('pelagos-content-v30');
      await legacy.delete(import.meta.env.BASE_URL + 'offline-packages/' + departmentId + '.json');
    }
  }
  await deleteLearnerRecord('offlinePackages', departmentId);
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
