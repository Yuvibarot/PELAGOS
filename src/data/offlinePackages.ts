import { departments } from '../data/curriculum';
import { getLessonsForDepartment } from '../content/registry';
import { deleteLearnerRecord, getLearnerRecord, putLearnerRecord, type OfflinePackageRecord } from './learnerDb';

const CACHE_NAME = 'pelagos-content-v30';
export const OFFLINE_PACKAGE_VERSION = 'phase-30.v1';

function packageUrl(departmentId: string) {
  return `${import.meta.env.BASE_URL}offline-packages/${departmentId}.json`;
}

export interface OfflinePackageCatalogItem {
  departmentId: string;
  departmentName: string;
  lessonCount: number;
  byteEstimate: number;
  lessonIds: string[];
  record?: OfflinePackageRecord;
}

function byteLength(value: string) {
  return typeof TextEncoder === 'undefined' ? value.length * 2 : new TextEncoder().encode(value).byteLength;
}

export function getOfflineCatalog(): OfflinePackageCatalogItem[] {
  return departments.map((department) => {
    const lessons = getLessonsForDepartment(department.id);
    const serialized = JSON.stringify(lessons);
    return { departmentId: department.id, departmentName: department.name, lessonCount: lessons.length, byteEstimate: byteLength(serialized), lessonIds: lessons.map((lesson) => lesson.id) };
  });
}

export async function readOfflineCatalog(): Promise<OfflinePackageCatalogItem[]> {
  const catalog = getOfflineCatalog();
  const records = await Promise.all(catalog.map((item) => getLearnerRecord<OfflinePackageRecord>('offlinePackages', item.departmentId)));
  return catalog.map((item, index) => ({ ...item, record: records[index] }));
}

export async function downloadDepartmentPackage(departmentId: string): Promise<OfflinePackageRecord> {
  const item = getOfflineCatalog().find((candidate) => candidate.departmentId === departmentId);
  if (!item) throw new Error('Department package not found.');
  const downloading: OfflinePackageRecord = { departmentId, packageVersion: OFFLINE_PACKAGE_VERSION, status: 'downloading', byteEstimate: item.byteEstimate, lessonIds: item.lessonIds };
  await putLearnerRecord('offlinePackages', downloading);
  try {
    const payload = JSON.stringify({ departmentId, packageVersion: downloading.packageVersion, lessons: getLessonsForDepartment(departmentId) });
    if ('storage' in navigator && typeof navigator.storage.estimate === 'function') {
      const estimate = await navigator.storage.estimate();
      if (estimate.quota && (estimate.usage ?? 0) + byteLength(payload) > estimate.quota) throw new Error('Not enough browser storage is available for this package.');
    }
    if ('caches' in globalThis) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(packageUrl(departmentId), new Response(payload, { headers: { 'Content-Type': 'application/json' } }));
    }
    const ready: OfflinePackageRecord = { ...downloading, status: 'ready', downloadedAt: new Date().toISOString() };
    await putLearnerRecord('offlinePackages', ready);
    return ready;
  } catch (error) {
    if ('caches' in globalThis) {
      const cache = await caches.open(CACHE_NAME);
      await cache.delete(packageUrl(departmentId));
    }
    const failed: OfflinePackageRecord = { ...downloading, status: 'error', errorMessage: error instanceof Error ? error.message : 'Package download failed.' };
    await putLearnerRecord('offlinePackages', failed);
    throw error;
  }
}

export async function removeDepartmentPackage(departmentId: string): Promise<void> {
  await deleteLearnerRecord('offlinePackages', departmentId);
  if ('caches' in globalThis) {
    const cache = await caches.open(CACHE_NAME);
    await cache.delete(packageUrl(departmentId));
  }
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
